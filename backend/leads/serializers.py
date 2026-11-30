from rest_framework import serializers

from catalog.models import Category, Product

from .models import QuoteRequest


class QuoteRequestSerializer(serializers.ModelSerializer):
    category = serializers.SlugRelatedField(
        slug_field="slug",
        queryset=Category.objects.filter(is_active=True),
        required=False,
        allow_null=True,
        help_text="Category slug, e.g. chest-freezers",
    )
    product = serializers.SlugRelatedField(
        slug_field="slug",
        queryset=Product.objects.filter(is_active=True),
        required=False,
        allow_null=True,
        help_text="Product slug, e.g. lr-c400",
    )
    website = serializers.CharField(
        required=False,
        allow_blank=True,
        write_only=True,
        help_text="Spam trap: a hidden field that must stay empty.",
    )

    class Meta:
        model = QuoteRequest
        fields = [
            "id",
            "name",
            "company",
            "phone",
            "email",
            "category",
            "product",
            "quantity",
            "message",
            "website",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError("Spam detected.")
        return value

    def create(self, validated_data):
        validated_data.pop("website", None)
        return super().create(validated_data)