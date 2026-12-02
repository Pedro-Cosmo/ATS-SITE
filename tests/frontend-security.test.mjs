import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const readSource = async (name) => (await readFile(new URL("../publico/assets/js/" + name, import.meta.url), "utf8"))
  .replace('import { supabase } from "./supabase-client.js";', "");
const quietConsole = { error() {} };

async function runAuth({ session = true, admin = true, rpcError = null, signOutError = null } = {}) {
  const redirects = [];
  let revealed = false;
  const status = { textContent: "" };
  const context = vm.createContext({
    URLSearchParams, console: quietConsole,
    window: { location: { pathname: "/pages/admin.html", search: "", replace: (url) => redirects.push(url) } },
    document: {
      readyState: "complete", getElementById: () => status,
      querySelector: () => ({ removeAttribute: () => { revealed = true; } }),
      querySelectorAll: () => [],
    },
    supabase: {
      auth: {
        getSession: async () => ({ data: { session: session ? {} : null }, error: null }),
        signOut: async () => ({ error: signOutError }),
      },
      rpc: async () => ({ data: admin, error: rpcError }),
    },
  });
  let failure;
  try { await vm.runInContext("(async () => {" + await readSource("auth.js") + "})()", context); }
  catch (error) { failure = error; }
  return { redirects, revealed, failure, auth: context.window.LigaAdminAuth, status };
}

test("painel bloqueia sessão ausente, usuário comum e falha na autorização", async () => {
  for (const scenario of [{ session: false }, { admin: false }, { rpcError: { message: "offline" } }]) {
    const result = await runAuth(scenario);
    assert.ok(result.failure);
    assert.equal(result.revealed, false);
    assert.equal(result.auth, undefined);
    assert.match(result.redirects[0], /^\/pages\/login.html\?redirect=/);
  }
});

test("painel só revela conteúdo depois de autorização positiva", async () => {
  const result = await runAuth();
  assert.equal(result.failure, undefined);
  assert.equal(result.revealed, true);
  assert.equal(result.redirects.length, 0);
});

test("logout só confirma saída quando Supabase confirma encerramento", async () => {
  const success = await runAuth();
  await success.auth.logout();
  assert.deepEqual(success.redirects, ["/pages/login.html"]);
  const failure = await runAuth({ signOutError: { message: "private detail" } });
  await failure.auth.logout();
  assert.equal(failure.redirects.length, 0);
  assert.match(failure.status.textContent, /Não foi possível confirmar/);
  assert.doesNotMatch(failure.status.textContent, /private detail/);
});

async function loginRedirect(redirect) {
  let submitHandler;
  const status = { textContent: "", classList: { toggle() {} } };
  const form = { querySelector: () => ({ disabled: false }), addEventListener: (_, fn) => { submitHandler = fn; } };
  const location = { origin: "https://institucional.example", search: "?" + new URLSearchParams({ redirect }), href: "" };
  const elements = { "login-form": form, email: { value: "admin@example.test" }, password: { value: "test-only" }, "login-status": status };
  const context = vm.createContext({
    URL, URLSearchParams, console: quietConsole, window: { location },
    document: { addEventListener: (_, fn) => fn(), getElementById: (id) => elements[id] },
    supabase: { auth: { signInWithPassword: async () => ({ error: null }) }, rpc: async () => ({ data: true, error: null }) },
  });
  vm.runInContext(await readSource("login.js"), context);
  await submitHandler({ preventDefault() {} });
  return location.href;
}

test("login rejeita destinos externos e protocolos executáveis", async () => {
  for (const destination of ["https://attacker.example", "//attacker.example", "javascript:alert(1)", "data:text/html,test", "/pages/noticias.html"]) {
    assert.equal(await loginRedirect(destination), "/pages/admin.html");
  }
  assert.equal(await loginRedirect("/pages/admin-noticias.html?edit=1"), "/pages/admin-noticias.html?edit=1");
});
