import { describe, expect, it } from 'vitest';

/**
 * Internal dependencies
 */
import { getPreviewOrderBy, trimWords } from '../utils';

describe( 'Content Showcase helpers', () => {
	it( 'keeps REST-safe orderby values and falls back to date', () => {
		expect( getPreviewOrderBy( 'title' ) ).toBe( 'title' );
		expect( getPreviewOrderBy( 'modified' ) ).toBe( 'modified' );
		expect( getPreviewOrderBy( 'rand' ) ).toBe( 'date' );
		expect( getPreviewOrderBy( 'menu_order' ) ).toBe( 'date' );
	} );

	it( 'strips HTML and trims to a word count', () => {
		const html = '<p>One <strong>two</strong> three four five</p>';

		expect( trimWords( html, 3 ) ).toBe( 'One two three…' );
		expect( trimWords( html, 10 ) ).toBe( 'One two three four five' );
	} );
} );
