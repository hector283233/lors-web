from modeltranslation.translator import TranslationOptions, register

from .models import Category, Product, ProductImage, ProductProperty, PropertyDefinition, PropertyGroup


@register(Category)
class CategoryTranslationOptions(TranslationOptions):
    fields = ("name", "description")


@register(Product)
class ProductTranslationOptions(TranslationOptions):
    fields = ("name", "short_description", "description")


@register(ProductImage)
class ProductImageTranslationOptions(TranslationOptions):
    fields = ("alt",)


@register(PropertyGroup)
class PropertyGroupTranslationOptions(TranslationOptions):
    fields = ("name",)


@register(PropertyDefinition)
class PropertyDefinitionTranslationOptions(TranslationOptions):
    fields = ("name", "unit")


@register(ProductProperty)
class ProductPropertyTranslationOptions(TranslationOptions):
    fields = ("value",)