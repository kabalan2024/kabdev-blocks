/**
 * WordPress dependencies
 */
import { InnerBlocks, RichText, useBlockProps } from '@wordpress/block-editor';

/**
 * Internal dependencies
 */
import { getWrapperClassName, getWrapperStyle } from './utils';

/**
 * Saved (front-end) markup for the Lead CTA Card.
 *
 * @param {Object} props            Block props.
 * @param {Object} props.attributes Block attributes.
 * @return {Element} Element to render.
 */
export default function save( { attributes } ) {
	const {
		eyebrow,
		trustText,
		showTrust,
		layout,
		mediaId,
		mediaUrl,
		mediaAlt,
	} = attributes;

	const blockProps = useBlockProps.save( {
		className: getWrapperClassName( attributes ),
		style: getWrapperStyle( attributes.accentColor ),
	} );

	return (
		<div { ...blockProps }>
			<div className="wp-block-kabdev-lead-cta__content">
				{ ! RichText.isEmpty( eyebrow ) && (
					<RichText.Content
						tagName="p"
						className="wp-block-kabdev-lead-cta__eyebrow"
						value={ eyebrow }
					/>
				) }
				<div className="wp-block-kabdev-lead-cta__body">
					<InnerBlocks.Content />
				</div>
				{ showTrust && ! RichText.isEmpty( trustText ) && (
					<RichText.Content
						tagName="p"
						className="wp-block-kabdev-lead-cta__trust"
						value={ trustText }
					/>
				) }
			</div>
			{ 'split' === layout && mediaUrl && (
				<figure className="wp-block-kabdev-lead-cta__media">
					<img
						className={
							mediaId ? `wp-image-${ mediaId }` : undefined
						}
						src={ mediaUrl }
						alt={ mediaAlt }
					/>
				</figure>
			) }
		</div>
	);
}
