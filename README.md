# Vowel Thief

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/ilhamnurkarim7676-debug/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/ilhamnurkarim7676-debug/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A tiny original word game that runs in desktop Chrome from static files — no install, no network.

## The game

The thief stole the vowels. A word appears with its vowels hidden; every consonant is free — you see them all. Steal the word back.

- **Guess a vowel** (click a vowel button or press A / E / I / O / U). Right: it appears. Wrong: −5 points. Every vowel you reveal costs 5 points — the thief's fee.
- **Or guess the whole word**: type it and press Enter. Right: the round is yours. Wrong: −15 points.
- **Clean steal**: guess the word with no vowels revealed and get a +50 bonus.
- **5 rounds, 60 seconds each.** A round win is worth 100 points + 1 point per second left on the clock.

**The twist:** in most word games vowels are free. Here the thief *charges* you for every vowel — the fewer you buy, the bigger your score.

## Controls

- Keyboard: vowel keys A / E / I / O / U to reveal a vowel; click the word box, type the word, Enter to submit it.
- Mouse: click the vowel buttons and the Guess button.

## Run it

Serve `game/` with any static HTTP server and open `index.html`:

```sh
cd game && python3 -m http.server 8000
# open http://localhost:8000/index.html
```

## Files

- `game/index.html` — the page: start screen (rules + twist), play screen, end screen
- `game/styles.css` — the night-heist look
- `game/src/words.js` — the 96-word list (category + clue each)
- `game/src/game.js` — rounds, scoring, the vowel fee
- `game/src/render.js` — screens, word tiles, HUD, feedback
- `game/src/input.js` — keyboard + mouse input
- `game/src/main.js` — bootstrap
- `main.ts` — the hand-in: copies `game/` + `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — 1-start, 2-play, 3-end: real renders of the game in a browser

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
