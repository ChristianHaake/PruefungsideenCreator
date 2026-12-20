#!/usr/bin/env node
/**
 * Prueft die Kontrastverhaeltnisse der Tokens aus src/styles/tokens.css.
 * Das Skript liest nur Dateien und veraendert nichts.
 * Aufruf: node scripts/contrast-check.mjs
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const css = readFileSync(join(root, 'src/styles/tokens.css'), 'utf8');

function parseTokens(source) {
  const tokens = {};
  for (const match of source.matchAll(/(--[a-z-]+):\s*([^;]+);/g)) {
    tokens[match[1]] = match[2].trim();
  }
  return tokens;
}

function tokensFor(selector) {
  const start = css.indexOf(selector);
  const end = css.indexOf('}', start);
  if (start < 0 || end < 0) throw new Error(`Token-Block fehlt: ${selector}`);
  return parseTokens(css.slice(start, end));
}

const light = tokensFor(':root {');
const dark = { ...light, ...tokensFor(":root:where(:not([data-theme='light']))") };

// Die manuelle Wahl (data-theme="dark") muss dieselben Werte tragen wie der
// System-Dunkelmodus; sonst laufen die beiden Wege sichtbar auseinander.
const manualDark = { ...light, ...tokensFor(":root:where([data-theme='dark'])") };
const drift = [];
for (const key of new Set([...Object.keys(dark), ...Object.keys(manualDark)])) {
  if (key.startsWith('--radius') || key.startsWith('--font') || key === '--shadow-soft') continue;
  if (dark[key] !== manualDark[key]) drift.push(`${key}: System ${dark[key]} / manuell ${manualDark[key]}`);
}

function parseColor(value) {
  const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    let raw = hex[1];
    if (raw.length === 3) raw = raw.split('').map((c) => c + c).join('');
    return [
      parseInt(raw.slice(0, 2), 16),
      parseInt(raw.slice(2, 4), 16),
      parseInt(raw.slice(4, 6), 16),
    ];
  }
  const rgb = value.match(/rgb\(\s*(\d+)\s+(\d+)\s+(\d+)/i);
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  return null;
}

function luminance(rgb) {
  const [r, g, b] = rgb.map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(foreground, background) {
  // Null-Guard vor luminance: parseColor kann null liefern, luminance
  // wuerde sonst mit einem TypeError statt "n/a" abstuerzen.
  const fg = parseColor(foreground);
  const bg = parseColor(background);
  if (fg === null || bg === null) return null;
  const a = luminance(fg);
  const b = luminance(bg);
  const lighter = Math.max(a, b);
  const darker = Math.min(a, b);
  return (lighter + 0.05) / (darker + 0.05);
}

const PAIRS = [
  ['Text auf Flaeche', '--text', '--surface', 4.5],
  ['Text auf Arbeitsflaeche', '--text', '--app-bg', 4.5],
  ['Text auf dezenter Flaeche', '--text', '--surface-subtle', 4.5],
  ['Text auf warmer Flaeche', '--text', '--surface-warm', 4.5],
  ['Gedaempfter Text auf Flaeche', '--text-muted', '--surface', 4.5],
  ['Gedaempfter Text auf Arbeitsflaeche', '--text-muted', '--app-bg', 4.5],
  ['Link auf Flaeche', '--link', '--surface', 4.5],
  ['Link auf Arbeitsflaeche', '--link', '--app-bg', 4.5],
  ['Akzenttext auf weicher Flaeche', '--accent-text', '--primary-soft', 4.5],
  ['Beschriftung auf Primaerflaeche', '--on-primary', '--primary', 4.5],
  ['Beschriftung auf Primaerflaeche (Hover)', '--on-primary', '--primary-hover', 4.5],
  ['Beschriftung auf Fehlerflaeche', '--on-danger', '--danger', 4.5],
  ['Beschriftung auf Textflaeche', '--on-inverse', '--text', 4.5],
  ['Marke auf Markenflaeche', '--on-brand', '--brand', 4.5],
  ['Erfolgsfarbe auf Flaeche', '--success', '--surface', 4.5],
  ['Warnfarbe auf Warnflaeche', '--warning', '--warning-soft', 4.5],
  ['Fehlerfarbe auf Fehlerflaeche', '--danger', '--danger-soft', 4.5],
  ['Fehlerfarbe auf Flaeche', '--danger', '--surface', 4.5],
  ['Primaerflaeche gegen Flaeche', '--primary', '--surface', 3],
  ['Fokusring gegen Flaeche', '--focus', '--surface', 3],
  ['Fokusring gegen Arbeitsflaeche', '--focus', '--app-bg', 3],
  ['Kontrollrand gegen Flaeche', '--control-border', '--surface', 3],
  ['Fokus-Innenlinie gegen Primaerflaeche', '--focus-halo', '--primary', 3],
  ['Fokus-Innenlinie gegen Fehlerflaeche', '--focus-halo', '--danger', 3],
  ['Akzenttext auf Flaeche', '--accent-text', '--surface', 4.5],
];

let failures = 0;
const rows = [];

for (const mode of ['light', 'dark']) {
  const tokens = mode === 'light' ? light : dark;
  for (const [label, fgToken, bgToken, threshold] of PAIRS) {
    const ratio = contrast(tokens[fgToken], tokens[bgToken]);
    if (ratio === null) {
      rows.push({ mode, label, ratio: 'n/a', threshold, ok: false });
      failures += 1;
      continue;
    }
    const ok = ratio >= threshold;
    if (!ok) failures += 1;
    rows.push({ mode, label, ratio: ratio.toFixed(ok ? 2 : 4), threshold, ok });
  }
}

let lastMode = '';
for (const row of rows) {
  if (row.mode !== lastMode) {
    console.log(`\n== ${row.mode === 'light' ? 'Light Mode' : 'Dark Mode'} ==`);
    lastMode = row.mode;
  }
  console.log(
    `${row.ok ? 'OK  ' : 'FAIL'}  ${row.label}: ${row.ratio}:1 (Schwelle ${row.threshold}:1)`,
  );
}

if (drift.length > 0) {
  console.log('\n== Abweichung System- gegen manuellen Dunkelmodus ==');
  for (const entry of drift) console.log(`FAIL  ${entry}`);
}

console.log(`\nSumme: ${rows.length} Pruefungen, ${failures + drift.length} Abweichungen.`);
process.exit(failures + drift.length > 0 ? 1 : 0);
