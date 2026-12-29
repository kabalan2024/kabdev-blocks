# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [1.0.0] - 2026-12-30

### Added

- **Lead CTA Card** block (`kabdev/lead-cta`): eyebrow label, trust line, stacked or split layout with an image, accent colour, three style variations (Elevated, Outline, Minimal) and three ready-made variations (Free consultation, Lead magnet download, Course enrollment).
- **Content Showcase** block (`kabdev/content-showcase`): server-rendered grid of posts, pages, LearnPress courses, WooCommerce products or any public post type, with live editor preview, category filter, ordering, column and display options.
- Price display for WooCommerce products and LearnPress courses through the `kabdev_blocks_content_showcase_item_meta` filter.
- `kabdev_blocks_content_showcase_query_args` filter for customising the showcase query.
- Block registration from a blocks manifest on WordPress 6.7+, with a fallback for 6.6.
- Unit tests (Vitest), ESLint, Stylelint and PHPCS (WordPress Coding Standards) with a GitHub Actions workflow.
