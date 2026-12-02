<?php

namespace Digivora\CMS\Inquiries;

defined( 'ABSPATH' ) || exit;

const POST_TYPE = 'digivora_inquiry';
const REST_ROUTE = '/digivora/v1/inquiries';
const MAX_BODY = 32768;
const RATE_WINDOW = 600;
const RATE_LIMIT = 12;

require_once __DIR__ . '/inquiry-admin.php';

add_action( 'rest_api_init', static function (): void {
	register_rest_route(
		'digivora/v1',
		'/inquiries',
		[
			'methods'             => \WP_REST_Server::CREATABLE,
			'callback'            => __NAMESPACE__ . '\submit',
			'permission_callback' => '__return_true',
		]
	);
} );

foreach ( [ 'rest_allowed_cors_headers' => 'Idempotency-Key', 'rest_exposed_cors_headers' => 'Retry-After' ] as $filter => $header ) {
	add_filter( $filter, static function ( array $headers, \WP_REST_Request $request ) use ( $header ): array {
		if ( REST_ROUTE === $request->get_route() ) {
			$headers[] = $header;
		}
		return $headers;
	}, 10, 2 );
}

add_filter( 'rest_post_dispatch', static function ( \WP_REST_Response $response, \WP_REST_Server $server, \WP_REST_Request $request ): \WP_REST_Response {
	if ( REST_ROUTE === $request->get_route() ) {
		$response->header( 'Cache-Control', 'no-store' );
	}
	return $response;
}, 10, 3 );

function failure( string $code, int $status, string $message, string $field = '' ): \WP_Error {
	$data = [ 'status' => $status ];
	if ( '' !== $field ) {
		$data['field'] = $field;
	}
	return new \WP_Error( 'digivora_' . $code, $message, $data );
}

function unavailable(): \WP_Error {
	return failure( 'inquiry_unavailable', 503, 'Inquiry submission is temporarily unavailable. Please retry.' );
}

/** Serialize requests sharing a key, including across PHP workers. */
function with_lock( string $purpose, string $key, callable $callback ): mixed {
	global $wpdb;
	$lock = 'digivora:' . substr( hash( 'sha256', $wpdb->options . ':' . $purpose . ':' . $key ), 0, 55 );
	if ( '1' !== (string) $wpdb->get_var( $wpdb->prepare( 'SELECT GET_LOCK(%s, 3)', $lock ) ) ) {
		return unavailable();
	}
	try {
		return $callback();
	} finally {
		$wpdb->get_var( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $lock ) );
	}
}

function consume_rate_limit(): true|\WP_Error|\WP_REST_Response {
	// Use the transport address. A trusted proxy may normalize it at the web server.
	$address = $_SERVER['REMOTE_ADDR'] ?? '';
	$ip = filter_var( $address, FILTER_VALIDATE_IP ) ? inet_pton( $address ) : 'unknown';
	$key = 'digivora_inquiry_' . hash_hmac( 'sha256', $ip, wp_salt( 'nonce' ) );

	return with_lock( 'rate', $key, static function () use ( $key ) {
		$now = time();
		$remaining = RATE_WINDOW - $now % RATE_WINDOW;
		$bucket = intdiv( $now, RATE_WINDOW );
		$saved = get_transient( $key );
		$count = is_array( $saved ) && $bucket === $saved[0] ? $saved[1] : 0;
		if ( $count >= RATE_LIMIT ) {
			$error = failure( 'inquiry_rate', 429, 'Too many requests. Please wait before retrying.' );
			$response = rest_convert_error_to_response( $error );
			$response->header( 'Retry-After', (string) $remaining );
			$response->header( 'Cache-Control', 'no-store' );
			return $response;
		}
		if ( ! set_transient( $key, [ $bucket, $count + 1 ], $remaining ) ) {
			return unavailable();
		}
		return true;
	} );
}

function published_reference( string $slug, string $type ): bool {
	if ( ! preg_match( '/^[\p{L}\p{M}\p{N}_-]+$/uD', $slug ) ) {
		return false;
	}
	$post = get_page_by_path( $slug, OBJECT, [ $type ] );
	return $post && $type === $post->post_type && 'publish' === $post->post_status && '' === $post->post_password;
}

function future_minute( string $date, string $time, string $timezone ): bool {
	// Interpret the wall-clock time against all nearby offsets to reject DST gaps and folds.
	if ( ! preg_match( '/^\d{4}-\d{2}-\d{2}$/D', $date ) || ! preg_match( '/^\d{2}:\d{2}$/D', $time ) ) {
		return false;
	}
	$format = 'Y-m-d H:i';
	$value = "$date $time";
	$wall = \DateTimeImmutable::createFromFormat( '!' . $format, $value, new \DateTimeZone( 'UTC' ) );
	if ( ! $wall || $wall->format( $format ) !== $value ) {
		return false;
	}
	$seconds = $wall->getTimestamp();
	$zone = new \DateTimeZone( $timezone );
	$transitions = $zone->getTransitions( $seconds - 172800, $seconds + 172800 );
	$offsets = $transitions ? array_unique( array_column( $transitions, 'offset' ) ) : [ $zone->getOffset( $wall ) ];
	$matches = [];
	foreach ( $offsets as $offset ) {
		$instant = $wall->setTimestamp( $seconds - $offset );
		if ( $instant->setTimezone( $zone )->format( $format ) === $value ) {
			$matches[] = $instant->getTimestamp();
		}
	}
	return 1 === count( $matches ) && $matches[0] > time();
}

function validation_error( string $field, string $message ): \WP_Error {
	return failure( 'inquiry_validation', 422, $message, $field );
}

function validate( array $raw ): array|\WP_Error {
	$kind = $raw['kind'] ?? null;
	if ( ! is_string( $kind ) ) {
		return validation_error( 'kind', 'Choose a valid inquiry type.' );
	}
	$required = [ 'name' => 120, 'email' => 254 ];
	$optional = [ 'phone' => 60, 'company' => 160 ];
	switch ( $kind ) {
		case 'contact':
			$required['message'] = 5000;
			$optional['service'] = 200;
			break;
		case 'quotation':
			$required += [ 'description' => 5000, 'timeline' => 160 ];
			$optional += [ 'package' => 200, 'budget' => 160 ];
			break;
		case 'consultation':
			$required += [ 'date' => 10, 'time' => 5, 'timezone' => 80, 'topic' => 5000 ];
			$optional['service'] = 200;
			break;
		default:
			return validation_error( 'kind', 'Choose a valid inquiry type.' );
	}
	if ( true !== ( $raw['consent'] ?? null ) ) {
		return validation_error( 'consent', 'Consent is required to submit an inquiry.' );
	}
	$special = [ 'kind' => true, 'consent' => true, 'website' => true ];
	if ( 'quotation' === $kind ) {
		$special['services'] = true;
	}
	if ( array_diff_key( $raw, $required, $optional, $special ) ) {
		return failure( 'inquiry_schema', 400, 'The inquiry contains unsupported fields.' );
	}

	$details = [ 'kind' => $kind, 'consent' => true ];
	foreach ( $required + $optional as $field => $limit ) {
		if ( ! array_key_exists( $field, $raw ) && isset( $optional[ $field ] ) ) {
			continue;
		}
		$value = $raw[ $field ] ?? null;
		if ( ! is_string( $value ) || strlen( $value ) > 4 * $limit || preg_match_all( '/./us', $value ) > $limit ) {
			return validation_error( $field, 'Enter a valid value within the allowed length.' );
		}
		$value = trim( $value );
		if ( 'email' === $field ) {
			if ( ! is_email( $value ) || sanitize_email( $value ) !== $value ) {
				return validation_error( $field, 'Enter a valid email address.' );
			}
		} elseif ( in_array( $field, [ 'service', 'package', 'date', 'time', 'timezone' ], true ) ) {
			// Check structured values against their original syntax below.
		} else {
			$value = sanitize_textarea_field( $value );
			if ( $limit < 5000 ) {
				$value = preg_replace( '/[\r\n\t]+/', ' ', $value );
			}
		}
		if ( '' === $value && isset( $required[ $field ] ) ) {
			return validation_error( $field, 'Please complete this field.' );
		}
		if ( '' !== $value ) {
			$details[ $field ] = $value;
		}
	}

	foreach ( [ 'service' => 'digivora_service', 'package' => 'digivora_package' ] as $field => $type ) {
		if ( isset( $details[ $field ] ) && ! published_reference( $details[ $field ], $type ) ) {
			return validation_error( $field, 'Choose an option that is currently available.' );
		}
	}
	if ( 'quotation' === $kind ) {
		$services = $raw['services'] ?? null;
		if ( ! is_array( $services ) || ! array_is_list( $services ) || count( $services ) > 30 ) {
			return validation_error( 'services', 'Choose up to 30 listed services.' );
		}
		foreach ( $services as $service ) {
			if ( ! is_string( $service ) || strlen( $service ) > 800 || preg_match_all( '/./us', $service ) > 200
				|| ! published_reference( $service, 'digivora_service' ) || in_array( $service, $details['services'] ?? [], true ) ) {
				return validation_error( 'services', 'Choose distinct services that are currently available.' );
			}
			$details['services'][] = $service;
		}
		if ( ! $services && get_posts( [
			'post_type' => 'digivora_service', 'post_status' => 'publish', 'has_password' => false, 'fields' => 'ids', 'numberposts' => 1,
		] ) ) {
			return validation_error( 'services', 'Choose at least one service.' );
		}
		$details['services'] = $services;
	}
	if ( 'consultation' === $kind ) {
		if ( ! in_array( $details['timezone'], \DateTimeZone::listIdentifiers( \DateTimeZone::ALL_WITH_BC ), true ) ) {
			return validation_error( 'timezone', 'Choose a valid timezone.' );
		}
		if ( ! future_minute( $details['date'], $details['time'], $details['timezone'] ) ) {
			return validation_error( 'date', 'Choose a valid future date and time in your selected timezone.' );
		}
	}
	return $details;
}

function receipt( string $reference, int $status ): \WP_REST_Response {
	return new \WP_REST_Response( [ 'reference' => $reference ], $status, [ 'Cache-Control' => 'no-store' ] );
}

function submit( \WP_REST_Request $request ): \WP_Error|\WP_REST_Response {
	if ( 'POST' !== ( $_SERVER['REQUEST_METHOD'] ?? '' ) || $request->get_query_params() !== [] ) {
		return failure( 'inquiry_request', 400, 'Send a direct POST request without query parameters.' );
	}
	$body = $request->get_body();
	if ( strlen( $body ) > MAX_BODY ) {
		return failure( 'inquiry_size', 413, 'The inquiry is too large.' );
	}
	if ( 'application/json' !== ( $request->get_content_type()['value'] ?? '' ) ) {
		return failure( 'inquiry_media', 415, 'Send the inquiry as application/json.' );
	}
	$key = $request->get_header( 'idempotency-key' ) ?? '';
	if ( ! preg_match( '/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/iD', $key ) ) {
		return failure( 'inquiry_key', 400, 'A valid submission key is required.' );
	}
	$decoded = json_decode( $body, false, 8 );
	if ( ! $decoded instanceof \stdClass ) {
		return failure( 'inquiry_schema', 400, 'Send the inquiry as a JSON object.' );
	}
	$raw = (array) $decoded;
	if ( array_key_exists( 'website', $raw ) && '' !== $raw['website'] ) {
		$rate = consume_rate_limit();
		return true === $rate ? failure( 'inquiry_rejected', 400, 'The inquiry could not be accepted.' ) : $rate;
	}

	unset( $raw['website'] );
	ksort( $raw );
	$slug = hash_hmac( 'sha256', strtolower( $key ), wp_salt( 'auth' ) );
	$digest = hash_hmac( 'sha256', wp_json_encode( $raw ), wp_salt( 'auth' ) );
	$result = with_lock( 'submission', $slug, static function () use ( $slug, $digest, $raw ) {
		global $wpdb;
		$existing = $wpdb->get_row( $wpdb->prepare(
			"SELECT post_title, post_content FROM $wpdb->posts WHERE post_type = %s AND post_name IN (%s, %s) LIMIT 1",
			POST_TYPE, $slug, $slug . '__trashed'
		) );
		if ( $wpdb->last_error ) {
			return unavailable();
		}
		if ( $existing ) {
			$record = json_decode( $existing->post_content, true );
			return hash_equals( $record['digest'] ?? '', $digest )
				? receipt( $existing->post_title, 200 )
				: failure( 'inquiry_conflict', 409, 'This submission key was already used for different details.' );
		}
		$rate = consume_rate_limit();
		if ( true !== $rate ) {
			return $rate;
		}
		$details = validate( $raw );
		if ( is_wp_error( $details ) ) {
			return $details;
		}
		$reference = 'DV-' . strtoupper( bin2hex( random_bytes( 12 ) ) );
		$content = wp_json_encode( [ 'digest' => $digest, 'details' => $details ], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE );
		if ( false === $content ) {
			return unavailable();
		}
		// Store the request and its retry marker in the same WordPress row.
		$suppressed = $wpdb->suppress_errors();
		try {
			$id = wp_insert_post( wp_slash( [
				'post_type' => POST_TYPE, 'post_status' => 'private', 'post_title' => $reference,
				'post_name' => $slug, 'post_content' => $content, 'post_content_filtered' => $details['kind'],
				'post_excerpt' => 'new', 'comment_status' => 'closed', 'ping_status' => 'closed',
			] ), true, false );
		} finally {
			$wpdb->suppress_errors( $suppressed );
		}
		if ( is_wp_error( $id ) || ! $id ) {
			return unavailable();
		}
		$saved = $wpdb->get_row( $wpdb->prepare(
			"SELECT post_type, post_status, post_title, post_name, post_content FROM $wpdb->posts WHERE ID = %d",
			$id
		) );
		if ( ! $saved || POST_TYPE !== $saved->post_type || 'private' !== $saved->post_status || $reference !== $saved->post_title
			|| $slug !== $saved->post_name || $content !== $saved->post_content ) {
			return unavailable();
		}
		return receipt( $reference, 201 );
	} );

	if ( $result instanceof \WP_REST_Response && 201 === $result->get_status() ) {
		notify( $result->get_data()['reference'] );
	}
	return $result;
}

function notify( string $reference ): void {
	if ( ! defined( 'DIGIVORA_INQUIRY_NOTIFY' ) || ! DIGIVORA_INQUIRY_NOTIFY ) {
		return;
	}
	$recipient = get_option( 'admin_email' );
	if ( ! is_email( $recipient ) ) {
		return;
	}
	try {
		wp_mail(
			$recipient,
			'New Digivora inquiry ' . $reference,
			"An inquiry was stored in WordPress.\n\n" . admin_url( 'edit.php?post_type=' . POST_TYPE )
		);
	} catch ( \Throwable ) {
		// The saved inquiry remains available if the mail transport fails.
	}
}

