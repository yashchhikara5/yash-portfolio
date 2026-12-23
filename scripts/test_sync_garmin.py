"""Offline checks for the Garmin aggregation. Run: python3 -m unittest scripts/test_sync_garmin.py"""

import unittest

from scripts.sync_garmin import BEST_EFFORTS, build_cards, kind


def act(type_key, km, seconds, start):
    return {
        "activityType": {"typeId": 1, "typeKey": type_key},
        "distance": km * 1000,
        "duration": seconds,
        "startTimeLocal": start,
    }


class BuildCards(unittest.TestCase):
    def setUp(self):
        self.activities = [
            act("running", 5.48, 1785, "2026-12-15 20:40:00"),
            act("running", 10.0, 3300, "2026-11-02 07:10:00"),
            act("trail_running", 7.52, 2700, "2026-03-01 08:00:00"),
            act("running", 3.0, 1000, "2025-12-30 08:00:00"),
            act("strength_training", 0, 2743, "2026-12-20 18:00:00"),
            act("strength_training", 0, 3600, "2026-12-18 18:00:00"),
            act("strength_training", 0, 900, "2025-06-01 18:00:00"),
            act("cycling", 50.3, 7200, "2024-08-01 06:00:00"),
            act("road_biking", 25.0, 3600, "2026-07-01 06:00:00"),
            act("yoga", 0, 1800, "2026-01-01 07:00:00"),
        ]

    def test_kinds(self):
        self.assertEqual(kind("running"), "run")
        self.assertEqual(kind("trail_running"), "run")
        self.assertEqual(kind("cycling"), "ride")
        self.assertEqual(kind("road_biking"), "ride")
        self.assertEqual(kind("strength_training"), "strength")
        self.assertEqual(kind("yoga"), "other")

    def test_cards(self):
        cards = build_cards(self.activities, 2026)
        self.assertEqual(
            cards["runner"],
            "4 runs and 26.0 km on Garmin all time, 23.0 km of it in 2026. " + BEST_EFFORTS,
        )
        self.assertEqual(
            cards["fitness"],
            "2 weight-training sessions in 2026, 1h 46m in total. On the bike: 2 rides and 75.3 km all time.",
        )


if __name__ == "__main__":
    unittest.main()
