// Vowel Thief — the game rules: rounds, scoring, the thief's vowel fee.
// One job: own the state and the rules. Rendering lives in render.js,
// input lives in input.js.
import { isVowel, pickWord } from "./words.js";

export const ROUNDS_PER_GAME = 5;
export const ROUND_SECONDS = 60;
export const ROUND_TIME_STEP = 5; // each later round is this many seconds shorter
export const VOWEL_FEE = 5; // points a revealed vowel costs (taken from round winnings)
export const WRONG_VOWEL_PENALTY = 5;
export const WRONG_WORD_PENALTY = 15;
export const ROUND_WIN_BASE = 100;
export const CLEAN_STEAL_BONUS = 50;
export const RANSOM_TIME_COST = 20; // points to buy extra time, once a round
export const RANSOM_TIME_SECONDS = 20;
export const FIFTY_FIFTY_COST = 10; // points to rule out two wrong vowels, once a round
export const STREAK_STEP = 0.25; // each consecutive win adds +25% to round winnings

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
    streak: 0, // consecutive rounds won — drives the streak multiplier
    bestStreak: 0, // longest win streak this game (shown on the end screen)
    word: null,
    revealed: new Set(), // vowels the player paid to reveal
    guessedVowels: new Set(), // vowels already tried (right or wrong)
    eliminated: new Set(), // vowels the 50-50 deal ruled out this round
    ransomUsed: false, // the thief's deals are once per round each
    fiftyUsed: false,
    roundSeconds: ROUND_SECONDS, // this round's clock (shrinks each round)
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
    game.eliminated = new Set();
    game.ransomUsed = false;
    game.fiftyUsed = false;
    // Escalation: round 1 gets 60s, round 2 gets 55s, then 50s, 45s, 40s.
    game.roundSeconds = ROUND_SECONDS - ROUND_TIME_STEP * game.round;
    game.timeLeft = game.roundSeconds;
    game.message = `Round ${game.round + 1}: ${game.roundSeconds}s on the clock. Consonants are free. Vowels cost ${VOWEL_FEE} points each.`;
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

  /** Streak multiplier on round winnings: 1 + 25% per consecutive win. */
  function streakMultiplier() {
    return 1 + STREAK_STEP * game.streak;
  }

  /** Points a round win is worth right now, before the result is banked. */
  function roundWinPoints() {
    const revealedCount = game.revealed.size;
    let points = ROUND_WIN_BASE + game.timeLeft - VOWEL_FEE * revealedCount;
    if (revealedCount === 0) points += CLEAN_STEAL_BONUS;
    return Math.max(0, Math.round(points * streakMultiplier()));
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
    if (won) {
      game.score += points;
      game.streak += 1;
      game.bestStreak = Math.max(game.bestStreak, game.streak);
    } else {
      game.streak = 0;
    }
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
    if (game.guessedVowels.has(letter) || game.eliminated.has(letter)) {
      return { ok: false, correct: false };
    }
    game.guessedVowels.add(letter);
    if (game.word.w.includes(letter)) {
      game.revealed.add(letter);
      // The fee is NOT taken now: it comes off the round winnings at the end.
      game.message = `"${letter}" is in the word — ${VOWEL_FEE} pts comes off your round winnings.`;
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

  /**
   * RANSOM — the thief's first deal (once a round): pay points to buy time.
   * Costs RANSOM_TIME_COST points now, adds RANSOM_TIME_SECONDS to the clock.
   * Returns { ok } — ok false when not playable or already used this round.
   */
  function ransomTime() {
    if (game.phase !== "play" || game.ransomUsed) return { ok: false };
    game.ransomUsed = true;
    game.score = Math.max(0, game.score - RANSOM_TIME_COST);
    game.timeLeft += RANSOM_TIME_SECONDS;
    game.message = `Ransom paid: −${RANSOM_TIME_COST} pts, +${RANSOM_TIME_SECONDS}s on the clock.`;
    game.messageKind = "info";
    notify();
    return { ok: true };
  }

  /**
   * 50-50 — the thief's second deal (once a round): pay points and the thief
   * crosses out two vowels that are NOT in the word. Returns { ok, ruledOut }.
   */
  function fiftyFifty() {
    if (game.phase !== "play" || game.fiftyUsed) return { ok: false, ruledOut: [] };
    const wrong = ["A", "E", "I", "O", "U"].filter(
      (v) => !game.word.w.includes(v) && !game.guessedVowels.has(v) && !game.eliminated.has(v)
    );
    if (wrong.length < 2) return { ok: false, ruledOut: [] };
    game.fiftyUsed = true;
    game.score = Math.max(0, game.score - FIFTY_FIFTY_COST);
    const ruledOut = [];
    while (ruledOut.length < 2) {
      const pick = wrong.splice(Math.floor(Math.random() * wrong.length), 1)[0];
      ruledOut.push(pick);
      game.eliminated.add(pick);
    }
    game.message = `50-50: "${ruledOut[0]}" and "${ruledOut[1]}" are NOT in the word. −${FIFTY_FIFTY_COST} pts.`;
    game.messageKind = "info";
    notify();
    return { ok: true, ruledOut };
  }

  function start() {
    game.phase = "play";
    game.round = 0;
    game.score = 0;
    game.streak = 0;
    game.bestStreak = 0;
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

  return { game, start, playAgain, revealVowel, guessWord, ransomTime, fiftyFifty, roundWinPoints, streakMultiplier, stopTimer };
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
