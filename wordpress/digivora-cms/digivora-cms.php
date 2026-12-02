<?php
/**
 * Plugin Name: Digivora CMS
 * Description: Editorial content types and REST fields for the Digivora frontend.
 * Version: 1.2.0
 * Requires at least: 6.4
 * Requires PHP: 8.2
 */

namespace Digivora\CMS;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once __DIR__ . '/site-settings.php';
require_once __DIR__ . '/inquiries.php';

function content_types(): array {
	return [
		'digivora_service' => [ 'Service', 'Services', 'services', [ 'excerpt', 'editor', 'page-attributes' ] ],
		'digivora_package' => [ 'Pricing Package', 'Pricing Packages', 'pricing-packages', [ 'excerpt', 'page-attributes' ] ],
		'digivora_faq'     => [ 'FAQ', 'FAQs', 'faqs', [ 'editor', 'page-attributes' ] ],
		'digivora_project' => [ 'Project', 'Projects', null, [ 'excerpt', 'editor', 'thumbnail' ] ],
	];
}

/** Field labels and REST schemas also drive the fields panel in the editor. */
function fields( string $post_type ): array {
	$text = [ 'type' => 'string' ];
	$list = [ 'type' => 'array', 'items' => $text ];
	$rows = static function ( array $properties ): array {
		return [
			'type'  => 'array',
			'items' => [
				'type'                 => 'object',
				'properties'           => $properties,
				'required'             => array_keys( $properties ),
				'additionalProperties' => false,
			],
		];
	};

	return match ( $post_type ) {
		'digivora_service' => [
			'icon'         => [ 'Lucide icon', $text ],
			'category'     => [ 'Service category slug', $text ],
			'deliverables' => [ 'Deliverables', $list ],
			'benefits'     => [ 'Benefits', $list ],
			'process'      => [ 'Process steps', $rows( [ 'title' => $text, 'description' => $text ] ) ],
			'faqs'         => [ 'Service FAQs', $rows( [ 'question' => $text, 'answer' => $text ] ) ],
		],
		'digivora_package' => [
			'price'        => [ 'Price label', $text ],
			'billingCycle' => [ 'Billing cycle', [ 'type' => 'string', 'enum' => [ 'custom', 'monthly', 'one-time' ] ], 'custom' ],
			'features'     => [ 'Features', $list ],
			'isPopular'    => [ 'Highlight this package', [ 'type' => 'boolean' ] ],
			'ctaLabel'     => [ 'Button label', $text ],
			'ctaHref'      => [ 'Button link', $text ],
		],
		'digivora_faq' => [
			'category' => [ 'FAQ category', $text ],
		],
		'digivora_project' => [
			'category' => [ 'Project category', $text ],
			'tags'     => [ 'Project tags', $list ],
		],
		'post' => [
			'readingTime' => [ 'Reading time in minutes', [ 'type' => 'integer', 'minimum' => 0 ] ],
		],
		default => [],
	};
}

function register_content(): void {
	foreach ( content_types() as $type => [ $singular, $plural, $rest_base, $supports ] ) {
		$expose = null !== $rest_base;
		register_post_type(
			$type,
			[
				'labels'             => [
					'name'          => $plural,
					'singular_name' => $singular,
					'add_new_item'  => "Add $singular",
					'edit_item'     => "Edit $singular",
				],
				'public'             => $expose,
				'publicly_queryable' => false,
				'exclude_from_search' => true,
				'show_in_nav_menus'   => false,
				'show_ui'            => true,
				'show_in_rest'       => $expose,
				'rest_base'          => $rest_base,
				'rewrite'            => false,
				'query_var'          => false,
				'supports'           => array_merge( [ 'title', 'revisions', 'custom-fields' ], $supports ),
			]
		);
	}

	foreach ( array_merge( [ 'post' ], array_keys( content_types() ) ) as $type ) {
		foreach ( fields( $type ) as $key => $config ) {
			[ $label, $schema ] = $config;
			register_post_meta(
				$type,
				$key,
				[
					'type'              => $schema['type'],
					'description'       => $label,
					'single'            => true,
					'revisions_enabled' => true,
					'default'           => field_default( $config ),
					'show_in_rest'      => [ 'schema' => $schema ],
					'sanitize_callback' => static fn ( $value ) => sanitize_field( $key, $value, $schema ),
				]
			);
		}
	}
}
add_action( 'init', __NAMESPACE__ . '\register_content' );

function field_default( array $config ): mixed {
	return $config[2] ?? match ( $config[1]['type'] ) {
		'array'   => [],
		'boolean' => false,
		'integer' => 0,
		default   => '',
	};
}

function sanitize_field( string $key, mixed $value, array $schema ): mixed {
	if ( 'array' === $schema['type'] ) {
		return array_map(
			static function ( $item ) {
				return is_array( $item ) ? array_map( 'sanitize_textarea_field', $item ) : sanitize_text_field( $item );
			},
			is_array( $value ) ? $value : []
		);
	}

	return match ( $schema['type'] ) {
		'boolean' => rest_sanitize_boolean( $value ),
		'integer' => max( 0, (int) $value ),
		default   => 'ctaHref' === $key ? sanitize_url( $value, [ 'http', 'https' ] ) : sanitize_text_field( $value ),
	};
}

function add_fields_panel( string $post_type ): void {
	if ( isset( content_types()[ $post_type ] ) ) {
		remove_meta_box( 'postcustom', $post_type, 'normal' );
	}
	if ( fields( $post_type ) ) {
		add_meta_box( 'digivora-fields', 'Digivora fields', __NAMESPACE__ . '\render_fields_panel', $post_type );
	}
}
add_action( 'add_meta_boxes', __NAMESPACE__ . '\add_fields_panel' );

function render_fields_panel( \WP_Post $post ): void {
	wp_nonce_field( 'digivora_save_fields', 'digivora_fields_nonce' );
	foreach ( fields( $post->post_type ) as $key => [ $label, $schema ] ) {
		$value = get_post_meta( $post->ID, $key, true );
		$id    = 'digivora_' . $key;
		$name  = 'digivora_fields[' . $key . ']';
		echo '<p><label for="' . esc_attr( $id ) . '"><strong>' . esc_html( $label ) . '</strong></label></p>';
		if ( isset( $schema['enum'] ) || 'boolean' === $schema['type'] ) {
			$options = $schema['enum'] ?? [ '0', '1' ];
			echo '<select id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '">';
			foreach ( $options as $option ) {
				$caption = 'boolean' === $schema['type'] ? ( '1' === $option ? 'Yes' : 'No' ) : $option;
				echo '<option value="' . esc_attr( $option ) . '"' . selected( (string) ( $value ?: '0' ), $option, false ) . '>' . esc_html( $caption ) . '</option>';
			}
			echo '</select>';
		} elseif ( 'array' === $schema['type'] ) {
			$structured = 'object' === $schema['items']['type'];
			$display    = $structured ? wp_json_encode( $value, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE ) : implode( "\n", $value );
			$hint       = $structured ? 'Enter a JSON list with these fields in each item: ' . implode( ', ', $schema['items']['required'] ) . '.' : 'Enter one item per line.';
			echo '<textarea class="widefat" rows="5" id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '" aria-describedby="' . esc_attr( $id ) . '_hint">' . esc_textarea( $display ) . '</textarea>';
			echo '<p class="description" id="' . esc_attr( $id ) . '_hint">' . esc_html( $hint ) . '</p>';
		} else {
			$input = 'integer' === $schema['type'] ? 'type="number" min="0"' : 'type="text"';
			echo '<input class="widefat" ' . $input . ' id="' . esc_attr( $id ) . '" name="' . esc_attr( $name ) . '" value="' . esc_attr( $value ) . '">';
		}
	}
}

function save_fields( int $post_id, \WP_Post $post ): void {
	$nonce = $_POST['digivora_fields_nonce'] ?? '';
	$input = $_POST['digivora_fields'] ?? [];
	if (
		! is_string( $nonce ) || ! wp_verify_nonce( wp_unslash( $nonce ), 'digivora_save_fields' )
		|| ! is_array( $input ) || ! current_user_can( 'edit_post', $post_id )
		|| wp_is_post_autosave( $post_id ) || wp_is_post_revision( $post_id )
	) {
		return;
	}
	foreach ( fields( $post->post_type ) as $key => [ , $schema ] ) {
		if ( ! isset( $input[ $key ] ) || ! is_string( $input[ $key ] ) ) {
			continue;
		}
		$value = wp_unslash( $input[ $key ] );
		if ( 'array' === $schema['type'] ) {
			$value = 'object' === $schema['items']['type']
				? ( '' === trim( $value ) ? [] : json_decode( $value, true ) )
				: array_values( array_filter( array_map( 'trim', preg_split( '/\R/', $value ) ), 'strlen' ) );
		}
		if ( is_wp_error( rest_validate_value_from_schema( $value, $schema, $key ) ) ) {
			add_filter( 'redirect_post_location', static fn ( $location ) => add_query_arg( 'digivora_invalid_fields', '1', $location ) );
			continue;
		}
		update_post_meta( $post_id, $key, wp_slash( $value ) );
	}
}
add_action( 'save_post', __NAMESPACE__ . '\save_fields', 10, 2 );

function show_fields_notice(): void {
	if ( isset( $_GET['digivora_invalid_fields'] ) ) {
		wp_admin_notice( 'One or more Digivora fields had an invalid value and retained their previous value.', [ 'type' => 'error' ] );
	}
}
add_action( 'admin_notices', __NAMESPACE__ . '\show_fields_notice' );
