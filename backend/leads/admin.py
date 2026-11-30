from django.contrib import admin
from unfold.admin import ModelAdmin

from .models import QuoteRequest


@admin.register(QuoteRequest)
class QuoteRequestAdmin(ModelAdmin):
    list_display = ["created_at", "name", "company", "phone", "product", "category", "quantity", "status"]
    list_filter = ["status", "category", "created_at"]
    list_editable = ["status"]
    search_fields = ["name", "company", "phone", "email", "message"]
    readonly_fields = ["created_at", "language"]
    autocomplete_fields = ["product", "category"]
    date_hierarchy = "created_at"