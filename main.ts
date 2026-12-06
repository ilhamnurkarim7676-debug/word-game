// Vowel Thief — the hand-in program (Node 22, standard library only).
// Copies game/ and screenshots/ into the output directory and writes
// /output/dossier.json with buildDossier from vendor/makefun-game.ts.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");

const gameDir = join(repoRoot, "game");
const shotsDir = join(repoRoot, "screenshots");
if (!existsSync(gameDir)) throw new Error("game/ is missing from the repository");
if (!existsSync(shotsDir)) throw new Error("screenshots/ is missing from the repository");

// Clear only the entries INSIDE the output directory. The grader mounts
// /output itself (root-owned): removing, recreating or chmodding it fails.
if (!existsSync(outputDir)) mkdirSync(outputDir, { recursive: true });
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

cpSync(gameDir, join(outputDir, "game"), { recursive: true });
cpSync(shotsDir, join(outputDir, "screenshots"), { recursive: true });

// Copies keep the repository's read-only modes (0444/0555); make every
// copied file world-readable and every directory world-readable+enterable,
// as the grader reads /output as another user.
function chmodTree(path) {
  const st = statSync(path);
  chmodSync(path, st.isDirectory() ? 0o755 : 0o644);
  if (st.isDirectory()) for (const e of readdirSync(path)) chmodTree(join(path, e));
}
chmodTree(join(outputDir, "game"));
chmodTree(join(outputDir, "screenshots"));

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
// Written, not copied: give it the same world-readable mode as the copies,
// whatever the container's umask is — the scorer reads /output as another user.
chmodSync(join(outputDir, "dossier.json"), 0o644);

console.log(`handed in ${outputDir}: game/ + screenshots/ + dossier.json (${dossier.length} bytes)`);
