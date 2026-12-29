/**
 * Shared helpers for the editor and the saved markup, so both always
 * produce the same wrapper classes and inline style.
 */

/**
 * Build the modifier classes for the block wrapper.
 *
 * @param {Object} attributes              Block attributes.
 * @param {string} attributes.layout       Layout, "stacked" or "split".
 * @param {string} attributes.contentAlign Text alignment, "left" or "center".
 * @param {string} attributes.mediaUrl     Image URL, if one is set.
 * @return {string} Space-separated class names.
 */
export function getWrapperClassName( { layout, contentAlign, mediaUrl } ) {
	return [
		`is-layout-${ layout || 'stacked' }`,
		`has-content-align-${ contentAlign || 'left' }`,
		'split' === layout && mediaUrl ? 'has-media' : '',
	]
		.filter( Boolean )
		.join( ' ' );
}

/**
 * Expose the accent colour as a CSS custom property so themes can override it.
 *
 * @param {string|undefined} accentColor Hex or CSS colour value.
 * @return {Object|undefined} Inline style object.
 */
export function getWrapperStyle( accentColor ) {
	return accentColor ? { '--kabdev-cta-accent': accentColor } : undefined;
}
