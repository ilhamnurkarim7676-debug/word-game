// Vowel Thief — input: keyboard letters, Enter to submit, mouse on buttons.
// One job: turn key presses and clicks into game actions. Rules live in game.js.
import { isVowel } from "./words.js";

/**
 * Wire the page controls to a game controller.
 * `ctrl` is the object createGame returns; `render` repaints after actions.
 */
export function bindInput(ctrl, render, shakeTiles) {
  const guessInput = document.getElementById("guess-input");

  function submitWord() {
    const text = guessInput.value;
    if (!text.trim()) return;
    const result = ctrl.guessWord(text);
    if (!result.ok) return;
    guessInput.value = "";
    if (!result.correct) shakeTiles();
    render(ctrl.game);
  }

  document.getElementById("btn-start").addEventListener("click", () => {
    ctrl.start();
    render(ctrl.game);
  });

  document.getElementById("btn-again").addEventListener("click", () => {
    ctrl.playAgain();
    render(ctrl.game);
  });

  document.getElementById("btn-guess").addEventListener("click", submitWord);

  document.getElementById("btn-ransom").addEventListener("click", () => {
    if (ctrl.ransomTime().ok) render(ctrl.game);
  });

  document.getElementById("btn-fifty").addEventListener("click", () => {
    if (ctrl.fiftyFifty().ok) render(ctrl.game);
  });

  for (const btn of document.querySelectorAll(".vowel-btn")) {
    btn.addEventListener("click", () => {
      const result = ctrl.revealVowel(btn.dataset.vowel);
      if (!result.ok) return;
      if (!result.correct) shakeTiles();
      render(ctrl.game);
    });
  }

  // Keyboard: a vowel key guesses that vowel; Enter submits the word box.
  // Letters typed while the guess box is focused go into the box instead.
  document.addEventListener("keydown", (event) => {
    if (ctrl.game.phase !== "play") return;
    const key = event.key.toUpperCase();
    if (event.key === "Enter") {
      if (document.activeElement === guessInput) submitWord();
      return;
    }
    if (document.activeElement === guessInput) return;
    if (key === "R") {
      if (ctrl.ransomTime().ok) render(ctrl.game);
      return;
    }
    if (key === "F") {
      if (ctrl.fiftyFifty().ok) render(ctrl.game);
      return;
    }
    if (key.length === 1 && isVowel(key)) {
      const result = ctrl.revealVowel(key);
      if (!result.ok) return;
      if (!result.correct) shakeTiles();
      render(ctrl.game);
    }
  });

  guessInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") submitWord();
    event.stopPropagation();
  });
}
