<?php
/**
 * EnduNAD+ Performance – theme bootstrap.
 *
 * Every page is one template with its CSS inlined, so this file only does three
 * things: serve the extra pages (advertorial, briefing) on their own paths, set
 * the document title, and stop WordPress and plugins from adding assets the
 * pages do not use.
 *
 * @package EnduNAD_Performance
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'ENDUNAD_PERFORMANCE_VERSION', '2.1.0' );

add_action(
	'after_setup_theme',
	function () {
		add_theme_support( 'title-tag' );
		add_theme_support( 'html5', array( 'script', 'style' ) );
	}
);

/**
 * Pages served by the theme itself, without a WordPress page behind them.
 * Path (no slashes at the ends) => array( template file, document title ).
 * Generated from the page list in landing/build.mjs.
 *
 * @return array
 */
function endunad_performance_routes() {
	return array(
		'magazin/energie-um-17-uhr' => array( 'tpl-advertorial.php', 'Warum viele lange Arbeitstage um 17 Uhr kippen | Anzeige' ),
		'briefing' => array( 'tpl-briefing.php', 'Executive Briefing: Warum um 17 Uhr die Energie fehlt | EnduNAD+' ),
	);
}

/**
 * The route for the current request, or null when the landing page should answer.
 *
 * @return array|null
 */
function endunad_performance_current_route() {
	static $endunad_route = false;
	if ( false !== $endunad_route ) {
		return $endunad_route;
	}
	$endunad_route = null;
	if ( is_admin() || empty( $_SERVER['REQUEST_URI'] ) ) {
		return $endunad_route;
	}
	$endunad_path = trim( (string) wp_parse_url( wp_unslash( $_SERVER['REQUEST_URI'] ), PHP_URL_PATH ), '/' );
	$endunad_base = trim( (string) wp_parse_url( home_url(), PHP_URL_PATH ), '/' );
	if ( '' !== $endunad_base && 0 === strpos( $endunad_path . '/', $endunad_base . '/' ) ) {
		$endunad_path = trim( substr( $endunad_path, strlen( $endunad_base ) ), '/' );
	}
	$endunad_routes = endunad_performance_routes();
	if ( isset( $endunad_routes[ $endunad_path ] ) && is_readable( get_template_directory() . '/' . $endunad_routes[ $endunad_path ][0] ) ) {
		$endunad_route = $endunad_routes[ $endunad_path ];
	}
	return $endunad_route;
}

/**
 * A route is not a post: clear the query WordPress derived from the URL, so the
 * request is neither looked up in the database nor answered as "404 Not Found".
 */
add_filter(
	'request',
	function ( $endunad_vars ) {
		return endunad_performance_current_route() ? array() : $endunad_vars;
	}
);

add_filter(
	'template_include',
	function ( $endunad_template ) {
		$endunad_route = endunad_performance_current_route();
		return $endunad_route ? get_template_directory() . '/' . $endunad_route[0] : $endunad_template;
	},
	99
);

/**
 * Keep the route's own URL: no redirect to a "canonical" address of the cleared query.
 */
add_action(
	'template_redirect',
	function () {
		if ( endunad_performance_current_route() ) {
			remove_action( 'template_redirect', 'redirect_canonical' );
		}
	},
	0
);

/**
 * Advertorial and briefing are landing pages for paid traffic, not search results.
 */
add_filter(
	'wp_robots',
	function ( $endunad_robots ) {
		if ( endunad_performance_current_route() ) {
			$endunad_robots['noindex'] = true;
			$endunad_robots['follow']  = true;
			unset( $endunad_robots['max-image-preview'] );
		}
		return $endunad_robots;
	}
);

add_filter(
	'pre_get_document_title',
	function () {
		$endunad_route = endunad_performance_current_route();
		return $endunad_route ? $endunad_route[1] : 'EnduNAD+ – Executive Performance Protokoll | Höchstleistung ohne Burnout';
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
