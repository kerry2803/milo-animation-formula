// Scene-Locked: The Milo Animation Formula — deterministic, no input,
// no network, no dependencies. Writes the full formula to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "MILO — SCENE-LOCKED FORMULA. 1) CHARACTER: Midjourney v7 sheet, --seed 7: Milo, orange tabby kitten, cream belly, white chest, amber eyes, pink nose, dark-tipped tail. Paste that description verbatim in every scene prompt, same proportions, same reference image. 2) SCENES, prompt=[LOCK]+action+place+light+camera, Kling 2.1, 24fps, 9:16, 5s/clip, CFG 7, motion 5: S1 rainy street, wide, Milo under awning on wet cobblestones; S2 dark alley, close-up, finds brass lantern; S3 medium, lantern ignites, amber glow on wet fur; S4 tracking, carries lantern through rain; S5 slow push-in, home at dawn, lantern still glowing. 3) SOUND, identical every scene: rain -12dB, lantern hum 220Hz -24dB, piano 60bpm, warm female narrator, slow. 4) FINISH: DaVinci, one LUT, teal-blue rain/amber lantern, soft rim light, shallow depth; Audacity mix -14 LUFS. QC each cut: same cat, same hum, same glow; re-render any drift.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
