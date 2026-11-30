from django.db.models import Count, Prefetch, Q
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import extend_schema, extend_schema_view
from rest_framework import filters, viewsets

from core.openapi import LANGUAGE_HEADER

from .filters import ProductFilter
from .models import Category, Product, ProductProperty
from .serializers import CategorySerializer, ProductDetailSerializer, ProductListSerializer


@extend_schema_view(
    list=extend_schema(summary="List categories", parameters=[LANGUAGE_HEADER]),
    retrieve=extend_schema(summary="Get one category", parameters=[LANGUAGE_HEADER]),
)
class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = CategorySerializer
    lookup_field = "slug"
    pagination_class = None  # few categories: return them all

    def get_queryset(self):
        return Category.objects.filter(is_active=True).annotate(
            product_count=Count("products", filter=Q(products__is_active=True))
        )


@extend_schema_view(
    list=extend_schema(summary="List products", parameters=[LANGUAGE_HEADER]),
    retrieve=extend_schema(summary="Get product details with all properties", parameters=[LANGUAGE_HEADER]),
)
class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    lookup_field = "slug"
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_class = ProductFilter
    search_fields = ["model_code", "name_en", "name_ru", "name_tk"]
    ordering_fields = ["order", "model_code", "created_at"]
    ordering = ["order", "id"]

    def get_queryset(self):
        properties = ProductProperty.objects.select_related("definition__group").order_by(
            "definition__group__order", "definition__group_id", "order", "id"
        )
        return (
            Product.objects.filter(is_active=True, category__is_active=True)
            .select_related("category")
            .prefetch_related("images", Prefetch("properties", queryset=properties))
        )

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ProductDetailSerializer
        return ProductListSerializer