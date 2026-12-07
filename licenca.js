/* Cadastro (CPF/nome/e-mail) + teste grátis + licença. Carrega por último e "embrulha" render().
   Sem configuração do Firebase (firebase-config.js vazio) o Kit abre livre, como antes. */
const LIC = (() => {
  const CK = "kit_lic", DIA = 864e5, SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  const cfg = typeof LIC_CFG !== "undefined" ? LIC_CFG : {}, on = typeof FB_CONFIG !== "undefined" && !!FB_CONFIG.apiKey;
  const E = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let S = { estado: on ? "carregando" : "livre", msg: "", dias: 0, plano: "", user: null }, FB = null, cache = null;
  try { cache = JSON.parse(localStorage.getItem(CK) || "null"); } catch (e) { }
  const agora = () => { let n = Date.now(); try { const ls = +localStorage.getItem(CK + "_seen") || 0; if (n < ls) n = ls; else localStorage.setItem(CK + "_seen", n); } catch (e) { } return n; };
  const cpfOk = c => { c = String(c).replace(/\D/g, ""); if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false; for (let t = 9; t < 11; t++) { let s = 0; for (let i = 0; i < t; i++) s += +c[i] * (t + 1 - i); if ((s * 10) % 11 % 10 !== +c[t]) return false; } return true; };
  const mascara = v => v.replace(/\D/g, "").slice(0, 11).replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  function aplica(d, uid) {
    const criado = d.criadoEm && d.criadoEm.toMillis ? d.criadoEm.toMillis() : agora(), ate = d.ate && d.ate.toMillis ? d.ate.toMillis() : 0;
    const fim = Math.max(criado + (cfg.diasTeste || 7) * DIA, ate), n = agora();
    cache = { uid, fim, bloqueado: !!d.bloqueado, checado: n, assin: ate > n }; try { localStorage.setItem(CK, JSON.stringify(cache)); } catch (e) { }
    S.dias = Math.max(0, Math.ceil((fim - n) / DIA)); S.plano = ate > n ? "assinatura" : "teste"; S.venceu = ate && ate <= n ? ate : 0;
    S.estado = d.bloqueado ? "bloqueado" : n < fim ? "ativo" : "expirado";
  }
  async function iniciar() {
    if (!on) return;
    try {
      const [A, Au, Fs] = await Promise.all([import(SDK + "firebase-app.js"), import(SDK + "firebase-auth.js"), import(SDK + "firebase-firestore.js")]);
      const app = A.initializeApp(FB_CONFIG); FB = { Au, Fs, auth: Au.getAuth(app), db: Fs.getFirestore(app) };
      Au.onAuthStateChanged(FB.auth, async u => { S.user = u; if (!u) { S.estado = "deslogado"; return atualiza(); } await checar(); });
    } catch (e) { offline(); }
  }
  async function checar() {
    const u = FB.auth.currentUser; if (!u) return; S.msg = "";
    try { const r = await FB.Fs.getDoc(FB.Fs.doc(FB.db, "usuarios", u.uid)); if (!r.exists()) S.estado = "cadastro"; else aplica(r.data(), u.uid); }
    catch (e) { return offline(); }
    atualiza();
  }
  function offline() {
    const n = agora();
    if (cache && !cache.bloqueado && n < cache.fim && n - cache.checado < (cfg.diasOffline || 7) * DIA) { S.estado = "ativo"; S.dias = Math.max(0, Math.ceil((cache.fim - n) / DIA)); S.plano = cache.assin ? "assinatura" : "teste"; }
    else S.estado = "offline";
    atualiza();
  }
  const atualiza = () => { if (typeof render === "function") render(); };
  const bloqueia = () => on && !(S.estado === "ativo" || (S.estado === "carregando" && cache && !cache.bloqueado && agora() < cache.fim));
  function card(t) { return `<div style="max-width:440px;margin:6vh auto;padding:0 14px"><div class="card"><h2 style="margin-top:0">🧠 Kit Clínico TCC</h2>${t}</div></div>`; }
  function tela() {
    const m = S.msg ? `<p class="ref" style="color:var(--danger)">${E(S.msg)}</p>` : "";
    const sair = `<p style="text-align:center;margin:12px 0 0"><a href="#" data-lic="sair">Sair da conta</a></p>`;
    if (S.estado === "carregando") return card(`<p class="muted">Verificando sua licença…</p>`);
    if (S.estado === "deslogado") return card(`<p>Entre com sua conta Google para usar o Kit. No primeiro acesso você ganha <b>${cfg.diasTeste || 7} dias grátis</b>.</p>${m}<button class="btn pri big" data-lic="entrar" style="width:100%">Entrar com Google</button><p class="ref">Os dados dos seus pacientes ficam só no seu aparelho e no seu Drive.</p>`);
    if (S.estado === "cadastro") { const u = S.user || {}; return card(`<p>Complete seu cadastro. Leva 1 minuto.</p>${m}
      <label class="f"><span>Nome completo</span><input id="lic-nome" value="${E(u.displayName || "")}" autocomplete="name"></label>
      <label class="f"><span>CPF</span><input id="lic-cpf" inputmode="numeric" placeholder="000.000.000-00" maxlength="14"></label>
      <label class="f"><span>E-mail</span><input value="${E(u.email || "")}" readonly></label>
      <label class="f"><span>WhatsApp (opcional)</span><input id="lic-whats" inputmode="tel" placeholder="(27) 99999-9999"></label>
      <label class="row" style="gap:8px;align-items:flex-start;margin:10px 0"><input type="checkbox" id="lic-ok" style="margin-top:4px"><span class="ref" style="margin:0">Li e aceito os <a href="termos.html" target="_blank">Termos de uso</a> e a <a href="privacidade.html" target="_blank">Política de privacidade</a>. Autorizo o uso do CPF, nome e e-mail para identificar minha licença.</span></label>
      <button class="btn pri big" data-lic="cadastrar" style="width:100%">Começar meus ${cfg.diasTeste || 7} dias grátis</button>${sair}`); }
    if (S.estado === "expirado") return card(`<h3>Seu período acabou</h3>${S.venceu ? `<p>Seu plano venceu em <b>${new Date(S.venceu).toLocaleDateString("pt-BR")}</b>. Como passou da data, o mensal agora é <b>R$ 24,00</b> (sem desconto).</p>` : ""}<p>Para continuar, assine:</p>${(cfg.planos||[]).length ? cfg.planos.map(x => `<div style="border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin:6px 0"><b>${E(x[0])}: ${E(x[1])}</b><br><small>${E(x[2])}</small></div>`).join("") : `<p><b>${E(cfg.preco || "Valor a combinar")}</b></p>`}<p><small>Pagou no dia x, vale até o dia x do mês seguinte.</small></p>
      ${cfg.pix ? `<img src="pix-qr.png" alt="QR Code Pix" style="width:160px;height:160px;display:block;margin:6px auto" onerror="this.remove()"><p class="ref" style="margin:0">Pix:</p><p style="word-break:break-all"><b>${E(cfg.pix)}</b> <button class="btn sm" data-lic="copiar">Copiar</button></p>` : ""}
      ${cfg.whatsapp ? `<a class="btn pri big" style="display:block;text-align:center;text-decoration:none" target="_blank" href="https://wa.me/${E(cfg.whatsapp)}?text=${encodeURIComponent("Olá! Paguei o Kit Clínico TCC. E-mail da conta: " + ((S.user || {}).email || ""))}">Enviar comprovante no WhatsApp</a>` : ""}
      <button class="btn big" data-lic="verificar" style="width:100%;margin-top:8px">Já liberaram? Verificar de novo</button>${m}<p class="ref">Seus dados de pacientes continuam salvos. Nada é apagado.</p>${sair}`);
    if (S.estado === "bloqueado") return card(`<h3>Acesso suspenso</h3><p>Fale com o suporte${cfg.whatsapp ? ` pelo <a target="_blank" href="https://wa.me/${E(cfg.whatsapp)}">WhatsApp</a>` : ""}.</p><button class="btn big" data-lic="verificar" style="width:100%">Verificar de novo</button>${sair}`);
    return card(`<h3>Sem conexão</h3><p>Preciso de internet para conferir sua licença (a última conferência passou do limite).</p><button class="btn pri big" data-lic="verificar" style="width:100%">Tentar de novo</button>${sair}`);
  }
  function barra() {
    let b = document.getElementById("lic-bar");
    if (!on || S.estado !== "ativo" || (S.plano === "assinatura" && S.dias > 7)) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement("div"); b.id = "lic-bar"; b.style.cssText = "position:fixed;left:8px;bottom:70px;z-index:50;background:var(--warn-soft);color:var(--warn);border:1px solid var(--line);border-radius:99px;padding:3px 10px;font-size:12px"; document.body.appendChild(b); }
    b.textContent = (S.plano === "teste" ? "🎁 Teste grátis: " : "🔑 Assinatura: ") + S.dias + (S.dias === 1 ? " dia" : " dias");
  }
  async function acao(a) {
    if (!FB && a !== "copiar") return;
    const { Au, Fs, auth, db } = FB || {};
    if (a === "entrar") { S.msg = ""; try { await Au.signInWithPopup(auth, new Au.GoogleAuthProvider()); } catch (e) { if (e.code === "auth/popup-blocked") return Au.signInWithRedirect(auth, new Au.GoogleAuthProvider()); if (e.code !== "auth/popup-closed-by-user") { S.msg = "Não consegui entrar. Tente de novo."; atualiza(); } } }
    else if (a === "sair") { try { await Au.signOut(auth); } catch (e) { } try { localStorage.removeItem(CK); } catch (e) { } cache = null; S.estado = "deslogado"; atualiza(); }
    else if (a === "verificar") { S.estado = "carregando"; atualiza(); await checar(); }
    else if (a === "copiar") { try { await navigator.clipboard.writeText(cfg.pix); } catch (e) { } }
    else if (a === "cadastrar") {
      const nome = document.getElementById("lic-nome").value.trim(), cpf = document.getElementById("lic-cpf").value.replace(/\D/g, ""), w = document.getElementById("lic-whats").value.replace(/\D/g, ""), u = auth.currentUser;
      if (nome.split(/\s+/).length < 2) { S.msg = "Digite nome e sobrenome."; return atualiza(); }
      if (!cpfOk(cpf)) { S.msg = "CPF inválido. Confira os números."; return atualiza(); }
      if (!document.getElementById("lic-ok").checked) { S.msg = "Marque o aceite dos termos para continuar."; return atualiza(); }
      try {
        const b = Fs.writeBatch(db);
        b.set(Fs.doc(db, "cpfs", cpf), { uid: u.uid });
        b.set(Fs.doc(db, "usuarios", u.uid), { nome, email: u.email, cpf, whats: w, plano: "teste", ate: null, bloqueado: false, criadoEm: Fs.serverTimestamp(), aceiteEm: Fs.serverTimestamp() });
        await b.commit(); S.msg = ""; await checar();
      } catch (e) { S.msg = e.code === "permission-denied" ? "Este CPF já está cadastrado em outra conta." : "Não consegui salvar. Confira a internet e tente de novo."; atualiza(); }
    }
  }
  document.addEventListener("click", e => { const b = e.target.closest("[data-lic]"); if (!b) return; e.preventDefault(); acao(b.dataset.lic); });
  document.addEventListener("input", e => { if (e.target.id === "lic-cpf") e.target.value = mascara(e.target.value); });
  return { bloqueia, tela, barra, iniciar, cpfOk, estado: () => S.estado };
})();
(() => { const _r = render; render = function () { if (LIC.bloqueia()) { document.body.classList.remove("ia-open"); document.getElementById("app").innerHTML = LIC.tela(); return; } LIC.barra(); _r(); }; LIC.iniciar(); if (LIC.estado() !== "livre") render(); })();
