from django_filters import rest_framework as filters

from .models import Product


class ProductFilter(filters.FilterSet):
    category = filters.CharFilter(field_name="category__slug", help_text="Category slug")
    featured = filters.BooleanFilter(field_name="is_featured", help_text="true = home page products only")
    temperature_class = filters.ChoiceFilter(choices=Product.TemperatureClass.choices)

    class Meta:
        model = Product
        fields = ["category", "featured", "temperature_class"]