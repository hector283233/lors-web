from django.db import models


class SiteSettings(models.Model):
    """Company contacts and figures shown on the website. There is only ever one row."""

    phone = models.CharField(max_length=50, blank=True)
    email = models.EmailField(blank=True)
    address = models.CharField(max_length=255, blank=True)
    working_hours = models.CharField(max_length=120, blank=True)
    years_in_production = models.CharField(max_length=20, blank=True)
    units_per_year = models.CharField(max_length=20, blank=True)
    models_in_range = models.CharField(max_length=20, blank=True)
    retail_clients = models.CharField(max_length=20, blank=True)
    instagram_url = models.URLField(blank=True)
    telegram_url = models.URLField(blank=True)
    catalogue_pdf = models.FileField(upload_to="documents/", blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "site settings"
        verbose_name_plural = "site settings"

    def __str__(self):
        return "Site settings"

    def save(self, *args, **kwargs):
        self.pk = 1  # always overwrite the same row
        super().save(*args, **kwargs)

    @classmethod
    def load(cls):
        obj, _created = cls.objects.get_or_create(pk=1)
        return obj