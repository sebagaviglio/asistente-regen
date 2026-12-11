// Oferta vigente (decisión del 13/11/2026): sin Diagnóstico Inicial con cobro aparte ni
// extracción a domicilio. La copia local del texto de voz (respaldo si no llegan los prompts
// del Worker) no puede ofrecerlo ni nombrar su precio.
// Correr con:  node --test test/oferta_vigente.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../src/interviewAgent.js', import.meta.url), 'utf8');

test('el respaldo local no menciona el precio del Diagnóstico ni la extracción', () => {
  assert.doesNotMatch(src, /299\.?999/);
  assert.doesNotMatch(src, /extracci[oó]n de biomarcadores/i);
});

test('el respaldo local no ofrece análisis a domicilio', () => {
  assert.doesNotMatch(src, /an[aá]lisis[^.\n]{0,40}a domicilio/i);
});

test('el respaldo local no propone el Diagnóstico Inicial como próximo paso', () => {
  assert.doesNotMatch(src, /(propon[eé]|ofrec[eé]|suger[ií]|recomend[aá])\w*[^.\n]{0,60}Diagn[oó]stico Inicial/i);
  assert.doesNotMatch(src, /Diagn[oó]stico Inicial,? \$?\d/i);
});

test('el respaldo local dice que no hay otros productos y qué hacer sin análisis', () => {
  assert.match(src, /no hay otros productos/i);
  assert.match(src, /an[aá]lisis que (la persona )?(ya )?tiene/i);
});
