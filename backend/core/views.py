from drf_spectacular.utils import extend_schema
from rest_framework import generics

from .models import SiteSettings
from .openapi import LANGUAGE_HEADER
from .serializers import SiteSettingsSerializer


@extend_schema(summary="Get company contacts and figures", parameters=[LANGUAGE_HEADER])
class SiteSettingsView(generics.RetrieveAPIView):
    serializer_class = SiteSettingsSerializer

    def get_object(self):
        return SiteSettings.load()