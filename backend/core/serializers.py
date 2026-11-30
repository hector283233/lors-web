from rest_framework import serializers

from .models import SiteSettings


class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        # List fields by name: modeltranslation adds address_tk, address_ru... which we don't want here
        fields = [
            "phone",
            "email",
            "address",
            "working_hours",
            "years_in_production",
            "units_per_year",
            "models_in_range",
            "retail_clients",
            "instagram_url",
            "telegram_url",
            "catalogue_pdf",
        ]