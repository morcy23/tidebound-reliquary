// Tidebound Reliquary — hand-in program for the make.fun roguelike
// deckbuilder bounty. Node standard library only, no network access.
// It stages the playable game and its screenshots in the output
// directory, then asks the vendored make.fun library to summarise
// them into dossier.json for the judges. Running it twice over the
// same repository produces byte-identical output.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

// Where this file lives is the repository root; the grader collects
// /output, while a local check can redirect with MAKEFUN_OUTPUT_DIR.
const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Stage the entry: game/ holds the offline static game (index.html
// at its root), screenshots/ holds the cover-first JPEG captures.
mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, "game"), join(outputDir, "game"), { recursive: true });
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  cpSync(join(repoRoot, "screenshots"), join(outputDir, "screenshots"), {
    recursive: true,
  });
}

// The bounty's scorer caps, as published in the kit: dossier text
// is trimmed to 160 KiB, at most four screenshots of 256 KiB each,
// and game/ may hold at most 993 entries totalling 48 MiB with no
// path longer than 1000 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log("Tidebound Reliquary: staged game/, screenshots/ and dossier.json");
} catch (err) {
  if (err instanceof DossierError) {
    // A refusal means the entry breaks a published cap; surface the
    // library's reason verbatim so it can be fixed before entering.
    console.error(`main.ts: dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
