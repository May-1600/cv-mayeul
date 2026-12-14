// Garde le contenu public du portfolio aligné sur le CV de référence.
// Chaque règle vient d'une correction de Mayeul : elle devient un contrôle.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const racine = new URL("..", import.meta.url).pathname;
const fichiersPublics = [
  "data/cv-data.ts",
  "app/layout.tsx",
  ...readdirSync(join(racine, "components")).map((f) => `components/${f}`),
];
const contenu = fichiersPublics
  .map((f) => readFileSync(join(racine, f), "utf8"))
  .join("\n");

const interdits = [
  ["Orange Business", "écrire « Orange » (correction du 27/10/2026)"],
  ["IA-Opti", "IA-Opti n'est plus présenté (décision du 14/12/2026)"],
  ["ESSEC Ventures", "lié à IA-Opti, retiré avec lui"],
  ["Restaurant du Golf", "projet retiré (décision du 14/12/2026)"],
  ["restaurantdugolf", "lien mort, projet retiré"],
  ["jarvis-vocal", "dépôt pas à jour, pas mis en avant (14/12/2026)"],
  ["3 000+", "chiffre non établi, travaux internes Orange non publiés"],
  ["5 projets", "décompte qui ne correspond plus au contenu"],
];

for (const [terme, raison] of interdits) {
  test(`le portfolio ne contient pas « ${terme} »`, () => {
    assert.ok(!contenu.includes(terme), `« ${terme} » trouvé : ${raison}`);
  });
}

test("le portfolio présente TBES, l'expérience principale du CV", () => {
  assert.ok(contenu.includes("TBES"));
});

test("le portfolio reprend le chiffre du CV : plus de 300 collaborateurs", () => {
  assert.ok(contenu.includes("300"));
  assert.ok(!/50\+ collaborateurs/.test(contenu));
});
