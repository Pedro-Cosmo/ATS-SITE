import test from "node:test";
import assert from "node:assert/strict";
import { normalizarDoi, obterLinkOficial, ordenarArtigos, reunirArtigos } from "../publico/assets/js/artigos.js";

test("artigos com link oficial ou DOI têm endereço de publicação", () => {
  assert.equal(normalizarDoi(" https://doi.org/10.32811/rspp-2026v9.44 "), "10.32811/rspp-2026v9.44");
  assert.equal(obterLinkOficial({ doi: "10.1000/exemplo#1" }), "https://doi.org/10.1000/exemplo%231");
  assert.equal(obterLinkOficial({ doi: "10.1000/teste", urlOficial: "https://revista.example/artigo" }), "https://revista.example/artigo");
  for (const urlOficial of ["javascript:alert(1)", "/artigo", "https://usuario:senha@revista.example/"]) {
    assert.equal(obterLinkOficial({ urlOficial }), "");
  }
});

test("catálogo combina fontes e substitui a versão local pelo registro editado", () => {
  const locais = [{ id: 1, ano: 2024, titulo: "Local" }, { id: 2, ano: 2025, titulo: "Legado" }];
  const registros = [
    { id: "1", ano: 2024, titulo: "Editado" },
    { id: "a", ano: 2026, data: "2026-08-22", titulo: "A" },
    { id: "b", ano: 2026, data: "2026-11-28", titulo: "B" },
  ];
  assert.deepEqual(reunirArtigos(registros, locais).sort(ordenarArtigos).map(({ titulo }) => titulo),
    ["B", "A", "Legado", "Editado"]);
});
