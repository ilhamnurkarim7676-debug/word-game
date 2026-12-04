// Vowel Thief — bootstrap: build the game, bind input, paint the first screen.
import { WORDS } from "./words.js";
import { createGame } from "./game.js";
import { render, shakeTiles } from "./render.js";
import { bindInput } from "./input.js";

// Testing hook: ?word=COMPUTER forces every round to use that word, so a
// playthrough is deterministic. Normal play never passes it.
const params = new URLSearchParams(window.location.search);
const forcedWord = (params.get("word") || "").toUpperCase() || null;

const ctrl = createGame(WORDS, {
  forcedWord,
  onChange: (game) => render(game),
});
bindInput(ctrl, render, shakeTiles);
render(ctrl.game);

// Exposed for automated playthroughs: window.__game is the live state.
window.__game = ctrl.game;
window.__ctrl = ctrl;
