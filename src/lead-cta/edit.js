/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import {
	BlockControls,
	InnerBlocks,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	PanelColorSettings,
	RichText,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import {
	Button,
	PanelBody,
	TextareaControl,
	ToggleControl,
	ToolbarButton,
	SelectControl,
	ToolbarGroup,
} from '@wordpress/components';

/**
 * Internal dependencies
 */
import { getWrapperClassName, getWrapperStyle } from './utils';

const ALLOWED_BLOCKS = [
	'core/heading',
	'core/paragraph',
	'core/list',
	'core/buttons',
	'core/image',
	'core/shortcode',
];

const DEFAULT_TEMPLATE = [
	[
		'core/heading',
		{
			level: 2,
			placeholder: __( 'Write a benefit-led headline…', 'kabdev-blocks' ),
		},
	],
	[
		'core/paragraph',
		{
			placeholder: __(
				'One or two lines on what the visitor gets.',
				'kabdev-blocks'
			),
		},
	],
	[
		'core/buttons',
		{},
		[
			[
				'core/button',
				{ text: __( 'Book a free call', 'kabdev-blocks' ) },
			],
		],
	],
];

/**
 * Editor component for the Lead CTA Card.
 *
 * @param {Object}                       props               Block props.
 * @param {Object}                       props.attributes    Block attributes.
 * @param {(attributes: Object) => void} props.setAttributes Attribute setter.
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const {
		eyebrow,
		trustText,
		showTrust,
		layout,
		contentAlign,
		mediaId,
		mediaUrl,
		mediaAlt,
		accentColor,
	} = attributes;

	const isSplit = 'split' === layout;

	const blockProps = useBlockProps( {
		className: getWrapperClassName( attributes ),
		style: getWrapperStyle( accentColor ),
	} );

	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'wp-block-kabdev-lead-cta__body' },
		{
			allowedBlocks: ALLOWED_BLOCKS,
			template: DEFAULT_TEMPLATE,
			templateLock: false,
			renderAppender: InnerBlocks.ButtonBlockAppender,
		}
	);

	const onSelectMedia = ( media ) => {
		setAttributes( {
			mediaId: media?.id,
			mediaUrl: media?.sizes?.large?.url || media?.url,
			mediaAlt: media?.alt || '',
		} );
	};

	const onRemoveMedia = () => {
		setAttributes( {
			mediaId: undefined,
			mediaUrl: undefined,
			mediaAlt: '',
		} );
	};

	return (
		<>
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						icon="align-center"
						label={ __( 'Stacked layout', 'kabdev-blocks' ) }
						isPressed={ ! isSplit }
						onClick={ () => setAttributes( { layout: 'stacked' } ) }
					/>
					<ToolbarButton
						icon="columns"
						label={ __(
							'Split layout with image',
							'kabdev-blocks'
						) }
						isPressed={ isSplit }
						onClick={ () => setAttributes( { layout: 'split' } ) }
					/>
				</ToolbarGroup>
			</BlockControls>

			<InspectorControls>
				<PanelBody title={ __( 'Layout', 'kabdev-blocks' ) }>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Layout', 'kabdev-blocks' ) }
						value={ layout }
						options={ [
							{
								label: __( 'Stacked', 'kabdev-blocks' ),
								value: 'stacked',
							},
							{
								label: __(
									'Split with image',
									'kabdev-blocks'
								),
								value: 'split',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { layout: value } )
						}
					/>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Content alignment', 'kabdev-blocks' ) }
						value={ contentAlign }
						options={ [
							{
								label: __( 'Left', 'kabdev-blocks' ),
								value: 'left',
							},
							{
								label: __( 'Center', 'kabdev-blocks' ),
								value: 'center',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { contentAlign: value } )
						}
					/>
				</PanelBody>

				{ isSplit && (
					<PanelBody title={ __( 'Image', 'kabdev-blocks' ) }>
						<MediaUploadCheck>
							<MediaUpload
								onSelect={ onSelectMedia }
								allowedTypes={ [ 'image' ] }
								value={ mediaId }
								render={ ( { open } ) => (
									<Button
										__next40pxDefaultSize
										variant="secondary"
										onClick={ open }
									>
										{ mediaUrl
											? __(
													'Replace image',
													'kabdev-blocks'
												)
											: __(
													'Choose image',
													'kabdev-blocks'
												) }
									</Button>
								) }
							/>
						</MediaUploadCheck>
						{ mediaUrl && (
							<>
								<TextareaControl
									__nextHasNoMarginBottom
									label={ __(
										'Alternative text',
										'kabdev-blocks'
									) }
									help={ __(
										'Describe the image for screen readers. Leave empty if it is decorative.',
										'kabdev-blocks'
									) }
									value={ mediaAlt }
									onChange={ ( value ) =>
										setAttributes( { mediaAlt: value } )
									}
								/>
								<Button
									variant="link"
									isDestructive
									onClick={ onRemoveMedia }
								>
									{ __( 'Remove image', 'kabdev-blocks' ) }
								</Button>
							</>
						) }
					</PanelBody>
				) }

				<PanelBody title={ __( 'Trust line', 'kabdev-blocks' ) }>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Show a reassurance line under the buttons',
							'kabdev-blocks'
						) }
						checked={ showTrust }
						onChange={ ( value ) =>
							setAttributes( { showTrust: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<InspectorControls group="color">
				<PanelColorSettings
					__experimentalIsRenderedInSidebar
					title={ __( 'Accent', 'kabdev-blocks' ) }
					colorSettings={ [
						{
							value: accentColor,
							onChange: ( value ) =>
								setAttributes( { accentColor: value } ),
							label: __( 'Eyebrow accent', 'kabdev-blocks' ),
						},
					] }
				/>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="wp-block-kabdev-lead-cta__content">
					<RichText
						tagName="p"
						className="wp-block-kabdev-lead-cta__eyebrow"
						value={ eyebrow }
						onChange={ ( value ) =>
							setAttributes( { eyebrow: value } )
						}
						placeholder={ __( 'Eyebrow label', 'kabdev-blocks' ) }
						allowedFormats={ [ 'core/bold', 'core/italic' ] }
					/>
					<div { ...innerBlocksProps } />
					{ showTrust && (
						<RichText
							tagName="p"
							className="wp-block-kabdev-lead-cta__trust"
							value={ trustText }
							onChange={ ( value ) =>
								setAttributes( { trustText: value } )
							}
							placeholder={ __(
								'e.g. No commitment. We reply within one business day.',
								'kabdev-blocks'
							) }
							allowedFormats={ [
								'core/bold',
								'core/italic',
								'core/link',
							] }
						/>
					) }
				</div>
				{ isSplit && (
					<figure className="wp-block-kabdev-lead-cta__media">
						{ mediaUrl ? (
							<img src={ mediaUrl } alt={ mediaAlt } />
						) : (
							<MediaUploadCheck>
								<MediaUpload
									onSelect={ onSelectMedia }
									allowedTypes={ [ 'image' ] }
									render={ ( { open } ) => (
										<Button
											className="wp-block-kabdev-lead-cta__media-placeholder"
											onClick={ open }
										>
											{ __(
												'Add an image',
												'kabdev-blocks'
											) }
										</Button>
									) }
								/>
							</MediaUploadCheck>
						) }
					</figure>
				) }
			</div>
		</>
	);
}
