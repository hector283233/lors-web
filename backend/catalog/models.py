from django.db import models
from django.utils.text import slugify


class Category(models.Model):
    name = models.CharField(max_length=120)
    slug = models.SlugField(max_length=140, unique=True)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to="categories/", blank=True)
    order = models.PositiveIntegerField(default=0, db_index=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name_plural = "categories"

    def __str__(self):
        return self.name


class Product(models.Model):
    class TemperatureClass(models.TextChoices):
        COOLER = "cooler", "Cooler"
        FREEZER = "freezer", "Freezer"

    category = models.ForeignKey(Category, on_delete=models.PROTECT, related_name="products")
    model_code = models.CharField(max_length=40, unique=True, help_text="For example LR-C400")
    slug = models.SlugField(max_length=80, unique=True)
    name = models.CharField(max_length=200)
    short_description = models.CharField(max_length=300, blank=True)
    description = models.TextField(blank=True)
    temperature_class = models.CharField(
        max_length=10, choices=TemperatureClass.choices, default=TemperatureClass.COOLER
    )
    is_featured = models.BooleanField(default=False, help_text="Show on the home page")
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0, db_index=True)
    spec_sheet = models.FileField(upload_to="spec_sheets/", blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"{self.model_code} — {self.name}"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.model_code)
        super().save(*args, **kwargs)


class ProductImage(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="images")
    image = models.ImageField(upload_to="products/")
    alt = models.CharField(max_length=200, blank=True)
    order = models.PositiveIntegerField(default=0, db_index=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return f"Image of {self.product.model_code}"


class PropertyGroup(models.Model):
    """A heading in the product pop-up, for example Cooling or Dimensions & weight."""

    name = models.CharField(max_length=100)
    order = models.PositiveIntegerField(default=0, db_index=True)

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.name


class PropertyDefinition(models.Model):
    """A reusable property name, for example Temperature range. Values live on ProductProperty."""

    group = models.ForeignKey(PropertyGroup, on_delete=models.PROTECT, related_name="definitions")
    name = models.CharField(max_length=120)
    unit = models.CharField(max_length=30, blank=True, help_text="Shown after the value, e.g. L, mm, °C")
    code = models.SlugField(
        max_length=50,
        unique=True,
        null=True,
        blank=True,
        help_text="Optional machine name. Use 'temperature' for the temperature badge.",
    )
    order = models.PositiveIntegerField(default=0, db_index=True)

    class Meta:
        ordering = ["group__order", "order", "id"]

    def __str__(self):
        return f"{self.name}, {self.unit}" if self.unit else self.name


class ProductProperty(models.Model):
    """One property value of one product. A product only has the rows you add."""

    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name="properties")
    definition = models.ForeignKey(PropertyDefinition, on_delete=models.PROTECT, related_name="values")
    value = models.CharField(max_length=200)
    is_key = models.BooleanField(default=False, help_text="Show on the product card")
    order = models.PositiveIntegerField(default=0, db_index=True)

    class Meta:
        ordering = ["order", "id"]
        verbose_name_plural = "product properties"
        constraints = [
            models.UniqueConstraint(fields=["product", "definition"], name="unique_property_per_product"),
        ]

    def __str__(self):
        return f"{self.definition.name}: {self.value}"