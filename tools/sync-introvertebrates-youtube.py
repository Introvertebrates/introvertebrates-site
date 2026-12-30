"""Publish the English homepage's latest uploads from YouTube's public feed."""
import calendar
import datetime as dt
import importlib.util
import json
from pathlib import Path
import re
import urllib.error
from zoneinfo import ZoneInfo

spec = importlib.util.spec_from_file_location('public_youtube', Path(__file__).with_name('sync-kryp-youtube.py'))
public_youtube = importlib.util.module_from_spec(spec)
spec.loader.exec_module(public_youtube)

ROOT = Path(__file__).resolve().parents[1]
CHANNEL = 'UCrp8P3zfV0TC9FiGnvEbgkg'


def homepage_items(entries, previous, catalog, check_accessible=None):
    # A catalog can enrich a public upload; it cannot publish a video by itself.
    items = public_youtube.build_items(entries, previous, catalog,
                                      check_accessible or public_youtube.accessible)
    result = []
    for item in items:
        video_id = item['id']
        if not re.fullmatch(r'[A-Za-z0-9_-]{11}', video_id):
            raise ValueError('Invalid video ID in the public channel feed')
        published = dt.datetime.fromisoformat(item['published'].replace('Z', '+00:00'))
        if published.tzinfo is None:
            raise ValueError('Public video publication date needs a timezone')
        day = published.astimezone(ZoneInfo('Europe/Oslo'))
        info = catalog.get(video_id, {})
        short = info.get('kind') == 'short'
        result.append({
            **item,
            'published': published.astimezone(dt.timezone.utc).isoformat(),
            'date': published.astimezone(dt.timezone.utc).isoformat(),
            'date_label': f'{calendar.month_name[day.month]} {day.day}, {day.year}',
            'type': 'video',
            'label': 'YouTube Short' if short else 'New on YouTube',
            'description': item['summary'],
            'image': info.get('image', f'https://i.ytimg.com/vi/{video_id}/hqdefault.jpg'),
            'image_alt': info.get('image_alt', f'YouTube thumbnail: {item["title"]}'),
            'url': f'https://www.youtube.com/{"shorts/" if short else "watch?v="}{video_id}',
            'link_label': 'Watch the Short' if short else 'Watch on YouTube',
        })
    return sorted(result, key=lambda item: item['published'], reverse=True)


def main():
    output = ROOT / '_data/youtube_videos.json'
    catalog = json.loads((ROOT / 'tools/introvertebrates-youtube-catalog.json').read_text(encoding='utf-8'))
    data = json.loads(output.read_text(encoding='utf-8')) if output.exists() else {}
    now = dt.datetime.now(dt.timezone.utc)
    verified = public_youtube.verification_time(data, now, CHANNEL)
    # Never retain an archive belonging to another channel.
    previous = data.get('items', []) if data.get('channelId') == CHANNEL else []
    try:
        entries = public_youtube.public_entries(
            public_youtube.get(f'https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL}',
                               retry_not_found=True), now, CHANNEL)
        items = homepage_items(entries, previous, catalog)
    except (urllib.error.URLError, TimeoutError, ConnectionError) as error:
        if (public_youtube.temporary_error(error, retry_not_found=True) and verified is not None
                and now - verified < dt.timedelta(hours=24)):
            print(f'::warning::English YouTube feed temporarily unavailable ({error}). '
                  f'Keeping {len(previous)} verified uploads; the next scheduled run will retry.')
            return
        raise
    if items != previous or verified is None or now - verified >= dt.timedelta(hours=12):
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(json.dumps({'channelId': CHANNEL, 'lastVerifiedAt': now.isoformat(),
                                      'items': items}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'Confirmed {len(items)} public English uploads for the homepage and updates page.')


if __name__ == '__main__':
    main()
