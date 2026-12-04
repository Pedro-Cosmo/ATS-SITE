import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const codigo = await readFile(new URL("../publico/assets/js/lattes.js", import.meta.url), "utf8");
const { normalizarUrlLattes } = await import(`data:text/javascript;base64,${Buffer.from(codigo).toString("base64")}`);

test("normaliza links Lattes para HTTPS preservando zeros iniciais", () => {
  assert.equal(normalizarUrlLattes(" http://lattes.cnpq.br/0007458289123645 "), "https://lattes.cnpq.br/0007458289123645");
  assert.equal(normalizarUrlLattes("https://lattes.cnpq.br/9318111793089390/"), "https://lattes.cnpq.br/9318111793089390");
});

test("campo opcional aceita ausência de currículo", () => {
  for (const valor of [null, undefined, "", "  "]) assert.equal(normalizarUrlLattes(valor), "");
});

test("rejeita scripts, outros domínios e identificadores inválidos", () => {
  for (const valor of [
    "javascript:alert(1)",
    "https://lattes.cnpq.br.evil.test/9318111793089390",
    "https://evil.test/9318111793089390",
    "https://lattes.cnpq.br@evil.test/9318111793089390",
    "https://lattes.cnpq.br/123",
    "https://lattes.cnpq.br/9318111793089390?redirect=evil",
    "https://lattes.cnpq.br/93181117930893900",
  ]) assert.equal(normalizarUrlLattes(valor), "", valor);
});
