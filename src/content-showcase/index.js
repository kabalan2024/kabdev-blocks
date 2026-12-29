/**
 * Content Showcase block registration.
 *
 * This is a dynamic block: markup is produced by render.php on every
 * request, so save() returns null and nothing goes stale in post content.
 */
import { registerBlockType } from '@wordpress/blocks';

import './style.scss';
import './editor.scss';

import Edit from './edit';
import metadata from './block.json';

registerBlockType( metadata.name, {
	edit: Edit,
	save: () => null,
} );
