/* Word Jenga — rules, scoring and screens.
   One job: run the game. The word list and towers live in words.js. */
'use strict';

const $ = (id) => document.getElementById(id);
const scoreEl = $('score');
const livesEl = $('lives');
const towerNumEl = $('towerNum');
const towerNameEl = $('towerName');
const stackEl = $('towerStack');
const wordRowEl = $('wordRow');
const messageEl = $('message');
const overlayEl = $('overlay');

const START_LIVES = 3;
const CLEAR_BONUS = 50;
const POINTS_PER_LETTER = 10;

const state = {
  towerIndex: 0,
  word: '',
  pulled: [],      // words already pulled on this tower, top first
  score: 0,
  lives: START_LIVES,
  over: false,
  won: false
};

function hearts(n) { return '\u2764'.repeat(n) + '\u00B7'.repeat(START_LIVES - n); }

function render() {
  scoreEl.textContent = state.score;
  livesEl.textContent = hearts(Math.max(0, state.lives));
  towerNumEl.textContent = (Math.min(state.towerIndex + 1, TOWERS.length)) + ' / ' + TOWERS.length;
  const tower = TOWERS[state.towerIndex];
  towerNameEl.textContent = 'Tower ' + (state.towerIndex + 1) + ': ' + tower.start;
  stackEl.innerHTML = '';
  state.pulled.forEach((w) => {
    const li = document.createElement('li');
    li.textContent = w;
    stackEl.appendChild(li);
  });
  wordRowEl.innerHTML = '';
  state.word.split('').forEach((ch, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tile';
    btn.textContent = ch;
    const num = document.createElement('span');
    num.className = 'num';
    num.textContent = String(i + 1);
    btn.appendChild(num);
    btn.addEventListener('click', () => pullLetter(i));
    wordRowEl.appendChild(btn);
  });
}

function say(text, kind) {
  messageEl.textContent = text;
  messageEl.className = 'message' + (kind ? ' ' + kind : '');
}

function startTower(index) {
  state.towerIndex = index;
  state.word = TOWERS[index].start;
  state.pulled = [];
  render();
}

function newGame() {
  state.score = 0;
  state.lives = START_LIVES;
  state.over = false;
  state.won = false;
  overlayEl.classList.add('hidden');
  startTower(0);
  say('Tower 1: pull a letter out of PLANET — if what is left is a word, you score!');
}

function pullLetter(index) {
  if (state.over) return;
  const word = state.word;
  const pulled = word[index];
  const rest = word.slice(0, index) + word.slice(index + 1);
  if (WORDS.has(rest)) {
    state.pulled.unshift(word);
    state.word = rest;
    const gained = POINTS_PER_LETTER * rest.length;
    state.score += gained;
    say(rest + ' is a word! Pulled ' + pulled + ' — +' + gained + ' points.', 'good');
    if (rest.length <= 3) {
      state.score += CLEAR_BONUS;
      say(rest + ' is a word! Tower cleared — +' + CLEAR_BONUS + ' bonus!', 'good');
      if (state.towerIndex + 1 >= TOWERS.length) {
        endGame(true);
      } else {
        setTimeout(() => { if (!state.over) startTower(state.towerIndex + 1); }, 900);
      }
    }
  } else {
    state.lives -= 1;
    say(rest + ' is NOT a word — the tower wobbles! ' + state.lives + (state.lives === 1 ? ' life' : ' lives') + ' left.', 'bad');
    const tiles = wordRowEl.children;
    if (tiles[index]) tiles[index].classList.add('pulled');
    if (state.lives <= 0) endGame(false);
  }
  render();
}

function showHint() {
  if (state.over) return;
  const tower = TOWERS[state.towerIndex];
  const next = tower.hint.find((w) => w.length === state.word.length - 1 && WORDS.has(w));
  if (next) {
    const missing = state.word.split('').find((ch, i) => state.word.slice(0, i) + state.word.slice(i + 1) === next);
    say('Hint: pull the letter ' + missing + ' to make ' + next + '.');
  } else {
    say('Hint: any pull that leaves a real word works — look for a shorter word hiding inside.');
  }
}

function endGame(won) {
  state.over = true;
  state.won = won;
  $('overTitle').textContent = won ? 'YOU WIN!' : 'GAME OVER';
  $('overText').textContent = won
    ? 'You pulled every tower down to a 3-letter word without breaking one. A true Word Jenga master!'
    : 'The tower toppled. You cleared ' + state.towerIndex + ' of ' + TOWERS.length + ' towers. Try again — the chains are waiting.';
  $('overScore').textContent = state.score;
  overlayEl.classList.remove('hidden');
}

$('hintBtn').addEventListener('click', showHint);
$('newBtn').addEventListener('click', newGame);
$('againBtn').addEventListener('click', newGame);

document.addEventListener('keydown', (event) => {
  if (event.key >= '1' && event.key <= '9') {
    const i = Number(event.key) - 1;
    if (i < state.word.length) pullLetter(i);
  } else if (event.key === 'n' || event.key === 'N') {
    showHint();
  } else if (event.key === 'r' || event.key === 'R') {
    if (state.over) newGame();
  }
});

/* Screenshot states: real renders of the same app, preset by ?shot= so the
   cover and the other shots show different real moments of play. */
function applyShot(shot) {
  if (shot === 'play') {
    // Mid-game: tower 4 half pulled down, score on the board, good feedback.
    state.score = 120;
    state.lives = 2;
    state.towerIndex = 3;
    state.word = 'CATER';
    state.pulled = ['COASTER', 'CASTER'];
    render();
    say('CATER is a word! Pulled S — +50 points.', 'good');
  } else if (shot === 'end') {
    // End of a game: all towers cleared, win screen with the final score.
    state.score = 480;
    state.lives = 1;
    state.towerIndex = 5;
    state.word = 'TEA';
    state.pulled = ['STREAM', 'STEAM', 'TEAM'];
    render();
    endGame(true);
  } else {
    // start: fresh game, rules visible, first tower untouched.
    newGame();
  }
}

applyShot(new URLSearchParams(window.location.search).get('shot') || 'start');
