from drf_spectacular.utils import extend_schema_field
from rest_framework import serializers

from .models import Category, Product, ProductImage

TEMPERATURE_CODE = "temperature"


def property_to_dict(prop):
    """Turn one ProductProperty into the shape the frontend uses."""
    definition = prop.definition
    unit = definition.unit or ""
    return {
        "code": definition.code or "",
        "name": definition.name,
        "value": prop.value,
        "unit": unit,
        "display": f"{prop.value} {unit}".strip(),
        "is_key": prop.is_key,
    }


class PropertySerializer(serializers.Serializer):
    """Documents the shape of one property (used only for the API docs)."""

    code = serializers.CharField(help_text="Machine name, may be empty")
    name = serializers.CharField()
    value = serializers.CharField()
    unit = serializers.CharField()
    display = serializers.CharField(help_text="Value and unit together, e.g. '400 L'")
    is_key = serializers.BooleanField()


class PropertyGroupBlockSerializer(serializers.Serializer):
    name = serializers.CharField()
    properties = PropertySerializer(many=True)


class CategorySerializer(serializers.ModelSerializer):
    product_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Category
        fields = ["id", "slug", "name", "description", "image", "product_count"]


class CategoryShortSerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["slug", "name"]


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ["id", "image", "alt"]


class ProductListSerializer(serializers.ModelSerializer):
    category = CategoryShortSerializer(read_only=True)
    main_image = serializers.SerializerMethodField()
    temperature = serializers.SerializerMethodField()
    key_properties = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            "id",
            "slug",
            "model_code",
            "name",
            "short_description",
            "category",
            "temperature_class",
            "temperature",
            "is_featured",
            "main_image",
            "key_properties",
        ]

    @extend_schema_field(serializers.URLField(allow_null=True))
    def get_main_image(self, obj):
        images = list(obj.images.all())  # already loaded by prefetch_related
        if not images:
            return None
        url = images[0].image.url
        request = self.context.get("request")
        return request.build_absolute_uri(url) if request else url

    @extend_schema_field(serializers.CharField(allow_null=True))
    def get_temperature(self, obj):
        for prop in obj.properties.all():
            if prop.definition.code == TEMPERATURE_CODE:
                return property_to_dict(prop)["display"]
        return None

    @extend_schema_field(PropertySerializer(many=True))
    def get_key_properties(self, obj):
        keys = [p for p in obj.properties.all() if p.is_key and p.definition.code != TEMPERATURE_CODE]
        return [property_to_dict(p) for p in keys[:3]]


class ProductDetailSerializer(ProductListSerializer):
    images = ProductImageSerializer(many=True, read_only=True)
    property_groups = serializers.SerializerMethodField()

    class Meta(ProductListSerializer.Meta):
        fields = ProductListSerializer.Meta.fields + ["description", "images", "property_groups", "spec_sheet"]

    @extend_schema_field(PropertyGroupBlockSerializer(many=True))
    def get_property_groups(self, obj):
        """Group the product's properties under their headings. Only existing properties appear."""
        groups = []
        by_id = {}
        for prop in obj.properties.all():  # ordered by group, then property order
            group = prop.definition.group
            if group.pk not in by_id:
                by_id[group.pk] = {"name": group.name, "properties": []}
                groups.append(by_id[group.pk])
            by_id[group.pk]["properties"].append(property_to_dict(prop))
        return groups