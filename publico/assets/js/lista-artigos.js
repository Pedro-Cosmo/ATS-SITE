import { obterUrlDocumento } from "./noticia-blocos.js";
import { buscarConteudosComFallback } from "./carregar-conteudos.js";
import { ARQUIVO_ARTIGOS, obterLinkOficial, ordenarArtigos } from "./artigos.js";

const carregarArtigos = async () => {
  try {
    const artigos = await buscarConteudosComFallback("artigo", ARQUIVO_ARTIGOS);
    artigos.sort(ordenarArtigos);

    const container = document.getElementById("artigos-container");
    const template = document.getElementById("template-artigo");
    const paginacao = document.querySelector(".artigos-paginacao");
    const bolinhas = paginacao ? paginacao.querySelector(".pg-bolinhas") : null;
    const setas = paginacao ? paginacao.querySelectorAll(".pg-seta") : [];
    const setaAnterior = setas[0] || null;
    const setaProxima = setas[1] || null;
    const porPagina = 10;
    const totalPaginas = Math.max(1, Math.ceil(artigos.length / porPagina));
    const params = new URLSearchParams(window.location.search);
    let paginaAtual = Number.parseInt(params.get("page") || "1", 10);

    if (Number.isNaN(paginaAtual) || paginaAtual < 1) {
      paginaAtual = 1;
    }
    if (paginaAtual > totalPaginas) {
      paginaAtual = totalPaginas;
    }

    if (!container || !template) return;

    const atualizarUrl = (pagina) => {
      const novaUrl = new URL(window.location.href);
      novaUrl.searchParams.set("page", String(pagina));
      window.history.replaceState({}, "", novaUrl.toString());
    };

    const renderBolinhas = () => {
      if (!bolinhas) return;
      const manterFoco = bolinhas.contains(document.activeElement);
        bolinhas.innerHTML = "";

      for (let i = 1; i <= totalPaginas; i += 1) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `pg-bolinha${i === paginaAtual ? " is-active" : ""}`;
        btn.setAttribute("aria-label", `Pagina ${i}`);
        if (i === paginaAtual) {
          btn.setAttribute("aria-current", "page");
        }
        btn.addEventListener("click", () => {
          paginaAtual = i;
          renderPagina();
        });
        bolinhas.appendChild(btn);
          if (manterFoco && i === paginaAtual) btn.focus();
      }
    };

    const atualizarSetas = () => {
      if (setaAnterior) {
        const desativar = paginaAtual <= 1;
        setaAnterior.disabled = desativar;
        setaAnterior.classList.toggle("is-disabled", desativar);
      }
      if (setaProxima) {
        const desativar = paginaAtual >= totalPaginas;
        setaProxima.disabled = desativar;
        setaProxima.classList.toggle("is-disabled", desativar);
      }
    };

    const renderPagina = () => {
      container.innerHTML = "";
      atualizarUrl(paginaAtual);

      const inicio = (paginaAtual - 1) * porPagina;
      const fim = inicio + porPagina;

      artigos.slice(inicio, fim).forEach((artigo) => {
        const clone = template.content.cloneNode(true);
        const h2 = clone.querySelector("h2");
        const p = clone.querySelector(".descricao");
        const linkPdf = clone.querySelector(".btn-pdf");
        const visualizarPdf = clone.querySelector("[data-visualizar-pdf]");
        const publicacao = clone.querySelector("[data-publicacao]");
        const autorEl = clone.querySelector(".autor");
        const tagsEl = clone.querySelector(".tags");
        const pdfUrl = obterUrlDocumento(artigo.pdf);
        const linkOficial = obterLinkOficial(artigo);

        if (h2) {
          h2.textContent = artigo.titulo || "Sem titulo";
        }

        if (p) {
          const descricao = [artigo.descricaoLonga, artigo.descricaoCurta]
            .find((texto) => typeof texto === "string" && texto.trim());
          if (descricao) {
            p.textContent = descricao;
            p.style.display = "";
          } else {
            p.textContent = "";
            p.style.display = "none";
          }
        }

        if (pdfUrl) {
          linkPdf.href = pdfUrl;
          linkPdf.setAttribute("aria-label", `Baixar PDF de ${artigo.titulo}`);
          visualizarPdf.href = pdfUrl;
          visualizarPdf.setAttribute("aria-label", `Visualizar PDF de ${artigo.titulo}`);
          visualizarPdf.hidden = false;
        } else {
          clone.querySelector(".artigo-lateral")?.remove();
        }

        if (autorEl) {
          autorEl.textContent = Array.isArray(artigo.autores) && artigo.autores.length
            ? `Autor(es): ${artigo.autores.join(", ")}`
            : "";
        }

        if (tagsEl) {
          tagsEl.textContent = [artigo.periodico, artigo.ano].filter(Boolean).join(" · ");
        }

        if (linkOficial) {
          publicacao.href = linkOficial;
          publicacao.setAttribute("aria-label", `Acessar publicação de ${artigo.titulo}`);
          publicacao.hidden = false;
        }

        container.appendChild(clone);
      });

      renderBolinhas();
      atualizarSetas();
    };

    if (setaAnterior) {
      setaAnterior.addEventListener("click", () => {
        if (paginaAtual > 1) {
          paginaAtual -= 1;
          renderPagina();
        }
      });
    }

    if (setaProxima) {
      setaProxima.addEventListener("click", () => {
        if (paginaAtual < totalPaginas) {
          paginaAtual += 1;
          renderPagina();
        }
      });
    }

    renderPagina();
  } catch (error) {
    console.error("Erro ao carregar artigos:", error);
  }
};

carregarArtigos();
