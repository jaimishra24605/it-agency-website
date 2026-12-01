<?php

namespace Digivora\CMS;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const SITE_OPTION = 'digivora_public_site';

function site_fields(): array {
	return [
		'aboutDescription'    => 'Site description',
		'contactEmail'        => 'Public contact email',
		'navServices'         => 'Services navigation label',
		'navAbout'            => 'About navigation label',
		'navPricing'          => 'Pricing navigation label',
		'navBlog'             => 'Blog navigation label',
		'navContact'          => 'Contact navigation label',
		'headerLabel'         => 'Header button label',
		'headerHref'          => 'Header button path',
		'heroPrimaryLabel'    => 'Hero primary button label',
		'heroPrimaryHref'     => 'Hero primary button path',
		'heroSecondaryLabel'  => 'Hero secondary button label',
		'heroSecondaryHref'   => 'Hero secondary button path',
		'homeCtaHeading'      => 'Homepage CTA heading',
		'homeCtaDescription'  => 'Homepage CTA description',
		'homeCtaLabel'        => 'Homepage CTA button label',
		'homeCtaHref'         => 'Homepage CTA button path',
	];
}

function sanitize_site_settings( mixed $input ): array {
	if ( ! is_array( $input ) ) {
		return [];
	}
	$settings = [];
	$routes   = [ '/', '/services', '/about', '/pricing', '/blog', '/contact', '/quotation', '/consultation' ];
	foreach ( site_fields() as $key => $label ) {
		if ( ! isset( $input[ $key ] ) || ! is_string( $input[ $key ] ) ) {
			continue;
		}
		$value = sanitize_text_field( $input[ $key ] );
		if ( str_ends_with( $key, 'Href' ) ) {
			$value = trim( $input[ $key ] );
			$path  = wp_parse_url( $value, PHP_URL_PATH );
			if ( ! in_array( $path, $routes, true ) || ! str_starts_with( $value, '/' )
				|| str_starts_with( $value, '//' ) || str_contains( $value, '\\' ) || preg_match( '/[\x00-\x20\x7f]/', $value )
			) {
				continue;
			}
			$value = sanitize_url( $value );
		} elseif ( 'contactEmail' === $key ) {
			$value = sanitize_email( $value );
			if ( ! is_email( $value ) ) {
				continue;
			}
		}
		if ( '' !== $value ) {
			$settings[ $key ] = $value;
		}
	}
	return $settings;
}

function get_site_settings(): array {
	$saved = get_option( SITE_OPTION, [] );
	return is_array( $saved ) ? array_intersect_key( $saved, site_fields() ) : [];
}

function register_site_settings(): void {
	register_setting( 'general', SITE_OPTION, [ 'type' => 'array', 'sanitize_callback' => __NAMESPACE__ . '\sanitize_site_settings' ] );
	add_settings_section(
		'digivora_public_site',
		'Digivora website',
		static function () {
			echo '<p>These values appear on the public website. Leave a field blank to use the website default. Button paths use existing site routes, such as <code>/quotation</code>.</p>';
		},
		'general'
	);
	foreach ( site_fields() as $key => $label ) {
		$id = 'digivora-' . $key;
		add_settings_field(
			$id,
			$label,
			static function () use ( $key, $id ) {
				$value = get_site_settings()[ $key ] ?? '';
				$type  = 'contactEmail' === $key ? 'email' : 'text';
				printf(
					'<input id="%s" name="%s[%s]" type="%s" value="%s" class="regular-text">',
					esc_attr( $id ),
					esc_attr( SITE_OPTION ),
					esc_attr( $key ),
					esc_attr( $type ),
					esc_attr( $value )
				);
			},
			'general',
			'digivora_public_site',
			[ 'label_for' => $id ]
		);
	}
}
add_action( 'admin_init', __NAMESPACE__ . '\register_site_settings' );

add_action(
	'rest_api_init',
	static function () {
		register_rest_route(
			'digivora/v1',
			'/site',
			[
				'methods'             => \WP_REST_Server::READABLE,
				'callback'            => static fn () => (object) get_site_settings(),
				'permission_callback' => '__return_true',
			]
		);
	}
);
