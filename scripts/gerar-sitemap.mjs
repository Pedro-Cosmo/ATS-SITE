import { readFile, readdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const publico = new URL("../publico/", import.meta.url);
const dominio = "https://geesfar-ufrj.com.br";
const ler = async (caminho) => (await readFile(new URL(caminho, publico), "utf8")).replace(/^\uFEFF/, "");

export const montarSitemap = (urls) => {
  const escapar = (valor) => valor.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...new Set(urls)].map((url) => `  <url><loc>${escapar(url)}</loc></url>`).join("\n")}\n</urlset>\n`;
};

export const urlNoticia = (item) => {
  const id = item.slug || item.dados?.id || item.id;
  if (!id) throw new Error("Notícia publicada sem identificador.");
  return `${dominio}/pages/noticias-template.html?id=${encodeURIComponent(id)}`;
};

async function buscarNoticias() {
  const config = await ler("assets/js/supabase-client.js");
  const endereco = config.match(/const SUPABASE_URL = "([^"]+)"/)?.[1];
  const chave = config.match(/const SUPABASE_PUBLISHABLE_KEY = "([^"]+)"/)?.[1];
  if (!endereco || !chave) throw new Error("Configuração pública do Supabase não encontrada.");
  const noticias = [];
  for (let offset = 0; ; offset += 1000) {
    const url = new URL("/rest/v1/conteudos", endereco);
    url.search = new URLSearchParams({ select: "id,slug,dados", tipo: "eq.noticia", publicado: "eq.true", order: "id.asc", limit: "1000", offset: String(offset) });
    const resposta = await fetch(url, { headers: { apikey: chave }, signal: AbortSignal.timeout(20000) });
    if (!resposta.ok) throw new Error(`Falha ao consultar notícias publicadas: HTTP ${resposta.status}. Sitemap anterior preservado.`);
    const pagina = await resposta.json();
    if (!Array.isArray(pagina)) throw new Error("Resposta inesperada ao consultar notícias.");
    noticias.push(...pagina);
    if (pagina.length < 1000) break;
  }
  if (noticias.length) return noticias;
  const fallback = JSON.parse(await ler("assets/data/noticias.json"));
  return fallback.filter((item) => (!item.tipo || item.tipo === "noticia") && item.publicado !== false);
}

async function gerar() {
  const arquivos = ["index.html", ...(await readdir(new URL("pages/", publico))).filter((nome) => nome.endsWith(".html")).sort().map((nome) => `pages/${nome}`)];
  const urls = [];
  for (const arquivo of arquivos) {
    const html = await ler(arquivo);
    if (/<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html)) continue;
    const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1];
    if (canonical) {
      if (!canonical.startsWith(`${dominio}/`)) throw new Error(`Domínio incorreto em ${arquivo}.`);
      urls.push(canonical);
    }
  }
  const noticias = await buscarNoticias();
  urls.push(...noticias.map(urlNoticia));
  await writeFile(new URL("sitemap.xml", publico), montarSitemap(urls), "utf8");
  console.log(`Sitemap criado com ${new Set(urls).size} URLs (${noticias.length} notícias publicadas).`);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  gerar().catch((erro) => { console.error(erro.message); process.exitCode = 1; });
}
