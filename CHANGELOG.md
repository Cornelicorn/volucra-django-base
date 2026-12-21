# Changelog

## [Unreleased](https://github.com/Cornelicorn/volucra-django-base/compare/v0.2.1...HEAD)

## [0.2.1](https://github.com/Cornelicorn/volucra-django-base/compare/v0.2.0...v0.2.1) - 2026-12-21

### Fixed

- Long options of the comboboxes wrap, instead of the menu growing beyond the screen on phones.

## [0.2.0](https://github.com/Cornelicorn/volucra-django-base/compare/v0.1.0...v0.2.0) - 2026-12-21

### Breaking changes

- Tabler 1.8 changes the look of the pages: darker base colors, e.g. green, red, orange and cyan, with light text on all
  of them except yellow, darker body text, light `pre` blocks in light mode and inline `code` in the color of the
  surrounding text.
- The forms of crispy forms get `data-bs-validate`, so invalid fields are marked as soon as the user leaves them instead
  of only after submitting. Add `novalidate` to the `attrs` of the form helper to keep the old behaviour.
- The tooltip of the theme switcher moved from the `title` of the toggle in `tabler_ui/includes/theme_switcher.html` to
  its parent, with `data-bs-toggle="tooltip"` and `data-bs-title`. Templates which include the switcher themselves, e.g.
  an overridden `tabler_ui/navbar.html`, have to add these attributes to its parent to keep the tooltip.

### Added

- `tabler_ui.renderers.FormRenderer` renders the selects of all forms as Tabler comboboxes, with a search field from 10
  options on. Set `FORM_RENDERER = tabler_ui_defaults.FORM_RENDERER` to use it, projects with their own renderer can add
  `tabler_ui.renderers.ComboboxRendererMixin`. Selects with `data-tabler-ui-native` stay native.
- The settings `TABLER_UI_THEME_BASE`, `TABLER_UI_THEME_PRIMARY`, `TABLER_UI_THEME_RADIUS` and `TABLER_UI_THEME_FONT`
  choose the gray scale, primary color, corner radii and font of the theme. `TABLER_UI_THEME_BASE` defaults to
  `"gray"`, which keeps the gray scale of Tabler up to 1.5.
- The open, edit and delete buttons of the tables and the theme switchers show their title as a Tabler tooltip.
- The filled Tabler Icons, e.g. `ti-heart-filled`.

### Changed

- Updated Tabler from 1.4.0 to 1.8.5 and Tabler Icons from 3.30.0 to 3.61.0.
- The icon webfont is split into parts, the browser only downloads the ones with icons shown on the page.

### Fixed

- `collectstatic` with `ManifestStaticFilesStorage` failed, as the icon stylesheet referenced fonts which weren't
  shipped.

## [0.1.0](https://github.com/Cornelicorn/volucra-django-base/releases/tag/v0.1.0) - 2026-11-28

### Added

- The apps `tabler_ui` and `volucra_base`.
