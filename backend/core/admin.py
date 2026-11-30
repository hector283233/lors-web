from django.contrib import admin
from modeltranslation.admin import TranslationAdmin
from unfold.admin import ModelAdmin

from .models import SiteSettings


@admin.register(SiteSettings)
class SiteSettingsAdmin(ModelAdmin, TranslationAdmin):
    fieldsets = (
        ("Contacts", {"fields": ("phone", "email", "address", "working_hours")}),
        ("Company figures", {"fields": ("years_in_production", "units_per_year", "models_in_range", "retail_clients")}),
        ("Links and files", {"fields": ("instagram_url", "telegram_url", "catalogue_pdf")}),
    )

    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()  # only one row

    def has_delete_permission(self, request, obj=None):
        return False