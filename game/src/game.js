// Vowel Thief — the game rules: rounds, scoring, the thief's vowel fee.
// One job: own the state and the rules. Rendering lives in render.js,
// input lives in input.js.
import { isVowel, pickWord } from "./words.js";

export const ROUNDS_PER_GAME = 5;
export const ROUND_SECONDS = 60;
export const VOWEL_FEE = 5; // points a revealed vowel costs
export const WRONG_VOWEL_PENALTY = 5;
export const WRONG_WORD_PENALTY = 15;
export const ROUND_WIN_BASE = 100;
export const CLEAN_STEAL_BONUS = 50;

/**
 * A fresh game. `wordList` is the WORDS array; `forcedWord` (testing only)
 * makes every round use the same word, so a playthrough is deterministic.
 */
export function createGame(wordList, options = {}) {
  const forcedWord = options.forcedWord || null;
  const game = {
    phase: "start", // start | play | end
    round: 0,
    score: 0,
    word: null,
    revealed: new Set(), // vowels the player paid to reveal
    guessedVowels: new Set(), // vowels already tried (right or wrong)
    timeLeft: ROUND_SECONDS,
    message: "",
    messageKind: "info",
    results: [], // one per finished round: { word, won, clean, points }
    usedWords: new Set(),
    _timer: null,
    _onChange: options.onChange || (() => {}),
  };

  function notify() {
    game._onChange(game);
  }

  function dealRound() {
    const entry = forcedWord
      ? wordList.find((e) => e.w === forcedWord) || pickWord(game.usedWords)
      : pickWord(game.usedWords);
    game.word = entry;
    game.usedWords.add(entry.w);
    game.revealed = new Set();
    game.guessedVowels = new Set();
    game.timeLeft = ROUND_SECONDS;
    game.message = "Consonants are free. Vowels cost 5 points each.";
    game.messageKind = "info";
    game.round += 1;
  }

  function startTimer() {
    stopTimer();
    game._timer = setInterval(() => {
      if (game.phase !== "play") return;
      game.timeLeft -= 1;
      if (game.timeLeft <= 0) {
        game.timeLeft = 0;
        endRound(false, "Time up! The thief kept the word.");
      }
      notify();
    }, 1000);
  }

  function stopTimer() {
    if (game._timer) {
      clearInterval(game._timer);
      game._timer = null;
    }
  }

  /** Points a round win is worth right now, before the result is banked. */
  function roundWinPoints() {
    const revealedCount = game.revealed.size;
    let points = ROUND_WIN_BASE + game.timeLeft - VOWEL_FEE * revealedCount;
    if (revealedCount === 0) points += CLEAN_STEAL_BONUS;
    return Math.max(0, points);
  }

  function endRound(won, message) {
    stopTimer();
    const points = won ? roundWinPoints() : 0;
    game.results.push({
      word: game.word.w,
      won,
      clean: won && game.revealed.size === 0,
      points,
    });
    if (won) game.score += points;
    game.message = message;
    game.messageKind = won ? "good" : "bad";
    notify();
    setTimeout(() => {
      if (game.round >= ROUNDS_PER_GAME) {
        game.phase = "end";
        game.message = "";
      } else {
        dealRound();
        startTimer();
      }
      notify();
    }, 1600);
  }

  /** Guess one vowel. Returns { ok, correct } — ok false when not playable. */
  function revealVowel(letter) {
    letter = String(letter || "").toUpperCase();
    if (game.phase !== "play" || !isVowel(letter)) return { ok: false, correct: false };
    if (game.guessedVowels.has(letter)) return { ok: false, correct: false };
    game.guessedVowels.add(letter);
    if (game.word.w.includes(letter)) {
      game.revealed.add(letter);
      game.message = `"${letter}" is in the word — the thief takes ${VOWEL_FEE} points.`;
      game.messageKind = "good";
      notify();
      return { ok: true, correct: true };
    }
    game.score = Math.max(0, game.score - WRONG_VOWEL_PENALTY);
    game.message = `No "${letter}" here. −${WRONG_VOWEL_PENALTY} points.`;
    game.messageKind = "bad";
    notify();
    return { ok: true, correct: false };
  }

  /** Guess the whole word. Returns { ok, correct }. */
  function guessWord(text) {
    const guess = String(text || "").trim().toUpperCase();
    if (game.phase !== "play" || guess.length === 0) return { ok: false, correct: false };
    if (guess === game.word.w) {
      const clean = game.revealed.size === 0;
      const points = roundWinPoints();
      endRound(
        true,
        clean
          ? `CLEAN STEAL! +${points} points — not one vowel bought.`
          : `Got it! +${points} points.`
      );
      return { ok: true, correct: true };
    }
    game.score = Math.max(0, game.score - WRONG_WORD_PENALTY);
    game.message = `"${guess}" is not the word. −${WRONG_WORD_PENALTY} points.`;
    game.messageKind = "bad";
    notify();
    return { ok: true, correct: false };
  }

  function start() {
    game.phase = "play";
    game.round = 0;
    game.score = 0;
    game.results = [];
    game.usedWords = new Set();
    dealRound();
    startTimer();
    notify();
  }

  function playAgain() {
    stopTimer();
    start();
  }

  return { game, start, playAgain, revealVowel, guessWord, roundWinPoints, stopTimer };
}

/** The word as the player sees it: consonants shown, hidden vowels as null. */
export function visibleTiles(game) {
  return [...game.word.w].map((ch) => {
    if (!isVowel(ch)) return { letter: ch, kind: "free" };
    if (game.revealed.has(ch)) return { letter: ch, kind: "revealed" };
    return { letter: null, kind: "blank" };
  });
}

/** How many rounds the player has won so far. */
export function roundsWon(game) {
  return game.results.filter((r) => r.won).length;
}

/** How many of the wins were clean steals (no vowel bought). */
export function cleanSteals(game) {
  return game.results.filter((r) => r.clean).length;
}
