/**
 * Helpers for the Content Showcase editor preview.
 */

/**
 * The REST API only accepts some orderby values for every post type.
 * Anything else (random, menu order) is applied by WP_Query on the front end,
 * so the editor preview falls back to date.
 *
 * @param {string} orderBy Requested orderby value.
 * @return {string} An orderby value the REST API accepts for all post types.
 */
export function getPreviewOrderBy( orderBy ) {
	return [ 'date', 'title', 'modified' ].includes( orderBy )
		? orderBy
		: 'date';
}

/**
 * Turn rendered excerpt HTML into plain text and trim it to a word count,
 * mirroring wp_trim_words() on the server.
 *
 * @param {string} html  Rendered excerpt HTML from the REST API.
 * @param {number} words Maximum number of words.
 * @return {string} Plain-text excerpt.
 */
export function trimWords( html, words ) {
	const doc = new window.DOMParser().parseFromString( html, 'text/html' );
	const text = ( doc.body.textContent || '' ).trim();
	const parts = text.split( /\s+/ ).filter( Boolean );

	if ( parts.length <= words ) {
		return text;
	}
	return `${ parts.slice( 0, words ).join( ' ' ) }…`;
}
