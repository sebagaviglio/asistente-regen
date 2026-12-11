// Términos y Condiciones vigentes (decisión del 13/11/2026): sin Diagnóstico inicial ni
// extracción a domicilio. La numeración de cada sección tiene que quedar corrida y sin huecos.
// Correr con:  node --test test/terminos_vigentes.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { TERMS_SECTIONS, TERMS_VERSION } from '../src/termsText.js';

const all = TERMS_SECTIONS.flatMap((s) => s.paragraphs).join('\n');

test('los términos no mencionan el Diagnóstico inicial ni la extracción a domicilio', () => {
  assert.doesNotMatch(all, /Diagn[oó]stico inicial/i);
  assert.doesNotMatch(all, /extracci[oó]n/i);
  assert.doesNotMatch(all, /a domicilio/i);
});

test('la numeración de cada sección es corrida, sin huecos', () => {
  for (const [i, sec] of TERMS_SECTIONS.entries()) {
    const nums = sec.paragraphs.map((p) => p.match(/^(\d+)\.(\d+)\./)).map((m) => [Number(m[1]), Number(m[2])]);
    nums.forEach(([major, minor], k) => {
      assert.equal(major, i + 1, `sección ${i + 1}: el punto ${k + 1} dice ${major}.${minor}`);
      assert.equal(minor, k + 1, `sección ${i + 1}: falta el punto ${i + 1}.${k + 1} (dice ${major}.${minor})`);
    });
  }
});

test('la versión cambió: quien aceptó los términos viejos vuelve a aceptar', () => {
  assert.equal(TERMS_VERSION, '2026-12-v2-borrador');
});
