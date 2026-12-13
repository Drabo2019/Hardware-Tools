// Chaque traduction de mission doit suivre la structure du français : mêmes étapes, mêmes aides, mêmes options de quiz.
import { MISSIONS } from '../src/core/missions';
import { MISSIONS_L } from '../src/core/missionsL';
let bad = 0;
for (const [lang, all] of Object.entries(MISSIONS_L)) for (const m of MISSIONS) {
  const L = all[m.id]; const err = (s: string) => { bad++; console.log(`✗ ${lang}/${m.id}: ${s}`); };
  if (!L) { err('manquante'); continue; }
  if (L.steps.length !== m.steps.length) err(`${L.steps.length} étapes au lieu de ${m.steps.length}`);
  m.steps.forEach((s, i) => { if (!L.steps[i]?.[0]) err(`étape ${i + 1} sans texte`); if (!!s.help !== !!L.steps[i]?.[1]) err(`étape ${i + 1} : aide ${s.help ? 'manquante' : 'en trop'}`); });
  if (L.quiz.options.length !== m.quiz.options.length) err('options du quiz');
  if (!L.goal || !L.quiz.q || !L.quiz.why) err('texte vide');
}
if (bad) process.exit(1);
console.log('✓ missions pt/sw cohérentes avec le français');
