# KabDev Blocks

Custom Gutenberg blocks for agency websites, built the way modern WordPress expects: `block.json` (API v3), React editor components, block supports and server-side rendering.

| Block | Type | What it is for |
| --- | --- | --- |
| **Lead CTA Card** `kabdev/lead-cta` | Static, with inner blocks | Conversion-focused call to action for consultations, lead magnets and course enrollment |
| **Content Showcase** `kabdev/content-showcase` | Dynamic (PHP render) | Always-current grid of posts, pages, LearnPress courses, WooCommerce products or any public post type |

<!--
Screenshots: add the PNGs listed in docs/screenshots/README.md, then remove this comment.

![Lead CTA Card in the editor](docs/screenshots/lead-cta-editor.png)
![Content Showcase on the front end](docs/screenshots/content-showcase-frontend.png)
-->

## Features

### Lead CTA Card

- Eyebrow label and trust line as editable `RichText`, with a free-form body built from core blocks (`InnerBlocks`: heading, paragraph, list, buttons, image, shortcode for form plugins).
- **Stacked** or **split** layout, switchable from the block toolbar or the sidebar. Split layout adds an image picked from the Media Library, with alt text and responsive `srcset` through the `wp-image-{id}` class.
- **Variations** that insert a complete starting point: *Free consultation*, *Lead magnet download*, *Course enrollment*.
- **Block styles**: Elevated, Outline, Minimal.
- An accent colour control in the Color panel, exposed as the `--kabdev-cta-accent` CSS custom property so themes can restyle it.
- Uses native block supports for background, text, link and gradient colours, padding, margin, block gap, font size, line height, border and shadow, plus wide and full alignment and an HTML anchor.

### Content Showcase

- Rendered on the server with `WP_Query` in `render.php`, so lists never go stale in post content.
- Live preview in the editor built from the REST API with `useEntityRecords` and `useSelect` from `@wordpress/core-data`, including featured images.
- Works with any public post type. Posts can be limited to categories with a token field.
- Ordering by date, title, last update, menu order or random; 1 to 12 items; 1 to 4 responsive columns.
- Toggles for featured image, date and excerpt, an excerpt word limit, an optional accessible "Read more" link and a message for empty results.
- Shows prices for **WooCommerce** products and **LearnPress** courses when those plugins are active, with no hard dependency.
- Excludes the current page, skips sticky posts and turns off `SQL_CALC_FOUND_ROWS` for a lighter query.

## Requirements

- WordPress 6.6 or later (6.7+ uses the faster blocks-manifest registration)
- PHP 7.4 or later

## Install

**From a release zip:** in wp-admin go to *Plugins → Add New → Upload Plugin*, choose `kabdev-blocks.zip` and activate it.

**From source:**

```bash
cd wp-content/plugins
git clone https://github.com/<your-username>/kabdev-blocks.git
cd kabdev-blocks
npm install
npm run build
```

Then activate **KabDev Blocks** in wp-admin.

## Development

```bash
npm install          # JS tooling (@wordpress/scripts)
composer install     # PHP tooling (WordPress Coding Standards)

npm start            # rebuild on change
npm run build        # production build into /build
npm run lint         # ESLint + Stylelint
npm test             # unit tests (Vitest)
composer run lint    # PHPCS with WordPress Coding Standards
npm run plugin-zip   # installable kabdev-blocks.zip
```

GitHub Actions runs the build, linters and tests on every push and pull request.

## Project structure

```
kabdev-blocks/
├── kabdev-blocks.php            # Plugin header and block registration
├── includes/
│   └── integrations.php         # WooCommerce and LearnPress price display
├── src/
│   ├── lead-cta/
│   │   ├── block.json           # Metadata, attributes, supports, styles
│   │   ├── index.js             # registerBlockType
│   │   ├── edit.js              # Editor UI: toolbar, sidebar, RichText, InnerBlocks
│   │   ├── save.js              # Saved markup
│   │   ├── variations.js        # Consultation, lead magnet, enrollment
│   │   ├── utils.js             # Shared class and style helpers
│   │   ├── style.scss           # Front end and editor
│   │   ├── editor.scss          # Editor only
│   │   └── test/
│   └── content-showcase/
│       ├── block.json
│       ├── index.js
│       ├── edit.js              # REST-powered live preview and controls
│       ├── render.php           # Server-side output with WP_Query
│       ├── utils.js
│       ├── style.scss
│       ├── editor.scss
│       └── test/
├── build/                       # Compiled assets (generated, not committed)
├── .github/workflows/ci.yml
├── .phpcs.xml.dist
├── vitest.config.mjs
├── composer.json
└── package.json
```

## Hooks

```php
// Change the Content Showcase query, for example to show only featured courses.
add_filter( 'kabdev_blocks_content_showcase_query_args', function ( $args, $attributes, $block ) {
	if ( 'lp_course' === $args['post_type'] ) {
		$args['meta_key']   = '_lp_featured';
		$args['meta_value'] = 'yes';
	}
	return $args;
}, 10, 3 );

// Add your own HTML under each item's title (a rating, a badge, a location).
add_filter( 'kabdev_blocks_content_showcase_item_meta', function ( $html, $post_id ) {
	return $html . '<span class="badge">' . esc_html( get_post_meta( $post_id, 'level', true ) ) . '</span>';
}, 20, 2 );
```

## Security and standards

- All attributes are validated on the server: post type must exist and be public, `orderby` is whitelisted, numbers are clamped, category IDs pass through `absint`.
- Output is escaped with `esc_html`, `esc_attr` and `wp_kses_post`; wrapper attributes come from `get_block_wrapper_attributes()`.
- Every string is translatable under the `kabdev-blocks` text domain, and editor scripts load their translations from `block.json`.
- PHP follows WordPress Coding Standards; JavaScript and SCSS follow the `@wordpress/scripts` ESLint and Stylelint configs.

## License

GPL-2.0-or-later. See [LICENSE](LICENSE).

## Author

**Kabalan ElSitt**, WordPress developer: [kabdev.dev](https://kabdev.dev/)
