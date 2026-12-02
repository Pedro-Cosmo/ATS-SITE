import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { montarSitemap, urlNoticia } from "../scripts/gerar-sitemap.mjs";

const publico = new URL("../publico/", import.meta.url);
const ler = (arquivo) => readFile(new URL(arquivo, publico), "utf8");
const dominio = "https://geesfar-ufrj.com.br";

test("páginas públicas têm metadados únicos e sitemap respeita noindex", async () => {
  const sitemap = await ler("sitemap.xml");
  const arquivos = ["index.html", ...(await readdir(new URL("pages/", publico))).filter((nome) => nome.endsWith(".html")).map((nome) => `pages/${nome}`)];
  const titulos = new Set();
  for (const arquivo of arquivos) {
    const html = await ler(arquivo);
    const restrita = /pages\/(admin(?:-.*)?|login)\.html$/.test(arquivo);
    const vazia = /pages\/(marketing|editais|producoes-cientificas|cursos-e-protocolos)\.html$/.test(arquivo);
    const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1];
    assert.ok(robots, arquivo);
    if (restrita || vazia) {
      assert.match(robots, /noindex/, arquivo);
      assert.ok(!sitemap.includes(`${dominio}/${arquivo}`), arquivo);
    }
    if (restrita) continue;
    const titulo = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.match(titulo, /GEESFAR\/NATS UFRJ-Macaé/, arquivo);
    assert.ok(!titulos.has(titulo), `Título repetido: ${arquivo}`);
    titulos.add(titulo);
    const descricoes = [...html.matchAll(/<meta name="description" content="([^"]+)"/g)];
    assert.equal(descricoes.length, 1, arquivo);
    assert.ok(descricoes[0][1].length <= 150, arquivo);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (arquivo.endsWith("-template.html")) {
      assert.equal(canonical, undefined, "Templates não devem compartilhar canonical genérico");
    } else {
      assert.equal(canonical, arquivo === "index.html" ? `${dominio}/` : `${dominio}/${arquivo}`);
      if (!vazia) assert.ok(sitemap.includes(`<loc>${canonical}</loc>`), arquivo);
    }
  }
  assert.match(await ler("index.html"), /google-site-verification" content="TSkMpWonpbIIu98R1LPs0KTLWmIuowCpJIDpdDykmIM"/);
  assert.equal(await ler("robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${dominio}/sitemap.xml\n`);
});

test("sitemap escapa XML, remove duplicatas e mantém identificadores das notícias", () => {
  const url = urlNoticia({ id: "uuid", slug: "notícia & saúde" });
  assert.equal(url, `${dominio}/pages/noticias-template.html?id=not%C3%ADcia%20%26%20sa%C3%BAde`);
  assert.equal(urlNoticia({ id: "uuid", dados: { id: "legado" } }), `${dominio}/pages/noticias-template.html?id=legado`);
  assert.throws(() => urlNoticia({}), /sem identificador/);
  const xml = montarSitemap([`${url}&teste=1`, `${url}&teste=1`]);
  assert.equal((xml.match(/<url>/g) || []).length, 1);
  assert.match(xml, /&amp;teste=1/);
});

test("conteúdo dinâmico atualiza metadados e conteúdo ausente recebe noindex", async () => {
  const elementos = [];
  const documento = {
    title: "",
    createElement: () => ({ remove() { elementos.splice(elementos.indexOf(this), 1); } }),
    head: {
      appendChild: (elemento) => elementos.push(elemento),
      querySelector: (seletor) => elementos.find((elemento) => seletor === 'link[rel="canonical"]' ? elemento.rel === "canonical" : seletor === `meta[name="${elemento.name}"]`) || null,
    },
  };
  globalThis.document = documento;
  try {
    const codigo = await ler("assets/js/seo-conteudo.js");
    const seo = await import(`data:text/javascript;base64,${Buffer.from(codigo).toString("base64")}`);
    seo.atualizarSeoConteudo({ id: "saúde", titulo: "Pesquisa", descricaoCurta: "Texto ".repeat(40) }, "/pages/noticias-template.html");
    assert.match(documento.title, /Pesquisa \| GEESFAR\/NATS/);
    assert.ok(elementos.find((e) => e.name === "description").content.length <= 150);
    assert.equal(elementos.find((e) => e.rel === "canonical").href, `${dominio}/pages/noticias-template.html?id=sa%C3%BAde`);
    seo.atualizarSeoConteudo({ id: "outra", titulo: "Outra" }, "/pages/noticias-template.html");
    assert.equal(elementos.filter((e) => e.rel === "canonical").length, 1);
    seo.impedirIndexacaoConteudo();
    assert.equal(elementos.find((e) => e.name === "robots").content, "noindex, follow");
    assert.equal(elementos.find((e) => e.rel === "canonical"), undefined);
  } finally {
    delete globalThis.document;
  }
});
