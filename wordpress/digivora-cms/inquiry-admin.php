<?php

namespace Digivora\CMS\Inquiries;

defined( 'ABSPATH' ) || exit;

function kinds(): array {
	return [ 'contact' => 'Contact', 'quotation' => 'Quotation', 'consultation' => 'Consultation' ];
}

function statuses(): array {
	return [ 'new' => 'New', 'contacted' => 'Contacted', 'in-progress' => 'In Progress', 'closed' => 'Closed' ];
}

add_action( 'init', static function (): void {
	$caps = array_fill_keys( [
		'edit_post', 'read_post', 'delete_post', 'edit_posts', 'edit_others_posts', 'edit_private_posts',
		'edit_published_posts', 'read_private_posts', 'publish_posts', 'delete_posts', 'delete_private_posts',
		'delete_published_posts', 'delete_others_posts',
	], 'manage_options' );
	$caps['create_posts'] = 'do_not_allow';

	register_post_type( POST_TYPE, [
		'labels' => [
			'name' => 'Inquiries', 'singular_name' => 'Inquiry', 'edit_item' => 'Edit Inquiry',
			'search_items' => 'Search Inquiries', 'not_found' => 'No inquiries found.',
		],
		'public' => false, 'publicly_queryable' => false, 'exclude_from_search' => true,
		'show_ui' => true, 'show_in_rest' => false, 'show_in_nav_menus' => false,
		'rest_base' => false, 'rewrite' => false, 'query_var' => false, 'supports' => false,
		'capabilities' => $caps, 'map_meta_cap' => false, 'menu_icon' => 'dashicons-email-alt',
	] );
} );

function details( \WP_Post $post ): array {
	// The classic editor passes HTML-escaped post content to its meta boxes.
	$record = json_decode( get_post_field( 'post_content', $post->ID, 'raw' ), true );
	return $record['details'] ?? [];
}

add_filter( 'manage_' . POST_TYPE . '_posts_columns', static fn ( array $columns ): array => [
	'cb' => $columns['cb'], 'title' => 'Reference', 'inquiry_kind' => 'Type',
	'inquiry_client' => 'Client', 'inquiry_status' => 'Status', 'date' => 'Submitted',
] );

add_filter( 'manage_edit-' . POST_TYPE . '_sortable_columns', static fn ( array $columns ): array => [
	'title' => 'title', 'date' => 'date', 'inquiry_kind' => 'inquiry_kind', 'inquiry_status' => 'inquiry_status',
] );

add_action( 'manage_' . POST_TYPE . '_posts_custom_column', static function ( string $column, int $id ): void {
	$post = get_post( $id );
	if ( 'inquiry_kind' === $column ) {
		echo esc_html( kinds()[ $post->post_content_filtered ] ?? '' );
	} elseif ( 'inquiry_status' === $column ) {
		echo esc_html( statuses()[ $post->post_excerpt ] ?? '' );
	} elseif ( 'inquiry_client' === $column ) {
		$data = details( $post );
		echo esc_html( $data['name'] ?? '' ) . '<br>' . esc_html( $data['email'] ?? '' );
	}
}, 10, 2 );

add_action( 'restrict_manage_posts', static function ( string $type, string $position ): void {
	if ( POST_TYPE !== $type || 'top' !== $position || ! current_user_can( 'manage_options' ) ) {
		return;
	}
	foreach ( [ 'inquiry_kind' => [ 'All inquiry types', kinds() ], 'inquiry_status' => [ 'All inquiry statuses', statuses() ] ] as $key => [ $label, $choices ] ) {
		printf( '<select name="%s" aria-label="%s"><option value="">%s</option>', esc_attr( $key ), esc_attr( $label ), esc_html( $label ) );
		$current = filter_value( $key );
		foreach ( $choices as $value => $text ) {
			printf( '<option value="%s"%s>%s</option>', esc_attr( $value ), selected( $current, $value, false ), esc_html( $text ) );
		}
		echo '</select>';
	}
}, 10, 2 );

function filter_value( string $key ): string {
	$value = $_GET[ $key ] ?? '';
	return is_string( $value ) ? sanitize_key( wp_unslash( $value ) ) : '';
}

function is_list_query( \WP_Query $query ): bool {
	return is_admin() && 'edit.php' === ( $GLOBALS['pagenow'] ?? '' )
		&& $query->is_main_query() && POST_TYPE === $query->get( 'post_type' ) && current_user_can( 'manage_options' );
}

add_filter( 'posts_where', static function ( string $where, \WP_Query $query ): string {
	global $wpdb;
	if ( is_list_query( $query ) ) {
		$kind = filter_value( 'inquiry_kind' );
		$status = filter_value( 'inquiry_status' );
		if ( isset( kinds()[ $kind ] ) ) {
			$where .= $wpdb->prepare( " AND $wpdb->posts.post_content_filtered = %s", $kind );
		}
		if ( isset( statuses()[ $status ] ) ) {
			$where .= $wpdb->prepare( " AND $wpdb->posts.post_excerpt = %s", $status );
		}
	}
	return $where;
}, 10, 2 );

add_filter( 'posts_orderby', static function ( string $orderby, \WP_Query $query ): string {
	global $wpdb;
	if ( ! is_list_query( $query ) ) {
		return $orderby;
	}
	$column = match ( $query->get( 'orderby' ) ) {
		'inquiry_kind' => 'post_content_filtered',
		'inquiry_status' => 'post_excerpt',
		default => '',
	};
	if ( '' === $column ) {
		return $orderby;
	}
	$direction = 'ASC' === strtoupper( $query->get( 'order' ) ) ? 'ASC' : 'DESC';
	return "$wpdb->posts.$column $direction, $wpdb->posts.post_date DESC, $wpdb->posts.ID DESC";
}, 10, 2 );

add_filter( 'post_row_actions', static function ( array $actions, \WP_Post $post ): array {
	if ( POST_TYPE === $post->post_type ) {
		unset( $actions['inline hide-if-no-js'] );
	}
	return $actions;
}, 10, 2 );

add_filter( 'bulk_actions-edit-' . POST_TYPE, static function ( array $actions ): array {
	unset( $actions['edit'] );
	return $actions;
} );

add_action( 'add_meta_boxes_' . POST_TYPE, static function (): void {
	remove_meta_box( 'submitdiv', POST_TYPE, 'side' );
	add_meta_box( 'digivora_inquiry_details', 'Submitted details', __NAMESPACE__ . '\show_details', POST_TYPE );
	add_meta_box( 'digivora_inquiry_workflow', 'Inquiry management', __NAMESPACE__ . '\show_workflow', POST_TYPE, 'side' );
} );

function show_details( \WP_Post $post ): void {
	$labels = [
		'name' => 'Name', 'email' => 'Email', 'phone' => 'Phone', 'company' => 'Company',
		'service' => 'Service', 'services' => 'Services', 'package' => 'Package', 'message' => 'Message',
		'description' => 'Project description', 'budget' => 'Budget', 'timeline' => 'Expected timeline',
		'date' => 'Preferred date', 'time' => 'Preferred time', 'timezone' => 'Timezone', 'topic' => 'Discussion topic',
		'consent' => 'Consent to use these details to respond',
	];
	$data = details( $post );
	$fields = [
		'Reference' => $post->post_title,
		'Type' => kinds()[ $post->post_content_filtered ] ?? '',
		'Submitted (site time)' => get_the_date( 'Y-m-d H:i:s T', $post ),
	];
	foreach ( $labels as $field => $label ) {
		if ( isset( $data[ $field ] ) ) {
			$value = $data[ $field ];
			$fields[ $label ] = is_array( $value ) ? implode( ', ', $value ) : ( true === $value ? 'Given' : $value );
		}
	}
	echo '<table class="form-table" role="presentation">';
	foreach ( $fields as $label => $value ) {
		printf( '<tr><th scope="row">%s</th><td>%s</td></tr>', esc_html( $label ), nl2br( esc_html( $value ) ) );
	}
	echo '</table>';
}

function show_workflow( \WP_Post $post ): void {
	wp_nonce_field( 'digivora_inquiry_update_' . $post->ID, 'digivora_inquiry_nonce' );
	echo '<p><label for="digivora_inquiry_status">Status</label><br><select name="digivora_inquiry_status" id="digivora_inquiry_status">';
	foreach ( statuses() as $value => $label ) {
		printf( '<option value="%s"%s>%s</option>', esc_attr( $value ), selected( $post->post_excerpt, $value, false ), esc_html( $label ) );
	}
	echo '</select></p>';
	printf(
		'<p><label for="digivora_inquiry_notes">Private internal notes</label><textarea class="widefat" rows="6" maxlength="5000" id="digivora_inquiry_notes" name="digivora_inquiry_notes">%s</textarea></p>',
		esc_textarea( get_post_meta( $post->ID, '_digivora_inquiry_notes', true ) )
	);
	submit_button( 'Save inquiry', 'primary', 'save', false );
}

function can_save_workflow( int $id ): bool {
	$nonce = $_POST['digivora_inquiry_nonce'] ?? null;
	return is_string( $nonce ) && current_user_can( 'edit_post', $id )
		&& wp_verify_nonce( wp_unslash( $nonce ), 'digivora_inquiry_update_' . $id );
}

add_filter( 'wp_insert_post_data', static function ( array $data, array $postarr, array $original, bool $update ): array {
	if ( ! $update || POST_TYPE !== $data['post_type'] ) {
		return $data;
	}
	$post = get_post( $postarr['ID'] );
	$data = array_replace( $data, wp_slash( [
		'post_title' => $post->post_title, 'post_content' => $post->post_content, 'post_name' => $post->post_name,
		'post_content_filtered' => $post->post_content_filtered, 'post_excerpt' => $post->post_excerpt,
		'post_date' => $post->post_date, 'post_date_gmt' => $post->post_date_gmt,
	] ) );
	if ( 'trash' !== $data['post_status'] ) {
		$data['post_status'] = 'private';
	}
	$status = $_POST['digivora_inquiry_status'] ?? null;
	if ( is_string( $status ) && isset( statuses()[ $status ] ) && can_save_workflow( $post->ID ) ) {
		$data['post_excerpt'] = $status;
	}
	return $data;
}, 10, 4 );

add_action( 'save_post_' . POST_TYPE, static function ( int $id ): void {
	$notes = $_POST['digivora_inquiry_notes'] ?? null;
	if ( is_string( $notes ) && strlen( $notes ) <= 20000 && can_save_workflow( $id ) ) {
		update_post_meta( $id, '_digivora_inquiry_notes', wp_slash( sanitize_textarea_field( wp_unslash( $notes ) ) ) );
	}
} );

