from drf_spectacular.utils import OpenApiParameter

# Shown in the API docs on every endpoint that returns translated text
LANGUAGE_HEADER = OpenApiParameter(
    name="Accept-Language",
    type=str,
    location=OpenApiParameter.HEADER,
    required=False,
    enum=["tk", "ru", "en"],
    description="Language of the returned text. Missing translations fall back to English.",
)