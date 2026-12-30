# Research update workflow

The files in `_research/` are the **single source of truth** for the Introvertebrates Research section. The live `research.html` page and individual Jekyll article pages read directly from that collection.

`assets/data/research-fallback.json` exists only so the Research page can still be previewed without running Jekyll. Do not edit it by hand.

Use American English for site copy and month-first dates in English. Keep official paper titles, journal names, direct quotations, scientific names, units, and existing URLs as supplied.

## Recommended rhythm

- **Monday–Thursday:** save promising arachnology papers, museum/university releases, taxonomic descriptions, and research with clear relevance to spider biology, behavior, ecology, venom, or captive understanding.
- **Friday publishing pass (10–20 minutes):** choose the strongest saved item, read the primary source, and publish one concise entry. If no source meets the editorial standard, skip the week instead of adding filler.
- **Quarterly review:** check source links, remove accidental duplication, review category balance, and update summaries if later evidence changes the interpretation.

The public page describes Friday as the normal release day. The cadence stays sustainable because the goal is one carefully selected entry, not an automated feed.

## Friday release at 08:00 in Oslo

Keep the Thursday shortlist and check each paper against the archive and primary source. Send the full draft to Erlend. After he approves the text and media, add the reviewed Markdown to `_research_queue/YYYY-MM-DD-slug.md` on main. Use Friday’s date for both the filename and `posted_date`. Include the single top-level line `approved: true` inside the YAML front matter. Leave that line out or set it to false for drafts. The repository is public, so keep private notes outside it.

The publisher checks the local clock before moving a due, approved entry into `_research/`. Saturday retries keep Friday's date. A second run checks the live article and listings again without releasing another article. Conflicting approvals and duplicate papers stop the release. Run `node --test tools/friday.test.mjs` for the clock and approval checks and `node tools/publish-friday.mjs --dry-run` to check the current window.

GitHub Actions can start late. For a retry during the release window, use **Actions → Publish approved Friday research → Run workflow** on main. The job checks the article, Research, RSS, Updates and homepage after deployment. A manual journal entry below bypasses the queue and should only be used for an approved immediate publication.

## Friday checklist

1. Open `/admin/` and choose **Research Updates → New Research Update**.
2. Read the original paper or primary institutional source and save its URL.
3. Write the finding first, then a separate “why it matters” paragraph.
4. Set **Posted date** to Friday and **Source date** to the paper’s actual publication date.
5. Preview, check scientific names and limitations, then publish.

Research entries do not need decorative illustrations. Use an image only when a particularly fitting photograph owned by Introvertebrates is available; never add another person’s image for visual consistency.

## Add or edit an entry

The easiest route is the website editor at `/admin/`, which writes directly to `_research/` on the `main` branch. Each entry should include:

- title
- description
- main topic (stored in `category`) and any optional `additional_topics`
- posted date (stored as `YYYY-MM-DD`)
- source date (stored as `YYYY-MM-DD`)
- summary
- why it matters
- original source URL
- source name
- optional longer body

Choose the main topic first. Add another topic only if the paper has something to tell someone browsing it. For example, a study of a spider storing energy in its web belongs under both Behavior and Silk. A study of traffic noise that happens to involve an orb-weaver does not need the Silk tag.

In the editor, use **Main topic** and **Additional topics**. For Markdown, use the exact labels in [research_topics.json](../_data/research_topics.json). Leave out `additional_topics` when one topic covers the paper.

```yaml
category: Behavior & cognition
additional_topics:
  - Silk & biomaterials
```

Each topic counts a paper once. All shows a single copy regardless of how many topics apply. Existing article and topic URLs stay the same.

## Local validation

After editing `_research/` locally, rebuild the static preview data:

```powershell
node tools/sync-research.mjs --write
```

Before publishing, check that it is in sync:

```powershell
node tools/sync-research.mjs
node --test tools/research-topics.test.mjs
```

The validator also catches missing required fields, unknown or repeated topics, duplicate slugs, bad source URLs, and dates that cannot be sorted.

## Editorial standard

1. Read the primary paper when it is available. If coverage is based on a press release or news report, say what the source is rather than presenting it as direct reading of the paper.
2. Keep the summary descriptive. Separate what the researchers found from what Introvertebrates thinks is interesting about it.
3. Avoid inflating cognition, danger, size, rarity, or novelty for clicks.
4. Link the original source and preserve scientific names exactly.
5. If a result is preliminary, preprint-only, contested, or based on a narrow sample, make that limitation visible.
6. AI can assist with drafting and checking, but each published item should be selected and reviewed by Erlend before it goes live.
