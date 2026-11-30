"""Django settings for the LORS backend."""

from pathlib import Path

import environ
from django.utils.translation import gettext_lazy as _
from django.urls import reverse_lazy

BASE_DIR = Path(__file__).resolve().parent.parent

env = environ.Env(DEBUG=(bool, False))
environ.Env.read_env(BASE_DIR / ".env")

SECRET_KEY = env("SECRET_KEY")
DEBUG = env("DEBUG")
ALLOWED_HOSTS = env.list("ALLOWED_HOSTS", default=["127.0.0.1", "localhost"])

INSTALLED_APPS = [
    "unfold",  # admin theme: must come before django.contrib.admin
    "modeltranslation",  # must come before django.contrib.admin
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    # Third-party
    "rest_framework",
    "django_filters",
    "corsheaders",
    "drf_spectacular",
    # LORS apps
    "core",
    "catalog",
    "leads",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.locale.LocaleMiddleware",  # reads Accept-Language
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "config.wsgi.application"

# Database: SQLite for development, PostgreSQL when DATABASE_URL is set
if env("DATABASE_URL", default=""):
    DATABASES = {"default": env.db("DATABASE_URL")}
else:
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.sqlite3",
            "NAME": BASE_DIR / "db.sqlite3",
        }
    }

AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

# Languages
LANGUAGE_CODE = "en"
LANGUAGES = [
    ("tk", _("Turkmen")),
    ("ru", _("Russian")),
    ("en", _("English")),
]
TIME_ZONE = "Asia/Ashgabat"
USE_I18N = True
USE_TZ = True

MODELTRANSLATION_DEFAULT_LANGUAGE = "en"
MODELTRANSLATION_FALLBACK_LANGUAGES = ("en",)
MODELTRANSLATION_PREPOPULATE_LANGUAGE = "en"  # slugs are built from the English name

# Static and uploaded files
STATIC_URL = "static/"
STATIC_ROOT = BASE_DIR / "staticfiles"
MEDIA_URL = "media/"
MEDIA_ROOT = BASE_DIR / "media"

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# CORS: which websites may call the API from the browser
CORS_ALLOWED_ORIGINS = env.list("CORS_ALLOWED_ORIGINS", default=["http://localhost:5173"])

# Django REST Framework
REST_FRAMEWORK = {
    "DEFAULT_SCHEMA_CLASS": "drf_spectacular.openapi.AutoSchema",
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 24,
    "DEFAULT_THROTTLE_RATES": {"quotes": "10/hour"},
}

# API docs
SPECTACULAR_SETTINGS = {
    "TITLE": "LORS API",
    "DESCRIPTION": (
        "Public API of the LORS website: product catalogue, site settings and quote requests. "
        "Send the Accept-Language header (tk, ru or en) to get content in that language."
    ),
    "VERSION": "1.0.0",
    "SERVE_INCLUDE_SCHEMA": False,
}

# Email (printed in the terminal during development)
EMAIL_BACKEND = env("EMAIL_BACKEND", default="django.core.mail.backends.console.EmailBackend")
DEFAULT_FROM_EMAIL = env("DEFAULT_FROM_EMAIL", default="LORS website <noreply@localhost>")
QUOTE_NOTIFY_EMAIL = env("QUOTE_NOTIFY_EMAIL", default="")

# Admin theme (colours = LORS blue)
UNFOLD = {
    "SITE_TITLE": "LORS admin",
    "SITE_HEADER": "LORS",
    "SITE_SUBHEADER": "Commercial refrigeration",
    "SITE_SYMBOL": "ac_unit",  # snowflake icon
    "SHOW_HISTORY": True,
    "COLORS": {
        "primary": {
            "50": "oklch(97.1% 0.012 231.7)",
            "100": "oklch(93.6% 0.028 229.2)",
            "200": "oklch(87.5% 0.053 230.9)",
            "300": "oklch(79.4% 0.089 232.9)",
            "400": "oklch(70.0% 0.124 234.7)",
            "500": "oklch(61.5% 0.144 241.1)",
            "600": "oklch(52.1% 0.122 241.0)",
            "700": "oklch(44.7% 0.104 240.9)",
            "800": "oklch(39.4% 0.085 240.3)",
            "900": "oklch(35.2% 0.071 240.3)",
            "950": "oklch(26.5% 0.050 240.4)",
        },
    },
        "SIDEBAR": {
        "show_search": True,
        "show_all_applications": False,
        "navigation": [
            {
                "title": _("Catalogue"),
                "items": [
                    {"title": _("Dashboard"), "icon": "dashboard", "link": reverse_lazy("admin:index")},
                    {"title": _("Products"), "icon": "kitchen", "link": reverse_lazy("admin:catalog_product_changelist")},
                    {"title": _("Categories"), "icon": "category", "link": reverse_lazy("admin:catalog_category_changelist")},
                    {"title": _("Property groups"), "icon": "folder", "link": reverse_lazy("admin:catalog_propertygroup_changelist")},
                    {"title": _("Properties"), "icon": "tune", "link": reverse_lazy("admin:catalog_propertydefinition_changelist")},
                ],
            },
            {
                "title": _("Sales"),
                "items": [
                    {"title": _("Quote requests"), "icon": "request_quote", "link": reverse_lazy("admin:leads_quoterequest_changelist")},
                ],
            },
            {
                "title": _("Website"),
                "items": [
                    {"title": _("Site settings"), "icon": "settings", "link": reverse_lazy("admin:core_sitesettings_changelist")},
                    {"title": _("Users"), "icon": "people", "link": reverse_lazy("admin:auth_user_changelist")},
                ],
            },
        ],
    },
}