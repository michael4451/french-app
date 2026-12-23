# Mot à mot

Learn French from zero, then read real articles by tapping any word. Runs entirely in the browser and works offline.

- 25 lessons (A1 to B1) with practice, six graded texts, and spaced-repetition flashcards
- Republishable articles from The Conversation France and Global Voices, refreshed five times a day by GitHub Actions
- Paste or send in any other article (Le Monde, Le Figaro…); it stays on your device
- Progress page: words learned against the typical French vocabulary at each level, A1 to C2
- Tap a word: meaning, gender, form, tense, conjugation tables, and its role in that sentence

## Working on it

No build step and no dependencies. Serve the folder with any static server and run `node tools/stamp.mjs` after changing app files, so the offline copy updates.

| File | Purpose |
| --- | --- |
| `js/lessons.js` | course and graded texts |
| `js/nlp.js` | tokeniser, dictionary lookup, tagger, parser |
| `js/grammar.js` | explanations and conjugation tables |
| `js/progress.js` | word counts by level and the charts |
| `tools/fetch-news.mjs` | collects articles; add feeds here only if their licence allows republishing |
| `tools/build-dict.mjs`, `tools/train.mjs` | rebuild the dictionary and the analyser |

The analyser scores 97.7% on word types and attaches 87% of words to the right parent on the UD French-GSD test set.

## Data licences

Dictionary from Wiktionary via kaikki.org, frequencies from Lexique 3.83, analyser trained on UD French-GSD: all CC BY-SA 4.0, and the files in `data/` derived from them are shared under the same licence. Articles in `data/news.json` keep the licence stated with each one (CC BY-ND 4.0 or CC BY 3.0).
