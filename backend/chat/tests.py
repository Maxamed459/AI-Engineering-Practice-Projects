from django.test import SimpleTestCase
from .services import parse_output

class ParseOutputTests(SimpleTestCase):
    def test_not_json_returns_raw_text(self):
        result = parse_output("not json")
        self.assertEqual(result["reply"], "not json")
        self.assertIsNone(result["itinerary"])
