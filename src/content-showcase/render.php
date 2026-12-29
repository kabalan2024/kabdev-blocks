<?php
/**
 * Server-side render for the Content Showcase block.
 *
 * Available variables (provided by WordPress):
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Inner content (unused, this block has none).
 * @var WP_Block $block      Block instance.
 *
 * @package KabDevBlocks
 */

defined( 'ABSPATH' ) || exit;

$showcase_post_type = isset( $attributes['postType'] ) ? sanitize_key( $attributes['postType'] ) : 'post';
if ( ! post_type_exists( $showcase_post_type ) || ! is_post_type_viewable( $showcase_post_type ) ) {
	$showcase_post_type = 'post';
}

$allowed_orderby  = array( 'date', 'title', 'modified', 'menu_order', 'rand' );
$showcase_orderby = isset( $attributes['orderBy'] ) && in_array( $attributes['orderBy'], $allowed_orderby, true ) ? $attributes['orderBy'] : 'date';
$showcase_order   = isset( $attributes['order'] ) && 'asc' === $attributes['order'] ? 'ASC' : 'DESC';
$number           = isset( $attributes['numberOfItems'] ) ? min( 12, max( 1, absint( $attributes['numberOfItems'] ) ) ) : 3;
$columns          = isset( $attributes['columns'] ) ? min( 4, max( 1, absint( $attributes['columns'] ) ) ) : 3;
$excerpt_length   = isset( $attributes['excerptLength'] ) ? min( 55, max( 5, absint( $attributes['excerptLength'] ) ) ) : 20;
$show_image       = ! empty( $attributes['showImage'] );
$show_date        = ! empty( $attributes['showDate'] );
$show_excerpt     = ! empty( $attributes['showExcerpt'] );
$link_text        = isset( $attributes['linkText'] ) ? trim( (string) $attributes['linkText'] ) : '';
$empty_message    = isset( $attributes['emptyMessage'] ) ? trim( (string) $attributes['emptyMessage'] ) : '';

$query_args = array(
	'post_type'           => $showcase_post_type,
	'post_status'         => 'publish',
	'posts_per_page'      => $number,
	'orderby'             => $showcase_orderby,
	'order'               => $showcase_order,
	'ignore_sticky_posts' => true,
	'no_found_rows'       => true,
);

// Never list the page the block is placed on.
if ( is_singular() ) {
	$query_args['post__not_in'] = array( get_queried_object_id() );
}

if ( 'post' === $showcase_post_type && ! empty( $attributes['categories'] ) && is_array( $attributes['categories'] ) ) {
	$query_args['category__in'] = array_filter( array_map( 'absint', $attributes['categories'] ) );
}

/**
 * Filters the WP_Query arguments used by the Content Showcase block.
 *
 * @since 1.0.0
 *
 * @param array    $query_args WP_Query arguments.
 * @param array    $attributes Block attributes.
 * @param WP_Block $block      Block instance.
 */
$query_args = apply_filters( 'kabdev_blocks_content_showcase_query_args', $query_args, $attributes, $block );

$showcase_query = new WP_Query( $query_args );

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class' => 'columns-' . $columns,
		'style' => '--kabdev-showcase-columns:' . $columns . ';',
	)
);

if ( ! $showcase_query->have_posts() ) {
	if ( '' !== $empty_message ) {
		printf(
			'<div %1$s><p class="wp-block-kabdev-content-showcase__empty">%2$s</p></div>',
			$wrapper_attributes, // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped by get_block_wrapper_attributes().
			esc_html( $empty_message )
		);
	}
	return;
}
?>
<div <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Escaped by get_block_wrapper_attributes(). ?>>
	<ul class="wp-block-kabdev-content-showcase__list">
		<?php
		while ( $showcase_query->have_posts() ) :
			$showcase_query->the_post();
			$item_title = get_the_title();
			if ( '' === $item_title ) {
				$item_title = __( '(no title)', 'kabdev-blocks' );
			}
			?>
			<li class="wp-block-kabdev-content-showcase__item">
				<?php if ( $show_image && has_post_thumbnail() ) : ?>
					<a class="wp-block-kabdev-content-showcase__image" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true">
						<?php the_post_thumbnail( 'medium_large', array( 'loading' => 'lazy' ) ); ?>
					</a>
				<?php endif; ?>

				<div class="wp-block-kabdev-content-showcase__body">
					<h3 class="wp-block-kabdev-content-showcase__title">
						<a href="<?php the_permalink(); ?>"><?php echo esc_html( wp_strip_all_tags( $item_title ) ); ?></a>
					</h3>

					<?php if ( $show_date ) : ?>
						<time class="wp-block-kabdev-content-showcase__date" datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>">
							<?php echo esc_html( get_the_date() ); ?>
						</time>
					<?php endif; ?>

					<?php
					/**
					 * Filters extra HTML shown under each item's title, such as a price.
					 *
					 * @since 1.0.0
					 *
					 * @param string $meta_html Extra HTML. Default empty.
					 * @param int    $post_id   Current item ID.
					 * @param array  $attributes Block attributes.
					 */
					$item_meta = apply_filters( 'kabdev_blocks_content_showcase_item_meta', '', get_the_ID(), $attributes );
					if ( '' !== $item_meta ) {
						echo '<div class="wp-block-kabdev-content-showcase__meta">' . wp_kses_post( $item_meta ) . '</div>';
					}
					?>

					<?php if ( $show_excerpt ) : ?>
						<p class="wp-block-kabdev-content-showcase__excerpt">
							<?php echo esc_html( wp_trim_words( get_the_excerpt(), $excerpt_length, '…' ) ); ?>
						</p>
					<?php endif; ?>

					<?php if ( '' !== $link_text ) : ?>
						<a class="wp-block-kabdev-content-showcase__link" href="<?php the_permalink(); ?>">
							<?php echo esc_html( $link_text ); ?>
							<span class="screen-reader-text">
								<?php
								/* translators: %s: item title. */
								echo esc_html( sprintf( __( 'about %s', 'kabdev-blocks' ), wp_strip_all_tags( $item_title ) ) );
								?>
							</span>
						</a>
					<?php endif; ?>
				</div>
			</li>
		<?php endwhile; ?>
	</ul>
</div>
<?php
wp_reset_postdata();
