<?php
/**
 * Optional integrations with popular plugins.
 *
 * Each integration only runs when the plugin it targets is active, so
 * KabDev Blocks has no hard dependencies.
 *
 * @package KabDevBlocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Show the price of WooCommerce products and LearnPress courses in the
 * Content Showcase block.
 *
 * @since 1.0.0
 *
 * @param string $meta_html Extra HTML shown under the item title.
 * @param int    $post_id   Current item ID.
 * @return string
 */
function kabdev_blocks_showcase_price( $meta_html, $post_id ) {
	$post_type = get_post_type( $post_id );

	if ( 'product' === $post_type && function_exists( 'wc_get_product' ) ) {
		$product = wc_get_product( $post_id );
		if ( $product ) {
			$meta_html .= $product->get_price_html();
		}
	}

	if ( 'lp_course' === $post_type && function_exists( 'learn_press_get_course' ) ) {
		$course = learn_press_get_course( $post_id );
		if ( $course && method_exists( $course, 'get_course_price_html' ) ) {
			$meta_html .= $course->get_course_price_html();
		}
	}

	return $meta_html;
}
add_filter( 'kabdev_blocks_content_showcase_item_meta', 'kabdev_blocks_showcase_price', 10, 2 );
