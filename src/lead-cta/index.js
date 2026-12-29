/**
 * Lead CTA Card block registration.
 */
import { registerBlockType } from '@wordpress/blocks';

import './style.scss';
import './editor.scss';

import Edit from './edit';
import save from './save';
import variations from './variations';
import metadata from './block.json';

registerBlockType( metadata.name, {
	edit: Edit,
	save,
	variations,
} );
