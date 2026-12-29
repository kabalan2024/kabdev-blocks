import { describe, expect, it, beforeAll, afterAll } from 'vitest';

/**
 * WordPress dependencies
 */
import {
	createBlock,
	getBlockTypes,
	parse,
	registerBlockType,
	serialize,
	unregisterBlockType,
	validateBlock,
} from '@wordpress/blocks';

/**
 * Internal dependencies
 */
import metadata from '../block.json';
import save from '../save';
import { getWrapperClassName, getWrapperStyle } from '../utils';

describe( 'Lead CTA Card', () => {
	beforeAll( () => {
		registerBlockType( metadata.name, {
			...metadata,
			edit: () => null,
			save,
		} );
	} );

	afterAll( () => {
		getBlockTypes().forEach( ( { name } ) => unregisterBlockType( name ) );
	} );

	it( 'saves markup that parses back as a valid block', () => {
		const block = createBlock( metadata.name, {
			eyebrow: 'Free 30-minute call',
			trustText: 'No commitment.',
			layout: 'split',
			mediaId: 42,
			mediaUrl: 'https://example.com/photo.jpg',
			mediaAlt: 'Team at work',
			accentColor: '#0081c3',
		} );

		const html = serialize( block );
		const [ parsed ] = parse( html );
		const [ isValid ] = validateBlock( parsed );

		expect( isValid ).toBe( true );
		expect( parsed.attributes.eyebrow ).toBe( 'Free 30-minute call' );
		expect( parsed.attributes.mediaUrl ).toBe(
			'https://example.com/photo.jpg'
		);
		expect( html ).toContain( 'wp-image-42' );
		expect( html ).toContain( '--kabdev-cta-accent:#0081c3' );
	} );

	it( 'leaves out empty optional parts', () => {
		const html = serialize(
			createBlock( metadata.name, { showTrust: false } )
		);

		expect( html ).not.toContain( '__eyebrow' );
		expect( html ).not.toContain( '__trust' );
		expect( html ).not.toContain( '__media' );
	} );
} );

describe( 'Lead CTA Card helpers', () => {
	it( 'builds wrapper classes from attributes', () => {
		expect(
			getWrapperClassName( {
				layout: 'split',
				contentAlign: 'center',
				mediaUrl: 'x.jpg',
			} )
		).toBe( 'is-layout-split has-content-align-center has-media' );

		expect( getWrapperClassName( {} ) ).toBe(
			'is-layout-stacked has-content-align-left'
		);
	} );

	it( 'only sets the accent property when a colour is chosen', () => {
		expect( getWrapperStyle() ).toBeUndefined();
		expect( getWrapperStyle( 'red' ) ).toEqual( {
			'--kabdev-cta-accent': 'red',
		} );
	} );
} );
