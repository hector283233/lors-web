from io import StringIO

from django.core.management import call_command
from django.test import TestCase
from rest_framework.test import APIClient


class ApiSmokeTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed_demo", stdout=StringIO())

    def setUp(self):
        self.client = APIClient()

    def test_product_list(self):
        response = self.client.get("/api/products/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["count"], 5)

    def test_featured_filter(self):
        response = self.client.get("/api/products/", {"featured": "true"})
        self.assertEqual(response.json()["count"], 4)

    def test_product_detail_groups_only_existing_properties(self):
        data = self.client.get("/api/products/lr-i2000/").json()
        names = [p["name"] for group in data["property_groups"] for p in group["properties"]]
        self.assertIn("Lid", names)
        self.assertNotIn("Shelves", names)  # the island freezer has no shelves
        self.assertEqual(data["temperature"], "−18 … −24 °C")

    def test_russian_content(self):
        response = self.client.get("/api/categories/", HTTP_ACCEPT_LANGUAGE="ru")
        names = [c["name"] for c in response.json()]
        self.assertIn("Морозильные лари", names)

    def test_quote_request(self):
        payload = {"name": "Test", "phone": "+993 61 000000", "product": "lr-c400", "quantity": 5}
        response = self.client.post("/api/quotes/", payload, format="json")
        self.assertEqual(response.status_code, 201)

    def test_quote_spam_trap(self):
        payload = {"name": "Bot", "phone": "123", "website": "http://spam.example"}
        response = self.client.post("/api/quotes/", payload, format="json")
        self.assertEqual(response.status_code, 400)