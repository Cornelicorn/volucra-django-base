"""
Form renderers which render the selects of all forms as Tabler comboboxes. Use one as FORM_RENDERER, see
tabler_ui.defaults.FORM_RENDERER.
"""

from typing import Any

from django.forms.renderers import DjangoTemplates
from django.utils.translation import gettext

# Select, SelectMultiple and NullBooleanSelect, also of django-filter
SELECT_TEMPLATE = "django/forms/widgets/select.html"

# Selects with fewer options get no search field
MIN_OPTIONS_FOR_SEARCH = 10


def combobox_attrs(widget: dict[str, Any]) -> dict[str, Any]:
    """
    Returns the attributes of a select with those of a Tabler combobox, which has a search field from
    MIN_OPTIONS_FOR_SEARCH options on and shows the chosen options of a multiple select as tags.

    Single selects with an empty option, e.g. "---------" of optional fields, stay native selects, as the combobox can't
    select the empty option again. So do selects with the attribute data-tabler-ui-native or another data-bs-toggle.
    Attributes given to the widget take precedence, e.g. data-bs-search.
    """
    attrs = widget["attrs"]
    options = [option for _group, group_options, _index in widget["optgroups"] for option in group_options]
    if "data-tabler-ui-native" in attrs or "data-bs-toggle" in attrs:
        return attrs
    if not attrs.get("multiple") and any(option["value"] in ("", None) for option in options):
        return attrs
    return {
        "data-bs-toggle": "combobox",
        "data-bs-search": "true" if len(options) >= MIN_OPTIONS_FOR_SEARCH else "false",
        "data-bs-search-placeholder": gettext("Search…"),
        "data-bs-no-results-text": gettext("No results found"),
        **attrs,
    }


class ComboboxRendererMixin:
    """Adds the attributes of a Tabler combobox to the selects, see combobox_attrs, e.g. for a custom renderer"""

    def render(self, template_name: str, context: dict[str, Any], request: Any = None) -> str:
        if template_name == SELECT_TEMPLATE:
            context["widget"]["attrs"] = combobox_attrs(context["widget"])
        return super().render(template_name, context, request)  # type: ignore[misc]


class FormRenderer(ComboboxRendererMixin, DjangoTemplates):
    """The default renderer of Django, with the selects as Tabler comboboxes"""
