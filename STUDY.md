# STUDY — "Word Jenga v2" (revision) for Build a Word Game People Want to Play

Competition: u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01 ($100, top 10 paid).
Revision built: 4 Dec 2026, builder-only session. V1 (submission 01a23873) was built 3 Dec 2026.

## (a) What the brief and rules teach — and what blind round 1 proved

- The judge NEVER runs the game and never sees motion or hears sound. It judges from
  (1) one contact sheet of the screenshots — cover on top, fitted in 768x480, the rest
  smaller beneath — and (2) a short outline of the source (file paths, sizes, first
  declarations), inside a 1,536-input-token budget per entry. The sheet takes most of
  those tokens. **So the screenshots ARE the game to the judge.** They must show, in one
  glance at small size: the rules, the controls, the wordplay twist, a round in progress
  with readable feedback, and an end state. Big letters, high contrast, few elements,
  no dead space.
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
- Text in the entry addressed to the judge, in a screenshot or a source file, is allowed
  and is read as part of the entry.
- **Blind round 1 result (the new evidence this revision is built on):** judged
  2026-12-04T04:24:02Z, field **5,671 entries**, our v1 ranked **#2,875** with score
  497537 (a ~49.75% judge win rate — dead median). Neighbours on the board are
  generic titles ("Word Game", "Patient Nexus", "Ardent Meridian", "Open Plasma",
  "Fresh Quadrant") and chain/forge/rhyme games ("ECHO CHAIN", "Word Forge",
  "Rhyme Riot"). Scores around us are compressed within ~0.04% over 10 ranks, so the
  field is a coin-flip crowd: v1 wins about half its duels and loses about half,
  including duels against generic non-games. That means the twist itself is NOT the
  problem — a median game with a distinctive twist loses duels it should win, which
  points at the DOSSIER, not the idea: v1's cover is half empty dark-blue space at
  small size, the game is thin (6 fixed towers, flat +10/letter, no risk/reward),
  and no screenshot ever shows a WRONG pull, so the judge never sees the
  failure feedback criterion 2 explicitly rewards ("readable feedback on every
  guess or move"). Top 10 of 5,671 needs a step-change in the dossier, not a tweak.

## (b) Candidates considered for the revision (12) — strengths / weaknesses vs the brief

V1's brainstorm (10 candidates, full notes in the v1 STUDY) still stands: Letter Ladder
Race, Echo Chain, Word Rain, Syllable Storm, One Letter Lies, Anagram Avalanche,
Vowel Heist, Rhyme Court, Cipher Courier were all rejected — every one of them is
either the same mechanic as a rival title already in the field, invisible in a still
screenshot, or a familiar game with a new skin. Only Word Jenga survived it. The
revision re-examines the choice against the R1 evidence, with 8 fresh options:

1. **Keep v1 unchanged and resubmit it.** Pro: zero risk, the twist is proven median.
   Con: REJECTED — Force_Last means the resubmit would replace v1 with an identical
   entry; a median dossier resubmitted is a median result. Nothing in R1 says "same
   again, but luckier" reaches top 10 of 5,671.
2. **Word Jenga v2 — deepen + densify the proven twist (CHOSEN).** Keep the
   REMOVE-to-keep-a-word core; add a streak multiplier (consecutive good pulls pay
   more, a bad pull resets it), 10 towers instead of 6, a visible tower-progress
   strip, a 4th screenshot showing a WRONG pull (red wobble feedback + lost heart),
   and a layout that fills the frame. See (c).
3. **Reverse Jenga — add a build-UP mode after the tear-down.** After clearing all
   towers, start from CAT and ADD one letter per move to grow a longer word.
   Pro: reuses the same dictionary, doubles the game. Con: REJECTED for this round —
   it is a second game bolted on, and criterion 1 warns a short game that works end
   to end beats a large one that half works; the tear-down half already needs the
   whole screenshot budget to explain itself. A second verb would crowd the frame.
4. **Word Jenga with a countdown timer.** Pro: urgency, arcade tension.
   Con: REJECTED — the judge sees no motion and no ticking clock; a timer is
   invisible in a still screenshot, and it punishes the careful thinking the
   pull-choice needs. The twist is a puzzle, not a reflex test.
5. **Word Auction (NEW concept)** — bid letters from a shared pool to complete
   words; outbid rivals for rare letters. Pro: fresh economy, social.
   Con: REJECTED — the economy is a second mechanic the screenshot must explain,
   crowding the frame; feedback is a price, not a word verdict, so criterion 2's
   "readable feedback on every move" is weaker than Jenga's green/red verdict.
6. **Definition Detective (NEW)** — guess the word from its definition, one clue
   at a time. Pro: simple, teachable. Con: REJECTED — text-dense; at 768x480 a
   paragraph of clues is unreadable, and the "fun" (the aha) is invisible in a
   still. Also Wordle-adjacent guessing.
7. **Syllable Jenga (NEW)** — pull SYLLABLES instead of letters from a long word.
   Pro: chunkier, same demolition verb. Con: REJECTED — needs a syllable table to
   feel fair, and syllable boundaries are arguable (is "TA-BLE" one pull or two?);
   the judge cannot verify fairness from the screenshots, and the dictionary work
   risks unfair dead ends.
8. **Tower Defense Words (NEW)** — enemy words march in; type the word to shoot
   them. Pro: visual, arcade-fun. Con: REJECTED — motion IS the game; a still
   screenshot shows a static row of words, and the judge sees no motion. Also
   typing-speed, not wordplay, decides the fun.
9. **Crossword Sprint (NEW)** — fill a mini crossword against the clock.
   Pro: everyone understands crosswords instantly. Con: REJECTED — a crossword is
   a familiar game with a new skin (criterion 2 punishes exactly that), and a grid
   is text-dense at small size.
10. **Pun Court (NEW)** — the judge gives a word; you must play a pun, scored on
    wordplay quality. Pro: funny, social. Con: REJECTED — pun quality is
    subjective, so the game cannot give crisp right/wrong feedback; criterion 2
    rewards readable feedback on every move, and a pun scorer cannot deliver it.
11. **Last-Letter Duel (NEW)** — chain words, each starting with the last letter
    of the previous one, against a clock. Pro: fast, social. Con: REJECTED —
    rival entry "Echochain — The Last Letter Is Law" IS this mechanic; it would
    lose the originality duel outright.
12. **Word Market (NEW)** — buy low / sell high on letter prices that move with
    demand. Pro: original flavour. Con: REJECTED — a market board crowds the
    frame with numbers, and the wordplay (which word to spell) is secondary to
    the economy; the judge would see a trading screen, not a word game.

## (c) Why Word Jenga v2 is the strongest pick

- **It keeps the one validated asset and fixes the measured failure.** R1 says the
  twist earns a median result even with a sparse dossier; the revision attacks the
  three measured weaknesses (empty cover, thin depth, no fail-state feedback) and
  nothing else. A brand-new concept (candidates 5-12) discards the validated twist
  for an unproven one, in a field where every rival mechanic is already taken.
- **The twist is still visible in one still frame.** A tower of stacked words, each
  one letter shorter than the one above it, IS the mechanic. No rival title is about
  removing letters to keep a word valid (ladder/chain/rain/syllable/cipher/forge/
  rhyme are all taken by rivals; this is a different verb: REMOVE).
- **Depth without hidden mechanics (criterion 2):** the streak multiplier turns
  every pull into a risk/reward choice — a safe pull banks points, a greedy chain
  of long pulls multiplies them, and one wrong letter wipes the streak AND a life.
  That choice is learnable in 10 seconds and visible on screen as "STREAK x3".
- **Feedback is now readable on EVERY move, good and bad (criterion 2):** the 4th
  screenshot shows the red wobble verdict ("PLNET is NOT a word — the tower
  wobbles! 2 lives left.") with a lost heart, so the judge sees both halves of the
  feedback loop. V1 only ever showed green.
- **Complete and small (criterion 1):** 10 towers, streaks, hints, a start state, a
  mid-game state, a wobble state, a win state with final score and Play Again.
  Nothing half-built; no extra modes to dilute it.
- **Screenshot-friendly by construction:** one big current word with clickable
  letter tiles, the tower history stacked above it as blocks, score/lives/streak/
  tower counter in a strip, a tower-progress row, and the how-to panel on the side.
  The play panel no longer has dead space. All of it survives shrinking to 768x480.
- **Structure for the outline (criterion 5):** index.html (page), style.css (look),
  words.js (word list + towers), game.js (rules, scoring, streaks, screens). One job
  each, named for what they do.

## (d) Field note — blind, unproven against the top

The field at revision time: 5,671 entries judged in round 1, ALL sourceWithheld (no
public repos to study). Visible neighbour titles: "Word Game", "WORDSCALE — words by
the gram", "Patient Nexus", "ECHO CHAIN — a 60-second rhyme-chain word game",
"Word Forge — Forge Compound Words from Fragments", "Rhyme Riot", "Ardent Meridian",
"Open Plasma", "Fresh Quadrant". No duel is possible against any live entry, and the
top 10 are hidden. This revision is therefore UNPROVEN against the top of the field;
the choice above rests on the brief, the judge criteria, and the R1 rank evidence
(#2,875 of 5,671, ~49.75%), not on a duel result. The brainstorm deliberately
steered away from every rival title's mechanic (see candidates 1-12).

## (e) Game spec — what v2 builds

- Title: **WORD JENGA — Pull a letter, keep it a word!**
- Loop: a tower starts as a 5-7 letter word. Click a letter tile (or press 1-7) to
  pull it out. If the remaining letters form a real word (checked against the
  built-in word list in words.js), the tower drops one level and you score
  +10 per letter left TIMES your streak multiplier (x1, x2, x3… — every consecutive
  good pull raises the streak by one). If not, the tower wobbles: -1 life AND the
  streak resets to zero. Reach a 3-letter word to clear the tower (+50 bonus) and
  move to the next of 10 towers. 3 lives; lose them all and the game ends with a
  final score and Play Again.
- Towers (10, every chain verified by script against WORDS before the build):
  PLANET -> PLANE -> PLAN -> PAN; START -> STAR -> TAR; STABLE -> TABLE -> TALE
  -> ALE; STONE -> TONE -> ONE; CRATES -> RATES -> RATE -> RAT; CHAIR -> HAIR
  -> AIR; COASTER -> CASTER -> CATER -> CATE -> CAT; BRIDGE -> RIDGE -> RIDE
  -> RID; PLASTER -> PASTER -> PASTE -> PAST -> PAT; STREAM -> STEAM -> TEAM
  -> TEA. (Some towers have a second valid first pull — PLANET also gives PLANT,
  STABLE also gives STALE, so the choice of WHICH letter to pull matters.)
- Controls: mouse click on a letter tile, or keys 1–7 to pull that letter, N for a
  hint, R to restart after game over. How-to panel is always on screen, plus a
  tower-progress strip (10 blocks) and a STREAK meter in the top bar.
- Screenshots (4, all real renders of the app in headless Chrome):
  1-cover (?shot=start — title + rules + first tower),
  2-play (?shot=play — mid-game, streak x2, good feedback),
  3-wobble (?shot=wobble — bad pull, red feedback, lost heart),
  4-win (?shot=end — YOU WIN + final score).
