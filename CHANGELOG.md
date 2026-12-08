# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-08

### Added

- "Text before the year" setting, blank by default, shown before the © symbol (e.g. "Copyright").
- "Text after the year" setting, on by default. Left blank, it shows the site title from Settings > General, so it updates when the title changes. It can be replaced with custom text or turned off.
- Link settings: a link address (type an address or search for a page, such as Privacy Policy), link text (the address is shown if blank) and whether to open it in the same tab or a new tab. New-tab links get `rel="noopener noreferrer"`.
- The link is separated from the copyright text by a `·` in a `span.copyright-date-block__separator` element, so it can be restyled.
- `GitHub Plugin URI` and `Primary Branch` plugin headers, for updates from GitHub.

### Changed

- The block is now fully rendered on the server, on every page load, so the year, site title and link are always current. The editor no longer saves HTML for it.
- The block's wrapper is now a `<div>` instead of a `<p>`.
- The year now follows the site's timezone (`wp_date()`) instead of the server's.
- The plugin description and author now describe this plugin instead of the Create Block defaults.

### Upgrade notes

- Blocks saved by 0.1.0 are upgraded automatically, without a validation error, when the post or template containing them is opened in the editor and saved. Until then, they already display the new output on the site.

## [0.1.0] - 2026-12-03

### Added

- Initial Commit
