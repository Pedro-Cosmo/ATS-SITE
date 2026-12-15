export const ARQUIVO_ARTIGOS = "/assets/data/dados.json";

export function normalizarDoi(valor) {
  const doi = String(valor || "").trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\/|^doi:\s*/i, "");
  return /^10\.\d{4,9}\/\S+$/.test(doi) ? doi : "";
}

export function normalizarLinkOficial(valor) {
  try {
    const url = new URL(String(valor || "").trim());
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

export function obterLinkOficial(artigo) {
  const doi = normalizarDoi(artigo.doi);
  return normalizarLinkOficial(artigo.urlOficial)
    || (doi ? `https://doi.org/${doi.split("/").map(encodeURIComponent).join("/")}` : "");
}

export function reunirArtigos(registros, locais) {
  const ids = new Set(registros.map((artigo) => String(artigo.id)));
  return [...registros, ...locais.filter((artigo) => !ids.has(String(artigo.id)))];
}

export function ordenarArtigos(a, b) {
  return (Number(b.ano) || 0) - (Number(a.ano) || 0)
    || String(b.data || "").localeCompare(String(a.data || ""))
    || (a.titulo || "").localeCompare(b.titulo || "", "pt-BR");
}
