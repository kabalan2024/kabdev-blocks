=== KabDev Blocks ===
Contributors: kabalanelsitt
Tags: blocks, gutenberg, call to action, posts grid, learnpress
Requires at least: 6.6
Tested up to: 6.9
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Custom blocks for agency sites: a conversion-focused Lead CTA Card and a dynamic Content Showcase for posts, courses and products.

== Description ==

**Lead CTA Card** is a call-to-action card with an eyebrow label, a reassurance line and an optional image. It comes with ready-made variations for a free consultation, a lead-magnet download and a course enrollment, and uses the editor's own colour, spacing, typography, border and shadow controls.

**Content Showcase** shows the latest posts, pages, LearnPress courses, WooCommerce products or any public post type in a responsive grid. It is rendered on the server, so the list stays current without re-saving pages, and editors see a live preview while they configure it.

== Installation ==

1. Upload the plugin zip from Plugins > Add New > Upload Plugin, or copy the `kabdev-blocks` folder to `wp-content/plugins/`.
2. Activate KabDev Blocks.
3. In the block editor, search for "Lead CTA" or "Content Showcase".

== Frequently Asked Questions ==

= Does it need WooCommerce or LearnPress? =

No. If either is active, the Content Showcase shows product and course prices automatically.

= Can I change the showcase query? =

Yes, with the `kabdev_blocks_content_showcase_query_args` filter.

== Changelog ==

= 1.0.0 =
* First release.
