from django.conf import settings
from django.core.mail import send_mail


def notify_new_quote(quote):
    """Email the sales team about a new quote request (if QUOTE_NOTIFY_EMAIL is set)."""
    recipient = settings.QUOTE_NOTIFY_EMAIL
    if not recipient:
        return
    lines = [
        f"Name: {quote.name}",
        f"Company: {quote.company or '-'}",
        f"Phone: {quote.phone}",
        f"Email: {quote.email or '-'}",
        f"Category: {quote.category or '-'}",
        f"Product: {quote.product or '-'}",
        f"Quantity: {quote.quantity or '-'}",
        f"Language: {quote.language or '-'}",
        "",
        quote.message or "(no message)",
    ]
    send_mail(
        subject=f"New quote request from {quote.name}",
        message="\n".join(lines),
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[recipient],
        fail_silently=True,
    )