<?php
/**
 * Server-side output for the Copyright Date block.
 *
 * Output: [text before] © [start–]year [text after] · [link]
 * e.g.    Copyright © 2020–2026 Tucker Club · Privacy Policy
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 *
 * @var array $attributes Block attributes.
 */

$current_year = wp_date( 'Y' );

if ( ! empty( $attributes['startingYear'] ) && ! empty( $attributes['showStartingYear'] ) ) {
	$display_date = $attributes['startingYear'] . '–' . $current_year;
} else {
	$display_date = $current_year;
}

// Optional text before the © symbol, e.g. "Copyright".
$output = '';
if ( ! empty( $attributes['prefixText'] ) ) {
	$output .= esc_html( $attributes['prefixText'] ) . ' ';
}
$output .= '© ' . esc_html( $display_date );

// Text after the year: on by default; a blank field means the site title.
$show_suffix = ! isset( $attributes['showSuffix'] ) || $attributes['showSuffix'];
if ( $show_suffix ) {
	$suffix = isset( $attributes['suffixText'] ) ? trim( $attributes['suffixText'] ) : '';
	if ( '' === $suffix ) {
		$suffix = get_bloginfo( 'name' );
	}
	if ( '' !== $suffix ) {
		$output .= ' ' . esc_html( $suffix );
	}
}

// Optional link, e.g. to the Privacy Policy page.
$link_url = isset( $attributes['linkUrl'] ) ? esc_url( $attributes['linkUrl'] ) : '';
if ( '' !== $link_url ) {
	$link_text = ! empty( $attributes['linkText'] ) ? $attributes['linkText'] : $attributes['linkUrl'];
	$new_tab   = isset( $attributes['linkTarget'] ) && '_blank' === $attributes['linkTarget'];

	$output .= ' <span class="copyright-date-block__separator" aria-hidden="true">&middot;</span> ';
	$output .= sprintf(
		'<a href="%1$s"%2$s>%3$s</a>',
		$link_url,
		$new_tab ? ' target="_blank" rel="noopener noreferrer"' : '',
		esc_html( $link_text )
	);
}

printf( '<div %1$s>%2$s</div>', get_block_wrapper_attributes(), $output ); // phpcs:ignore WordPress.Security.EscapeOutput -- every part is escaped above.
