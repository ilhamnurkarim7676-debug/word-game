// Vowel Thief — rendering: screens, word tiles, HUD, feedback, end screen.
// One job: turn game state into what the player sees. Rules live in game.js.
import {
  ROUNDS_PER_GAME,
  ROUND_SECONDS,
  RANSOM_TIME_COST,
  RANSOM_TIME_SECONDS,
  FIFTY_FIFTY_COST,
  visibleTiles,
  roundsWon,
  cleanSteals,
} from "./game.js";

const $ = (id) => document.getElementById(id);

/** Streak multiplier as the player sees it: x1, x1.25, x1.5 … */
function streakLabel(game) {
  const mult = 1 + 0.25 * game.streak;
  return `x${Number.isInteger(mult) ? mult : mult.toFixed(2)}`;
}

function showScreen(name) {
  for (const screen of ["screen-start", "screen-play", "screen-end"]) {
    $(screen).classList.toggle("hidden", screen !== `screen-${name}`);
  }
}

/** Draw the word tiles: free consonants, revealed vowels, blank vowels. */
function renderTiles(game) {
  const box = $("word-tiles");
  box.innerHTML = "";
  for (const tile of visibleTiles(game)) {
    const el = document.createElement("div");
    el.className = `tile ${tile.kind}`;
    el.textContent = tile.letter || "";
    box.appendChild(el);
  }
}

/** Enable only the vowels the player has not tried yet (or ruled out). */
function renderVowelButtons(game) {
  for (const btn of document.querySelectorAll(".vowel-btn")) {
    const v = btn.dataset.vowel;
    btn.disabled =
      game.phase !== "play" || game.guessedVowels.has(v) || game.eliminated.has(v);
    btn.classList.toggle("eliminated", game.eliminated.has(v));
  }
}

/** Enable the thief's deals only while they are still unused this round. */
function renderDeals(game) {
  const ransom = $("btn-ransom");
  const fifty = $("btn-fifty");
  ransom.disabled = game.phase !== "play" || game.ransomUsed;
  fifty.disabled = game.phase !== "play" || game.fiftyUsed;
  ransom.textContent = game.ransomUsed
    ? "RANSOM USED"
    : `RANSOM +${RANSOM_TIME_SECONDS}s (−${RANSOM_TIME_COST} pts)`;
  fifty.textContent = game.fiftyUsed
    ? "50-50 USED"
    : `50-50 RULE OUT 2 VOWELS (−${FIFTY_FIFTY_COST} pts)`;
}

/** Render the whole play screen from the current state. */
export function renderPlay(game) {
  showScreen("play");
  $("hud-round").textContent = `${game.round}/${ROUNDS_PER_GAME}`;
  $("hud-score").textContent = String(game.score);
  $("hud-streak").textContent = streakLabel(game);
  $("hud-time").textContent = `${game.timeLeft}/${game.roundSeconds || ROUND_SECONDS}`;
  const fill = $("timer-fill");
  fill.style.width = `${(game.timeLeft / (game.roundSeconds || ROUND_SECONDS)) * 100}%`;
  fill.classList.toggle("low", game.timeLeft <= 10);
  $("clue-cat").textContent = game.word.cat;
  $("clue-text").textContent = game.word.clue;
  renderTiles(game);
  renderVowelButtons(game);
  renderDeals(game);
  const feedback = $("feedback");
  feedback.textContent = game.message;
  feedback.className = `feedback ${game.messageKind}`;
  const input = $("guess-input");
  if (document.activeElement !== input) input.value = "";
}

/** Render the end screen: final score, stats, the words played. */
export function renderEnd(game) {
  showScreen("end");
  const won = roundsWon(game);
  const cleans = cleanSteals(game);
  $("end-title").textContent =
    won === ROUNDS_PER_GAME ? "MASTER THIEF!" : won >= 3 ? "CASE CLOSED" : "THE THIEF ESCAPED";
  $("end-score").textContent = String(game.score);
  $("end-stats").innerHTML = [
    ["ROUNDS WON", `${won}/${ROUNDS_PER_GAME}`],
    ["CLEAN STEALS", String(cleans)],
    ["BEST STREAK", `x${game.bestStreak}`],
    ["BEST ROUND", `${Math.max(0, ...game.results.map((r) => r.points))} pts`],
  ]
    .map(([label, value]) => `<div class="stat">${label}<b>${value}</b></div>`)
    .join("");
  $("end-words").innerHTML =
    "Words this game: " +
    game.results
      .map((r) => `<b>${r.word}</b> ${r.won ? (r.clean ? "— clean steal" : `— +${r.points}`) : "— lost"}`)
      .join(" &nbsp;·&nbsp; ");
}

/** Render whatever phase the game is in. */
export function render(game) {
  if (game.phase === "play") renderPlay(game);
  else if (game.phase === "end") renderEnd(game);
  else showScreen("start");
}

/** Flash a tile row red when a guess is wrong (a tiny shake). */
export function shakeTiles() {
  const box = $("word-tiles");
  box.classList.remove("wrong");
  void box.offsetWidth;
  box.classList.add("wrong");
}
