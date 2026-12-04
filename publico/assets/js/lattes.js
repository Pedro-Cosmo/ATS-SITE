export const normalizarUrlLattes = (valor) => {
  const resultado = String(valor || "").trim().match(/^https?:\/\/lattes\.cnpq\.br\/(\d{16})\/?$/i);
  return resultado ? `https://lattes.cnpq.br/${resultado[1]}` : "";
};
