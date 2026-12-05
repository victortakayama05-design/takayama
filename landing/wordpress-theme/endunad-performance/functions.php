<?php
/**
 * EnduNAD+ Performance – theme bootstrap.
 *
 * The landing page is one template (index.php) with its CSS inlined, so this
 * file only does two things: set the document title, and stop WordPress and
 * plugins from adding assets the page does not use.
 *
 * @package EnduNAD_Performance
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'ENDUNAD_PERFORMANCE_VERSION', '2.0.0' );

add_action(
	'after_setup_theme',
	function () {
		add_theme_support( 'title-tag' );
		add_theme_support( 'html5', array( 'script', 'style' ) );
	}
);

add_filter(
	'pre_get_document_title',
	function () {
		return 'EnduNAD+ – Executive Performance Protokoll | Höchstleistung ohne Burnout';
	}
);

/**
 * Head clean-up: emoji loader, feeds, REST/oEmbed discovery and generator tag.
 */
add_action(
	'init',
	function () {
		foreach ( array( 'wp_head', 'wp_footer', 'wp_print_footer_scripts' ) as $endunad_hook ) {
			foreach ( array( 1, 7, 10, 20 ) as $endunad_priority ) {
				remove_action( $endunad_hook, 'print_emoji_detection_script', $endunad_priority );
			}
		}
		remove_action( 'wp_print_styles', 'print_emoji_styles' );
		remove_action( 'wp_enqueue_scripts', 'wp_enqueue_emoji_styles' );
		remove_action( 'wp_head', 'wp_generator' );
		remove_action( 'wp_head', 'rsd_link' );
		remove_action( 'wp_head', 'wlwmanifest_link' );
		remove_action( 'wp_head', 'wp_shortlink_wp_head' );
		remove_action( 'wp_head', 'rest_output_link_wp_head' );
		remove_action( 'wp_head', 'wp_oembed_add_discovery_links' );
		remove_action( 'wp_head', 'feed_links', 2 );
		remove_action( 'wp_head', 'feed_links_extra', 3 );
		remove_action( 'wp_head', 'wp_print_auto_sizes_contain_css_fix', 1 );
		remove_action( 'wp_enqueue_scripts', 'wp_enqueue_global_styles' );
		remove_action( 'wp_footer', 'wp_enqueue_global_styles', 1 );
		add_filter( 'emoji_svg_url', '__return_false' );
		add_filter( 'wp_img_tag_add_auto_sizes', '__return_false' );
	}
);

/**
 * Drop block-editor and plugin front-end assets: the template uses none of them.
 */
function endunad_performance_dequeue() {
	foreach ( array( 'wp-block-library', 'wp-block-library-theme', 'classic-theme-styles', 'global-styles', 'core-block-supports', 'wp-img-auto-sizes-contain', 'wp-emoji-styles', 'hostinger-reach-subscription-block' ) as $endunad_style ) {
		wp_dequeue_style( $endunad_style );
	}
	foreach ( array( 'hostinger-reach-subscription-block-view', 'wp-emoji' ) as $endunad_script ) {
		wp_dequeue_script( $endunad_script );
	}
}
add_action( 'wp_enqueue_scripts', 'endunad_performance_dequeue', 9999 );
add_action( 'wp_print_styles', 'endunad_performance_dequeue', 9999 );
add_action( 'wp_footer', 'endunad_performance_dequeue', 1 );
