/*
 * Sets up the forms and tooltips of the page for the plugins of Tabler. Include it right before tabler.min.js, which
 * starts the comboboxes as it loads.
 *
 * - Selects become Tabler comboboxes, with a search field from 10 options on, multiple selects show the chosen options
 *   as tags. Single
 *   selects with an empty option, e.g. "---------" of optional fields, stay native selects, as the combobox can't
 *   select the empty option again. So do selects with the attribute data-tabler-ui-native.
 * - Forms get data-bs-validate, so Tabler marks invalid fields as soon as the user leaves them instead of only after
 *   submitting. Forms with novalidate are left out.
 * - Elements with data-tabler-ui-tooltip get a Tabler tooltip with their data-bs-title, which hides while a dropdown
 *   inside them is open. Bootstrap allows only one plugin per element, so put it on the parent of a dropdown toggle,
 *   e.g. <div class="nav-item dropdown">, while other elements can use data-bs-toggle="tooltip".
 *
 * The script tag provides the translated texts of the comboboxes:
 *   data-search-placeholder  placeholder of the search field
 *   data-no-results-text     text shown if no option matches the search
 */
(function() {
    const texts = document.currentScript.dataset;
    const minOptionsForSearch = 10;

    function hasEmptyOption(select) {
        return Array.from(select.options).some((option) => option.value === "");
    }

    document.querySelectorAll("select:not([data-tabler-ui-native]):not([data-bs-toggle])").forEach((select) => {
        if (!select.multiple && hasEmptyOption(select)) {
            return;
        }
        select.dataset.bsToggle = "combobox";
        select.dataset.bsSearch ??= String(select.options.length >= minOptionsForSearch);
        select.dataset.bsSearchPlaceholder ??= texts.searchPlaceholder;
        select.dataset.bsNoResultsText ??= texts.noResultsText;
    });

    document.querySelectorAll("form:not([novalidate])").forEach((form) => {
        form.dataset.bsValidate ??= "";
    });

    // tabler.min.js is only loaded after this script
    document.addEventListener("DOMContentLoaded", () => {
        document.querySelectorAll("[data-tabler-ui-tooltip]").forEach((element) => {
            const tooltip = tabler.Tooltip.getOrCreateInstance(element, {
                placement: "auto",
                delay: { show: 50, hide: 50 },
            });
            element.addEventListener("show.bs.dropdown", () => {
                tooltip.hide();
                tooltip.disable();
            });
            element.addEventListener("hidden.bs.dropdown", () => tooltip.enable());
        });
    });

    // Tabler 1.8.1 only closes a combobox on Escape if the focus is in its menu, not on its toggle, which keeps it
    // after a click if there is no search field. Captured, so a modal around it doesn't close instead.
    document.addEventListener("keydown", (event) => {
        const toggle = event.target.closest?.(".combobox-toggle.show");
        if (event.key === "Escape" && toggle) {
            event.stopPropagation();
            tabler.Combobox.getInstance(toggle.previousElementSibling)?.hide();
        }
    }, true);
})();
