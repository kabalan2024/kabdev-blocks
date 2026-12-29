/**
 * WordPress dependencies
 */
import { __, _n, sprintf } from '@wordpress/i18n';
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import {
	Disabled,
	FormTokenField,
	Notice,
	PanelBody,
	Placeholder,
	RangeControl,
	SelectControl,
	Spinner,
	TextControl,
	ToggleControl,
} from '@wordpress/components';
import { store as coreStore, useEntityRecords } from '@wordpress/core-data';
import { useSelect } from '@wordpress/data';
import { dateI18n, getSettings as getDateSettings } from '@wordpress/date';
import { decodeEntities } from '@wordpress/html-entities';
import { useMemo } from '@wordpress/element';

/**
 * Internal dependencies
 */
import { getPreviewOrderBy, trimWords } from './utils';

const MAX_ITEMS = 12;

const ORDER_OPTIONS = [
	{ label: __( 'Newest first', 'kabdev-blocks' ), value: 'date/desc' },
	{ label: __( 'Oldest first', 'kabdev-blocks' ), value: 'date/asc' },
	{ label: __( 'Title A to Z', 'kabdev-blocks' ), value: 'title/asc' },
	{ label: __( 'Title Z to A', 'kabdev-blocks' ), value: 'title/desc' },
	{
		label: __( 'Recently updated', 'kabdev-blocks' ),
		value: 'modified/desc',
	},
	{
		label: __( 'Manual order (menu order)', 'kabdev-blocks' ),
		value: 'menu_order/asc',
	},
	{ label: __( 'Random', 'kabdev-blocks' ), value: 'rand/desc' },
];

/**
 * Editor component for the Content Showcase.
 *
 * The preview is built from the REST API through core-data, so editors see
 * real content while they configure the block. The front end is rendered
 * by render.php with WP_Query.
 *
 * @param {Object}                       props               Block props.
 * @param {Object}                       props.attributes    Block attributes.
 * @param {(attributes: Object) => void} props.setAttributes Attribute setter.
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const {
		postType,
		numberOfItems,
		orderBy,
		order,
		categories,
		columns,
		showImage,
		showDate,
		showExcerpt,
		excerptLength,
		linkText,
		emptyMessage,
	} = attributes;

	const supportsCategories = 'post' === postType;

	const { postTypeOptions, categoryList } = useSelect(
		( select ) => {
			const { getPostTypes, getEntityRecords } = select( coreStore );
			const types = getPostTypes( { per_page: -1 } ) || [];

			return {
				postTypeOptions: types
					.filter(
						( type ) =>
							type.viewable &&
							type.rest_base &&
							'attachment' !== type.slug
					)
					.map( ( type ) => ( {
						label: type.labels?.name || type.name,
						value: type.slug,
					} ) ),
				categoryList: supportsCategories
					? getEntityRecords( 'taxonomy', 'category', {
							per_page: -1,
							hide_empty: true,
							context: 'view',
						} ) || []
					: [],
			};
		},
		[ supportsCategories ]
	);

	const query = useMemo( () => {
		const args = {
			per_page: numberOfItems,
			orderby: getPreviewOrderBy( orderBy ),
			order,
			status: 'publish',
			_fields: [
				'id',
				'title',
				'link',
				'date',
				'excerpt',
				'featured_media',
			],
		};
		if ( supportsCategories && categories.length ) {
			args.categories = categories;
		}
		return args;
	}, [ numberOfItems, orderBy, order, categories, supportsCategories ] );

	const { records: posts, isResolving } = useEntityRecords(
		'postType',
		postType,
		query
	);

	const mediaIds = useMemo(
		() =>
			( posts || [] )
				.map( ( post ) => post.featured_media )
				.filter( Boolean ),
		[ posts ]
	);

	const mediaById = useSelect(
		( select ) => {
			if ( ! showImage || ! mediaIds.length ) {
				return {};
			}
			const media =
				select( coreStore ).getEntityRecords(
					'postType',
					'attachment',
					{
						include: mediaIds,
						per_page: mediaIds.length,
						context: 'view',
					}
				) || [];
			return Object.fromEntries(
				media.map( ( item ) => [ item.id, item ] )
			);
		},
		[ showImage, mediaIds ]
	);

	const categorySuggestions = categoryList.map( ( term ) =>
		decodeEntities( term.name )
	);
	const selectedCategoryNames = categoryList
		.filter( ( term ) => categories.includes( term.id ) )
		.map( ( term ) => decodeEntities( term.name ) );

	const onCategoriesChange = ( names ) => {
		const ids = names
			.map(
				( name ) =>
					categoryList.find(
						( term ) => decodeEntities( term.name ) === name
					)?.id
			)
			.filter( Boolean );
		setAttributes( { categories: ids } );
	};

	const blockProps = useBlockProps( {
		className: `columns-${ columns }`,
		style: { '--kabdev-showcase-columns': columns },
	} );

	const dateFormat = getDateSettings().formats.date;
	const usesServerOnlyOrder = getPreviewOrderBy( orderBy ) !== orderBy;

	const inspector = (
		<InspectorControls>
			<PanelBody title={ __( 'Content', 'kabdev-blocks' ) }>
				<SelectControl
					__next40pxDefaultSize
					__nextHasNoMarginBottom
					label={ __( 'Content type', 'kabdev-blocks' ) }
					help={ __(
						'Works with posts, pages, LearnPress courses, WooCommerce products and any public custom post type.',
						'kabdev-blocks'
					) }
					value={ postType }
					options={
						postTypeOptions.length
							? postTypeOptions
							: [ { label: postType, value: postType } ]
					}
					onChange={ ( value ) =>
						setAttributes( { postType: value, categories: [] } )
					}
				/>
				<RangeControl
					__next40pxDefaultSize
					__nextHasNoMarginBottom
					label={ __( 'Number of items', 'kabdev-blocks' ) }
					value={ numberOfItems }
					min={ 1 }
					max={ MAX_ITEMS }
					onChange={ ( value ) =>
						setAttributes( { numberOfItems: value } )
					}
				/>
				<SelectControl
					__next40pxDefaultSize
					__nextHasNoMarginBottom
					label={ __( 'Order', 'kabdev-blocks' ) }
					value={ `${ orderBy }/${ order }` }
					options={ ORDER_OPTIONS }
					onChange={ ( value ) => {
						const [ newOrderBy, newOrder ] = value.split( '/' );
						setAttributes( {
							orderBy: newOrderBy,
							order: newOrder,
						} );
					} }
				/>
				{ supportsCategories && (
					<FormTokenField
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Limit to categories', 'kabdev-blocks' ) }
						value={ selectedCategoryNames }
						suggestions={ categorySuggestions }
						onChange={ onCategoriesChange }
						__experimentalExpandOnFocus
					/>
				) }
			</PanelBody>

			<PanelBody title={ __( 'Display', 'kabdev-blocks' ) }>
				<RangeControl
					__next40pxDefaultSize
					__nextHasNoMarginBottom
					label={ __( 'Columns', 'kabdev-blocks' ) }
					value={ columns }
					min={ 1 }
					max={ 4 }
					onChange={ ( value ) =>
						setAttributes( { columns: value } )
					}
				/>
				<ToggleControl
					__nextHasNoMarginBottom
					label={ __( 'Show featured image', 'kabdev-blocks' ) }
					checked={ showImage }
					onChange={ ( value ) =>
						setAttributes( { showImage: value } )
					}
				/>
				<ToggleControl
					__nextHasNoMarginBottom
					label={ __( 'Show date', 'kabdev-blocks' ) }
					checked={ showDate }
					onChange={ ( value ) =>
						setAttributes( { showDate: value } )
					}
				/>
				<ToggleControl
					__nextHasNoMarginBottom
					label={ __( 'Show excerpt', 'kabdev-blocks' ) }
					checked={ showExcerpt }
					onChange={ ( value ) =>
						setAttributes( { showExcerpt: value } )
					}
				/>
				{ showExcerpt && (
					<RangeControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __(
							'Excerpt length (words)',
							'kabdev-blocks'
						) }
						value={ excerptLength }
						min={ 5 }
						max={ 55 }
						onChange={ ( value ) =>
							setAttributes( { excerptLength: value } )
						}
					/>
				) }
				<TextControl
					__next40pxDefaultSize
					__nextHasNoMarginBottom
					label={ __( 'Link text', 'kabdev-blocks' ) }
					help={ __(
						'Adds a link under each item, for example “Read more” or “View course”. Leave empty to hide it.',
						'kabdev-blocks'
					) }
					value={ linkText }
					onChange={ ( value ) =>
						setAttributes( { linkText: value } )
					}
				/>
				<TextControl
					__next40pxDefaultSize
					__nextHasNoMarginBottom
					label={ __( 'Message when empty', 'kabdev-blocks' ) }
					help={ __(
						'Shown to visitors when nothing matches. Leave empty to output nothing.',
						'kabdev-blocks'
					) }
					value={ emptyMessage }
					onChange={ ( value ) =>
						setAttributes( { emptyMessage: value } )
					}
				/>
			</PanelBody>
		</InspectorControls>
	);

	if ( isResolving && ! posts ) {
		return (
			<div { ...blockProps }>
				{ inspector }
				<Placeholder
					icon="grid-view"
					label={ __( 'Content Showcase', 'kabdev-blocks' ) }
				>
					<Spinner />
				</Placeholder>
			</div>
		);
	}

	if ( ! posts?.length ) {
		return (
			<div { ...blockProps }>
				{ inspector }
				<Placeholder
					icon="grid-view"
					label={ __( 'Content Showcase', 'kabdev-blocks' ) }
					instructions={ __(
						'Nothing published matches these settings yet.',
						'kabdev-blocks'
					) }
				/>
			</div>
		);
	}

	return (
		<div { ...blockProps }>
			{ inspector }
			{ usesServerOnlyOrder && (
				<Notice status="info" isDismissible={ false }>
					{ __(
						'This order is applied on the live site. The preview shows the newest items.',
						'kabdev-blocks'
					) }
				</Notice>
			) }
			<Disabled>
				<ul
					className="wp-block-kabdev-content-showcase__list"
					aria-label={ sprintf(
						/* translators: %d: number of items shown. */
						_n(
							'%d item',
							'%d items',
							posts.length,
							'kabdev-blocks'
						),
						posts.length
					) }
				>
					{ posts.map( ( post ) => {
						const media = mediaById[ post.featured_media ];
						const imageUrl =
							media?.media_details?.sizes?.medium_large
								?.source_url || media?.source_url;
						const title =
							decodeEntities( post.title?.rendered || '' ) ||
							__( '(no title)', 'kabdev-blocks' );

						return (
							<li
								key={ post.id }
								className="wp-block-kabdev-content-showcase__item"
							>
								{ showImage && imageUrl && (
									<div className="wp-block-kabdev-content-showcase__image">
										<img
											src={ imageUrl }
											alt={ media?.alt_text || '' }
										/>
									</div>
								) }
								<div className="wp-block-kabdev-content-showcase__body">
									<h3 className="wp-block-kabdev-content-showcase__title">
										<a href={ post.link }>{ title }</a>
									</h3>
									{ showDate && post.date && (
										<time
											className="wp-block-kabdev-content-showcase__date"
											dateTime={ post.date }
										>
											{ dateI18n(
												dateFormat,
												post.date
											) }
										</time>
									) }
									{ showExcerpt && post.excerpt?.rendered && (
										<p className="wp-block-kabdev-content-showcase__excerpt">
											{ trimWords(
												post.excerpt.rendered,
												excerptLength
											) }
										</p>
									) }
									{ linkText && (
										<span className="wp-block-kabdev-content-showcase__link">
											{ linkText }
										</span>
									) }
								</div>
							</li>
						);
					} ) }
				</ul>
			</Disabled>
		</div>
	);
}
