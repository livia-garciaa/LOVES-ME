// Verificações de estrutura: não substituem os testes no navegador.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const { resolve } = require('node:path');
const { Script } = require('node:vm');

const raiz = resolve(__dirname, '..');
const html = readFileSync(resolve(raiz, 'index.html'), 'utf8');

// Ignora links externos e âncoras; confere somente recursos do repositório.
const recursos = [...html.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)]
  .map(([, url]) => url)
  .filter(url => !/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(url))
  .map(url => decodeURIComponent(url.split(/[?#]/)[0]))
  .filter(Boolean);

test('HTML referencia arquivos locais existentes', () => {
  assert.ok(recursos.length > 0);
  for (const arquivo of recursos) {
    assert.ok(existsSync(resolve(raiz, arquivo)), `Arquivo ausente: ${arquivo}`);
  }
});

test('Identificadores HTML não se repetem', () => {
  const ids = [...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)]
    .map(([, id]) => id);
  assert.equal(new Set(ids).size, ids.length, 'Existem IDs duplicados');
});

test('Scripts locais têm sintaxe JavaScript válida', () => {
  const scripts = recursos.filter(arquivo => arquivo.endsWith('.js'));
  assert.ok(scripts.length > 0);
  for (const arquivo of scripts) {
    const codigo = readFileSync(resolve(raiz, arquivo), 'utf8');
    assert.doesNotThrow(() => new Script(codigo, { filename: arquivo }));
  }
});
