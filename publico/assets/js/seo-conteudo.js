const DOMINIO = "https://geesfar-ufrj.com.br";

const definirMeta = (name, content) => {
  let meta = document.head.querySelector(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = name;
    document.head.appendChild(meta);
  }
  meta.content = content;
};

export const atualizarSeoConteudo = (conteudo, caminho) => {
  document.title = `${conteudo.titulo || "Publicação"} | GEESFAR/NATS UFRJ-Macaé e LIGATS`;
  const descricao = String(conteudo.descricaoCurta || conteudo.descricaoLonga || conteudo.titulo || "Publicação acadêmica do GEESFAR/NATS e da LIGATS na UFRJ-Macaé.")
    .replace(/\s+/g, " ").trim();
  definirMeta("description", descricao.length > 150 ? `${descricao.slice(0, 147).trimEnd()}...` : descricao);
  definirMeta("robots", "index, follow");
  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = `${DOMINIO}${caminho}?id=${encodeURIComponent(conteudo.id)}`;
};

export const impedirIndexacaoConteudo = () => {
  definirMeta("robots", "noindex, follow");
  document.head.querySelector('link[rel="canonical"]')?.remove();
};
