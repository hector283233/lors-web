from django.contrib import admin
from django.db.models import Count
from modeltranslation.admin import TranslationAdmin, TranslationTabularInline
from unfold.admin import ModelAdmin, TabularInline

from .models import Category, Product, ProductImage, ProductProperty, PropertyDefinition, PropertyGroup


@admin.register(Category)
class CategoryAdmin(ModelAdmin, TranslationAdmin):
    list_display = ["name", "slug", "product_count", "is_active"]
    list_filter = ["is_active"]
    search_fields = ["name_en", "name_ru", "name_tk", "slug"]
    prepopulated_fields = {"slug": ("name",)}
    ordering_field = "order"  # drag and drop to reorder
    hide_ordering_field = True

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(num_products=Count("products"))

    @admin.display(description="Products", ordering="num_products")
    def product_count(self, obj):
        return obj.num_products


@admin.register(PropertyGroup)
class PropertyGroupAdmin(ModelAdmin, TranslationAdmin):
    list_display = ["name"]
    search_fields = ["name_en", "name_ru", "name_tk"]
    ordering_field = "order"
    hide_ordering_field = True


@admin.register(PropertyDefinition)
class PropertyDefinitionAdmin(ModelAdmin, TranslationAdmin):
    list_display = ["name", "group", "unit", "code", "order"]
    list_filter = ["group"]
    list_editable = ["order"]
    search_fields = ["name_en", "name_ru", "name_tk", "code"]
    autocomplete_fields = ["group"]


class ProductImageInline(TabularInline, TranslationTabularInline):
    model = ProductImage
    extra = 0
    fields = ["image", "alt"]
    ordering_field = "order"
    hide_ordering_field = True


class ProductPropertyInline(TabularInline, TranslationTabularInline):
    model = ProductProperty
    extra = 0
    fields = ["definition", "value", "is_key"]
    autocomplete_fields = ["definition"]
    ordering_field = "order"
    hide_ordering_field = True


@admin.register(Product)
class ProductAdmin(ModelAdmin, TranslationAdmin):
    list_display = ["model_code", "name", "category", "temperature_class", "is_featured", "is_active", "updated_at"]
    list_display_links = ["model_code", "name"]
    list_filter = ["category", "temperature_class", "is_featured", "is_active"]
    list_editable = ["is_featured", "is_active"]
    search_fields = ["model_code", "name_en", "name_ru", "name_tk"]
    prepopulated_fields = {"slug": ("model_code",)}
    autocomplete_fields = ["category"]
    inlines = [ProductImageInline, ProductPropertyInline]
    fieldsets = (
        (None, {"fields": ("category", "model_code", "slug", "name", "short_description", "description")}),
        ("Display", {"fields": ("temperature_class", "is_featured", "is_active", "order", "spec_sheet")}),
    )