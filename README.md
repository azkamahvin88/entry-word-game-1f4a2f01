# entry-word-game-1f4a2f01

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/azkamahvin88/entry-word-game-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/azkamahvin88/entry-word-game-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Word Jenga** — a word game with a demolition twist: each tower is one long word.
Pull ONE letter out of it. If what is left is still a real word, the tower drops a
level and you score +10 per letter left, multiplied by your streak — every good
pull in a row raises the streak, so a greedy chain pays more and more. If it is
not a word, the tower wobbles: you lose a life **and** your streak resets. Reach a
3-letter word to clear the tower (+50 bonus) and move to the next of 10 towers.
Lose all 3 lives and the game is over. Example chain:
COASTER → CASTER → CATER → CATE → CAT. You do not build words — you demolish
them, one letter at a time, without breaking them.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in desktop Chrome. Or serve `game/` with any
static server and open `game/index.html`. No install, no network, no build step.

Controls: click a letter tile with the mouse, or press keys 1–7 to pull that
letter, N for a hint, R to restart after game over.

---

<sub>Entered on [make.fun](https://make.fun/?ref=monafayola&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
