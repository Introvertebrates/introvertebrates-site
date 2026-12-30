import datetime as dt
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import urllib.error

spec = importlib.util.spec_from_file_location('english_sync', Path(__file__).with_name('sync-introvertebrates-youtube.py'))
sync = importlib.util.module_from_spec(spec)
spec.loader.exec_module(sync)


def feed(entries, channel=sync.CHANNEL):
    from xml.sax.saxutils import escape
    return (f'<feed xmlns="http://www.w3.org/2005/Atom" '
            f'xmlns:yt="http://www.youtube.com/xml/schemas/2015">'
            f'<yt:channelId>{channel}</yt:channelId>' + ''.join(
                f'<entry><yt:videoId>{item["id"]}</yt:videoId><title>{escape(item["title"])}</title>'
                f'<published>{item["published"]}</published></entry>' for item in entries) + '</feed>').encode()


class EnglishHomepageSyncTest(unittest.TestCase):
    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name)
        (self.root / 'tools').mkdir()
        (self.root / 'tools/introvertebrates-youtube-catalog.json').write_text('{}', encoding='utf-8')
        self.output = self.root / '_data/youtube_videos.json'
        self.now = dt.datetime.now(dt.timezone.utc)
        self.public = {'id': '12345678901', 'title': 'A new upload & observation',
                       'published': (self.now - dt.timedelta(hours=1)).isoformat()}
        replacement = patch.object(sync, 'ROOT', self.root)
        replacement.start()
        self.addCleanup(replacement.stop)

    def write_cache(self, verified=None, channel=sync.CHANNEL):
        self.output.parent.mkdir(exist_ok=True)
        data = {'channelId': channel, 'lastVerifiedAt': (verified or self.now).isoformat(),
                'items': sync.homepage_items([self.public], [], {})}
        self.output.write_text(json.dumps(data), encoding='utf-8')
        return self.output.read_bytes()

    def test_english_date_uses_oslo_day_in_month_first_order(self):
        item = {**self.public, 'published': '2025-12-31T23:45:00+00:00'}
        result = sync.homepage_items([item], [], {})[0]
        self.assertEqual(result['date_label'], 'January 1, 2026')
        self.assertEqual(result['published'], item['published'])

    def test_unknown_new_upload_becomes_newest_without_editing_catalog(self):
        self.write_cache()
        newest = {**self.public, 'id': '12345678902', 'title': 'Newly posted video',
                  'published': (self.now - dt.timedelta(minutes=1)).isoformat()}
        with patch.object(sync.public_youtube, 'get', return_value=feed([newest, self.public])):
            sync.main()
        items = json.loads(self.output.read_text(encoding='utf-8'))['items']
        self.assertEqual([item['id'] for item in items], [newest['id'], self.public['id']])
        self.assertEqual(items[0]['title'], newest['title'])
        self.assertEqual(items[0]['image'], 'https://i.ytimg.com/vi/12345678902/hqdefault.jpg')
        self.assertEqual(items[0]['url'], 'https://www.youtube.com/watch?v=12345678902')
        self.assertEqual(items[0]['description'], '')

    def test_future_upload_and_private_catalog_entry_never_appear(self):
        future = {**self.public, 'id': '12345678902',
                  'published': (self.now + dt.timedelta(days=1)).isoformat()}
        catalog = {'12345678903': {'summary': 'Private or scheduled upload'}}
        entries = sync.public_youtube.public_entries(feed([future, self.public]), self.now, sync.CHANNEL)
        result = sync.homepage_items(entries, [], catalog)
        self.assertEqual([item['id'] for item in result], [self.public['id']])

    def test_curated_text_and_thumbnail_survive_sync(self):
        catalog = {self.public['id']: {'summary': 'Verified description', 'kind': 'short',
                                      'image': '/assets/media/existing.jpg', 'image_alt': 'Existing thumbnail'}}
        item = sync.homepage_items([self.public], [], catalog)[0]
        self.assertEqual(item['description'], 'Verified description')
        self.assertEqual(item['image'], '/assets/media/existing.jpg')
        self.assertEqual(item['label'], 'YouTube Short')
        self.assertEqual(item['url'], 'https://www.youtube.com/shorts/12345678901')

    def test_removed_recent_video_is_removed_from_generated_homepage_data(self):
        newer = {**self.public, 'id': '12345678902',
                 'published': (self.now - dt.timedelta(minutes=10)).isoformat()}
        result = sync.homepage_items([self.public], [newer], {}, lambda _: True)
        self.assertEqual([item['id'] for item in result], [self.public['id']])

    def test_wrong_channel_empty_feed_and_invalid_ids_preserve_existing_data(self):
        original = self.write_cache()
        cases = [feed([self.public], 'other-channel'), feed([]),
                 feed([{**self.public, 'id': 'unsafe/id'}])]
        for xml in cases:
            with self.subTest(xml=xml), patch.object(sync.public_youtube, 'get', return_value=xml):
                with self.assertRaises(ValueError):
                    sync.main()
                self.assertEqual(self.output.read_bytes(), original)

    def test_recent_verified_cache_is_kept_during_temporary_outage(self):
        original = self.write_cache()
        error = urllib.error.HTTPError('https://www.youtube.com', 503, 'Unavailable', {}, None)
        with patch.object(sync.public_youtube, 'get', side_effect=error), patch('builtins.print') as report:
            sync.main()
        self.assertEqual(self.output.read_bytes(), original)
        self.assertTrue(any(call.args[0].startswith('::warning::') for call in report.call_args_list))

    def test_stale_cache_failure_is_reported_without_overwriting_data(self):
        original = self.write_cache(self.now - dt.timedelta(hours=25))
        error = urllib.error.HTTPError('https://www.youtube.com', 503, 'Unavailable', {}, None)
        with patch.object(sync.public_youtube, 'get', side_effect=error), self.assertRaises(urllib.error.HTTPError):
            sync.main()
        self.assertEqual(self.output.read_bytes(), original)

    def test_unchanged_recent_feed_does_not_rebuild_site(self):
        original = self.write_cache()
        with patch.object(sync.public_youtube, 'get', return_value=feed([self.public])):
            sync.main()
        self.assertEqual(self.output.read_bytes(), original)


if __name__ == '__main__':
    unittest.main()
