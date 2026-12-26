# Search across Introvertebrates

Open the magnifying glass in a site header, press `/` outside a text field, or
link to `/#search`. The search runs in the browser. Queries are kept out of
the site address, network requests and storage. The finder loads the published
index on first use and never requests an external thumbnail. Dedicated filters
on Collection, Research, Videos and the Norwegian animal directory still work.

## What appears automatically

- Jekyll renders `assets/site-search.json` from the same public research and
  weekly collections as the article archives. Published weekly entries can
  also link to their colouring sheets.
- English videos use the public channel feed and the reviewed historical links
  from the video library. Results open the exact card, including older videos.
  The public Norwegian video feed loads separately and is optional. Its links
  open on YouTube and are labelled accordingly.
- On Kryp & Krabater pages, only Norwegian entries are eligible. The English
  interface groups Norwegian matches under Kryp & Krabater.
- The profile generator adds missing entries for new profiles. It preserves
  manual wording, keywords and cover choices for existing animals. Check the
  cover photo before adding it to a new entry.

## Maintaining the directory

`_data/search_directory.json` covers the standing pages, animals and individual
guide sections. For a new standalone page, use a root-relative URL and one of
the existing section names. Link to a stable fragment when it helps readers
reach a particular explanation. Use `detail` for visible context, `terms` for
alternative search words and `focus` for a subject central to a profile.
Add the shared stylesheet and deferred script to new standalone headers.
The article layouts already include both.

Use local photographs and illustrations. Omit the image if the photograph
could identify the wrong individual. Keep redirects and unreleased material
out of the directory.

Run `node --test tools/site-search.test.mjs` and
`node tools/check-local-references.mjs` after edits. For a browser check use
the Jekyll build so the JSON includes real public URLs, articles and uploads.
Check a name, a behaviour, a Norwegian animal, a missing term and a direct
link to an older video.
