# taktik.ai AI-news stories (owner's standing permission: post without asking)

Rules from the account owner:
- Post as many stories per day as are worth it, ONLY between 16:00 and 01:00 Europe/Istanbul.
- Only valuable, important AI news/developments for a Turkish audience interested in AI tools.
- NEVER include private/personal information about anyone. No photos of real people, no copied text or images, no rumours.

Steps:
1. Read tools/story-log.md — never repeat something already posted.
2. Research the newest AI news (last ~24 h) with web search. Verify each item with at least 2 independent sources. If nothing new is genuinely worth posting, post nothing.
3. Per story write a spec JSON: {"date": "13 ARALIK 2026", "tag": "MODEL|ARAÇ|BİLİM|GÜVENLİK|ŞİRKET|...", "title": "short Turkish headline",
   "bullets": ["2-4 short Turkish bullets, own words"], "source": "Kaynak: <outlet/company names>"}
4. Render: `python3 tools/make_story.py spec.json s/YYYY-MM-DD-N.jpg` (N continues the day's numbering). It asserts if text is too long: shorten.
   Open and look at every image before pushing.
5. Append each item to tools/story-log.md, then commit and push to main (s/*.jpg + log in one push).
6. The `taktik-story-publish` GitHub workflow publishes every NEW s/*.jpg as a story. Check github.com/urasincekara-design/reels-cdn/actions that the run succeeded.
