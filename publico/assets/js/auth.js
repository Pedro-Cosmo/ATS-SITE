import { supabase } from "./supabase-client.js";

const LOGIN_PATH = "/pages/login.html";
const redirectToLogin = () => {
  const params = new URLSearchParams({ redirect: window.location.pathname + window.location.search });
  window.location.replace(LOGIN_PATH + "?" + params.toString());
};

const logout = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    window.location.replace(LOGIN_PATH);
  } catch (error) {
    console.error("Erro ao encerrar sessão:", error);
    let status = document.getElementById("logout-status");
    if (!status) {
      status = document.createElement("p");
      status.id = "logout-status";
      status.setAttribute("role", "alert");
      document.querySelector("main").prepend(status);
    }
    status.textContent = "Não foi possível confirmar a saída. Tente novamente.";
  }
};

// O banco e o Storage precisam manter suas próprias políticas RLS.
try {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  if (!data.session) throw new Error("Sessão administrativa ausente");
  const { data: isAdmin, error: adminError } = await supabase.rpc("is_admin");
  if (adminError) throw adminError;
  if (isAdmin !== true) throw new Error("Acesso administrativo não autorizado");
} catch (error) {
  console.error("Falha na autorização administrativa:", error);
  redirectToLogin();
  throw error;
}

window.LigaAdminAuth = { logout, getSession: () => supabase.auth.getSession() };
const onReady = () => {
  document.querySelector("main")?.removeAttribute("hidden");
  document.querySelectorAll("[data-admin-logout], #logout").forEach((button) => {
    button.addEventListener("click", logout);
  });
};
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onReady);
else onReady();
