from django.utils.translation import get_language
from drf_spectacular.utils import extend_schema
from rest_framework import generics
from rest_framework.permissions import AllowAny
from rest_framework.throttling import ScopedRateThrottle

from .models import QuoteRequest
from .notifications import notify_new_quote
from .serializers import QuoteRequestSerializer


@extend_schema(
    summary="Send a quote request",
    description="Public form endpoint. Limited to 10 requests per hour per visitor. "
    "Leave the `website` field empty: it is a spam trap.",
)
class QuoteRequestCreateView(generics.CreateAPIView):
    queryset = QuoteRequest.objects.all()
    serializer_class = QuoteRequestSerializer
    authentication_classes = []  # public: no login, no CSRF token needed
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "quotes"

    def perform_create(self, serializer):
        quote = serializer.save(language=get_language() or "")
        notify_new_quote(quote)