# taktik.ai daily AI-news stories

1. Research the newest AI news (last 24-48 h) with web search. Pick 2-3 items useful for a Turkish AI-tools audience.
   Verify each with 2 sources; facts only, summarised in your own Turkish words. No rumours, no private info about anyone,
   no photos of real people, no copied text or images.
2. Write a spec per story (JSON): {"date": "13 ARALIK 2026", "tag": "ARAÇ|MODEL|BİLİM|GÜVENLİK|...", "title": "...",
   "bullets": ["...", "...", "..."], "source": "Kaynak: ..."}  (max 4 short bullets)
3. Render: `python3 tools/make_story.py spec.json s/YYYY-MM-DD-N.jpg` (needs Pillow + Inter font; falls back if missing).
   Look at every image before pushing.
4. Commit and push the new s/*.jpg files to main. The `taktik-story-publish` workflow publishes each NEW file as a story.
