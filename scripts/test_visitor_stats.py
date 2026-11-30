import unittest
from update_visitor_stats import parse_country_page


def country(code, name, count):
    return f'<tr><td>1.</td><td></td><td><a class="flag-{code}-png"></a></td><td>{name}</td><td>{count}</td><td>chart</td></tr>'


class CountrySnapshotTests(unittest.TestCase):
    def test_numbers_entities_and_pagination(self):
        page = 'Countries 1 - 1 of 51.' + country('ci', "C&ocirc;te d&#39;Ivoire", '1,234') + '<a href="/countries/NEb2/2?">Next</a>'
        rows, total, pages = parse_country_page(page)
        self.assertEqual(rows, [{"code": "CI", "name": "Côte d'Ivoire", "visits": 1234}])
        self.assertEqual((total, pages), (51, [2]))

    def test_service_error_is_not_zero_visits(self):
        with self.assertRaises(ValueError):
            parse_country_page('<html>Service temporarily unavailable</html>')

    def test_truncated_table_is_rejected(self):
        with self.assertRaises(ValueError):
            parse_country_page('Countries 1 - 2 of 2.' + country('cn', 'China', '1'))

    def test_missing_count_is_rejected(self):
        with self.assertRaises(ValueError):
            parse_country_page('Countries 1 - 1 of 1.' + country('cn', 'China', 'Loading'))

    def test_duplicate_country_is_rejected(self):
        with self.assertRaises(ValueError):
            parse_country_page('Countries 1 - 2 of 2.' + country('cn', 'China', '1') * 2)


if __name__ == '__main__':
    unittest.main()
