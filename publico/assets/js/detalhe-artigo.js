import { buscarConteudoPorId, buscarConteudosComFallback } from "./carregar-conteudos.js";
import { atualizarSeoConteudo, impedirIndexacaoConteudo } from "./seo-conteudo.js";
import { ARQUIVO_ARTIGOS, obterLinkOficial, ordenarArtigos } from "./artigos.js";
import { obterUrlDocumento } from "./noticia-blocos.js";

const carregarDetalheArtigo = async () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) { impedirIndexacaoConteudo(); document.getElementById("titulo").textContent = "Artigo não encontrado"; return; }

  const artigo = await buscarConteudoPorId("artigo", id, ARQUIVO_ARTIGOS);
  if (!artigo) { impedirIndexacaoConteudo(); document.getElementById("titulo").textContent = "Artigo não encontrado"; return; }

  document.getElementById("titulo").textContent = artigo.titulo || "Sem titulo";
  document.getElementById("descricao-longa").textContent = artigo.descricaoLonga || artigo.descricaoCurta || "";
  atualizarSeoConteudo(artigo, "/pages/artigo-template.html");

  const autorEl = document.getElementById("autor");
  if (autorEl) {
    autorEl.textContent = Array.isArray(artigo.autores) && artigo.autores.length
      ? `Autor(es): ${artigo.autores.join(", ")}`
      : "";
  }

  document.getElementById("artigo-referencia").textContent = [artigo.periodico, artigo.ano, artigo.doi].filter(Boolean).join(" · ");
  const paginaOficial = obterLinkOficial(artigo);
  const pdf = obterUrlDocumento(artigo.pdf);
  if (pdf) {
    const linkPdf = document.getElementById("artigo-pdf");
    linkPdf.href = pdf;
    linkPdf.parentElement.hidden = false;
  }
  if (paginaOficial) {
    const publicacao = document.getElementById("artigo-publicacao");
    publicacao.href = paginaOficial;
    publicacao.parentElement.hidden = false;
  }

  const relatedEl = document.getElementById("related");
  if (!relatedEl) return;

  const artigos = await buscarConteudosComFallback("artigo", ARQUIVO_ARTIGOS);
  artigos
    .sort(ordenarArtigos)
    .filter((item) => String(item.id) !== String(artigo.id))
    .slice(0, 5)
    .forEach((item) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = `/pages/artigo-template.html?id=${encodeURIComponent(item.id)}`;
      link.textContent = item.titulo || `Artigo ${item.id}`;
      li.appendChild(link);
      relatedEl.appendChild(li);
    });
};

carregarDetalheArtigo().catch((error) => {
  console.error("Erro ao carregar artigo:", error);
});
