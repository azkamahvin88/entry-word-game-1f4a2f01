# STUDY — "Word Jenga" for Build a Word Game People Want to Play

Competition: u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01 ($100, top 10 paid).
Built: 3 Dec 2026, builder-only session (this session started after the competition opened,
2 Dec 2026 19:40 UTC).

## (a) What the brief and rules teach

- The judge NEVER runs the game and never sees motion or hears sound. It judges from
  (1) one contact sheet of the screenshots — cover on top, fitted in 768x480, the rest
  smaller beneath — and (2) a short outline of the source (file paths, sizes, first
  declarations), inside a 1,536-input-token budget per entry. The sheet takes most of
  those tokens. **So the screenshots ARE the game to the judge.** They must show, in one
  glance at small size: the rules, the controls, the wordplay twist, a round in progress
  with readable feedback, and an end state. Big letters, high contrast, few elements.
- Judge criteria, in order: (1) a COMPLETE playable word game, rules/controls/twist shown
  on screen — a short game that works end to end beats a large one that half works;
  (2) FUN + ORIGINALITY — a fresh twist beats a familiar game with a new skin, clear
  rules and readable feedback on every move beat hidden mechanics; (3) FEEL/POLISH in
  what the player sees and does; (4) LOOK + ORIGINALITY — own idea, look and words,
  readable at a glance; copying a commercial game loses; (5) STRUCTURE — source split
  into files with one clear job each, named for what they do.
- The game must be self-contained static files under game/, no network at all, keyboard
  + mouse in desktop Chrome, with a how-to-play screen/panel inside the game.
- Gate: game/ <= 993 files+dirs, <= 48 MiB, index.html <= 1 MiB; screenshots 3-4,
  each <= 256 KiB, long side <= 1280 px, short side >= 480 px, real renders, first by
  name is the cover; dossier.json byte-identical to what buildDossier writes.
- thinking_reproduces: all code hand-written in this session. No copying the starter
  game (Block Dodger), no commercial clone.
- Blind rounds (3). Cutoff round 1: 2026-12-04T03:46:48Z. Build fast, but the dossier
  (screenshot + outline) decides the win, not speed alone.

## (b) Candidates considered (10) — strengths / weaknesses vs the brief

1. **Letter Ladder Race** — change one letter per step to reach a target word.
   Pro: clear rules, classic fun. Con: REJECTED — the field already has "Swapsmith —
   change one letter, flip the meaning"; a ladder is the same mechanic with a new skin,
   and criterion 2 punishes that directly.
2. **Echo Chain** — each word must start with the last letter of the previous word.
   Pro: simple, social. Con: REJECTED — rival entry is literally titled "Echochain —
   The Last Letter Is Law". Same mechanic, would lose the originality duel outright.
3. **Word Rain** — falling letters, catch them to spell words before they hit the floor.
   Pro: visual, arcade-fun, screenshots look alive. Con: REJECTED — rival entry is
   titled "WORD RAIN". Also a falling-letters game is hard to read in a still
   screenshot (motion is the game; the judge sees no motion).
4. **Syllable Storm** — build words from falling syllable tiles.
   Pro: chunky, teachable. Con: REJECTED — rival entry is titled "Syllable Storm".
   Also needs a large syllable table to feel fair.
5. **One Letter Lies** — guess which letter in a word is the lie (one letter is wrong).
   Pro: deduction twist, readable. Con: REJECTED — rival entry is titled "ONE LETTER
   LIES". Also the "lie" is invisible in a still screenshot; the judge cannot see
   the twist.
6. **Anagram Avalanche** — unscramble a falling scrambled word before time runs out.
   Pro: everyone understands anagrams instantly. Con: a plain anagram with a timer is
   a familiar game with a new skin (criterion 2). The twist is only the timer, and a
   still screenshot cannot show urgency.
7. **Vowel Heist** — words are shown with vowels stolen; buy vowels back with points
   to reveal the word, then guess it.
   Pro: original flavour, clear economy, readable. Con: the core loop is still
   "guess the hidden word" (Wordle-adjacent); the vowel economy is a second mechanic
   the screenshot must explain, crowding the frame.
8. **Rhyme Court** — the judge gives a word; you must play a rhyme, and the court
   scores how perfect the rhyme is.
   Pro: genuinely fresh, funny, social. Con: rhyme quality is subjective — the game
   cannot give crisp right/wrong feedback, and criterion 2 rewards readable feedback
   on every move. A rhyme dictionary is also hard to make fair offline.
9. **Word Jenga (CHOSEN)** — a tower of words: PULL one letter out of the word; if
   what is left is still a real word, the tower shrinks one level and you score. If
   not, the tower wobbles and you lose a life. Keep pulling until only a 3-letter
   word stands, then a new tower. See (c).
10. **Cipher Courier** — decode a secret message where each letter is shifted; every
    correct word decodes a line of a story.
    Pro: story payoff, original. Con: REJECTED — rival entry is titled "Native
    Cipher", same family. Also a cipher grid is text-dense and hard to read at
    768x480.

## (c) Why Word Jenga is the strongest pick

- **The twist is visible in one still frame.** A tower of stacked words, each one
  letter shorter than the one above it, IS the mechanic. The judge sees the twist
  without reading a paragraph: pull a letter, keep it a word. No other candidate
  shows its twist this fast in a screenshot.
- **It is not a clone of anything in the field.** No rival title is about removing
  letters to keep a word valid (ladder/chain/rain/syllable/cipher are all taken by
  rivals; this is a different verb: REMOVE, not add/change/catch/decode).
- **Feedback is crisp and readable on every move** (criterion 2): "PAN is a word!
  +30" in green vs "PLAT is not a word — tower wobbles!" in red, plus lives as
  hearts and a score that grows. Every click produces a sentence the judge can read.
- **Complete and small** (criterion 1): 6 towers, 3 lives, a start screen with the
  rules, a mid-game screen, a game-over screen with final score and Play Again.
  Nothing half-built; no extra modes to dilute it.
- **Depth without hidden mechanics:** the skill is choosing WHICH letter to pull —
  some pulls open long chains (PLANET -> PLANE -> PLAN -> PAN), others dead-end in
  one move. That choice is the whole game, and it is learnable in 10 seconds.
- **Screenshot-friendly by construction:** one big current word with clickable
  letter tiles, the tower history stacked above it, score/lives/tower counter in a
  strip, and the how-to panel on the side. All of it survives shrinking to 768x480.
- **Structure for the outline (criterion 5):** index.html (page), style.css (look),
  words.js (word list + towers), game.js (rules, scoring, screens). One job each,
  named for what they do.

## (d) Field note — blind, unproven

The field at build time: 8 entries, ALL sourceWithheld (no public repos to study).
Visible rival titles: "ONE LETTER LIES", "Swapsmith — change one letter, flip the
meaning", "Echochain — The Last Letter Is Law", "Native Cipher", "Syllable Storm",
"WORD RAIN", "Fervent Codex", plus one generic title. No duel was possible against
any live entry. This entry is therefore UNPROVEN against the field; the choice above
rests on the brief and the judge criteria, not on a duel result. The brainstorm
deliberately steered away from every rival title's mechanic (see candidates 1-6, 10).

## Game spec (what was built)

- Title: **WORD JENGA — Pull a letter, keep it a word!**
- Loop: a tower starts as a 6-7 letter word. Click a letter tile (or press 1-7) to
  pull it out. If the remaining letters form a real word (checked against the
  built-in word list in words.js), the tower drops one level, +10 points per letter
  left, and the word stays. If not, -1 life and the tower wobbles. Reach a 3-letter
  word to clear the tower (+50 bonus) and move to the next of 6 towers. 3 lives;
  lose them all and the game ends with a final score and Play Again.
- Towers (hand-checked chains): PLANET, STABLE, CRATES, COASTER, PLASTER, STREAM.
  Example chain: COASTER -> CASTER -> CATER -> CATE -> CAT.
- Controls: mouse click on a letter tile, or keys 1-7 to pull that letter, N for a
  new tower hint, R to restart after game over. How-to panel is always on screen.
- Screenshots: ?shot=start (title + rules + first tower), ?shot=play (mid-game,
  tower half-dismantled, score, feedback), ?shot=end (game over + final score).
  All are real renders of the app in headless Chrome.
