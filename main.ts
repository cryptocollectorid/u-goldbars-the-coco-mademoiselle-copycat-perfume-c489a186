// SPDX-License-Identifier: MIT
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

export const recipe = `Mademoiselle at Dawn

An original, beginner-friendly perfume inspired by Coco Mademoiselle's public notes — not a copy of its commercial formula.

Makes about 30 ml, roughly 18% fragrance oils.

Ingredients: 8 drops Sicilian orange oil, 10 drops bergamot oil, 12 drops May rose (or rose) oil, 8 drops jasmine oil, 4 drops lychee fragrance oil, 6 drops patchouli oil, 4 drops vetiver oil, 6 drops vanilla fragrance oil, 8 drops white musk fragrance oil, 25 ml perfumer's alcohol (or plain high-proof vodka), 2 ml distilled water, and optionally 1 ml glycerin.

Method: 1) Add base oils — patchouli, vetiver, vanilla, white musk — to a clean dark glass spray bottle. 2) Add rose, jasmine and lychee, then orange and bergamot. Swirl gently. 3) Pour in alcohol, glycerin if using, then distilled water. Cap and shake 30 seconds. 4) Macerate in a cool dark cupboard for 2-4 weeks, shaking gently every few days; scent rounds and softens over time. 5) Spray lightly on pulse points.

Safety: Patch-test on inner elbow and wait 24 hours. Keep total oils around 15-20% dilution; avoid eyes, broken skin, and use in pregnancy without advice. Bergamot can increase sun sensitivity, so avoid sun on sprayed skin.
`;

const requiredNotes = [
  "Sicilian orange",
  "bergamot",
  "May rose",
  "jasmine",
  "lychee",
  "patchouli",
  "vetiver",
  "vanilla",
  "white musk",
];

function validate(text: string): void {
  if (!text.trim()) throw new Error("Recipe is empty");
  const lower = text.toLowerCase();
  for (const note of requiredNotes) {
    if (!lower.includes(note.toLowerCase())) {
      throw new Error(`Recipe is missing key note: ${note}`);
    }
  }
  for (const required of ["macerate", "patch-test", "15-20%"]) {
    if (!lower.includes(required)) {
      throw new Error(`Recipe is missing: ${required}`);
    }
  }
}

async function writeEntry(text: string): Promise<string> {
  const candidates = ["/output/entry.txt", join(process.cwd(), "output", "entry.txt")];
  let lastError: unknown;
  for (const path of candidates) {
    try {
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, text, "utf8");
      const readBack = await readFile(path, "utf8");
      if (readBack !== text) throw new Error(`Read-back mismatch for ${path}`);
      return path;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("Could not write entry");
}

validate(recipe);
const wordCount = recipe.trim().split(/\s+/).length;
console.log(recipe);
const outputPath = await writeEntry(recipe);
console.log(`Wrote ${outputPath} (${wordCount} words)`);
