/* =====================================================================
   Kit Clínico TCC — ACESSO DO PACIENTE (entre sessões)
   O(a) paciente preenche um check-in curto em paciente.html (fora do
   prontuário, sem ver nada do kit), que sai criptografado com uma senha
   combinada com o(a) terapeuta. O(a) terapeuta importa o arquivo aqui.
   ===================================================================== */
"use strict";
function kitLink() { return location.origin + location.pathname.replace(/index\.html$/, ""); }
function gerarSenhaFacil() {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ", N = "23456789"; let s = "";
  for (let i = 0; i < 3; i++) s += A[Math.floor(Math.random() * A.length)];
  s += "-"; for (let i = 0; i < 4; i++) s += N[Math.floor(Math.random() * N.length)];
  return s;
}
function acessoCard(p) {
  p.acesso = p.acesso || { ativo: false, senha: "" }; p.fichas = p.fichas || [];
  const link = kitLink() + "paciente.html?p=" + p.id, pend = p.fichas.filter(f => !f.importado).length;
  return `<div class="card"><h3>👤 Acesso do paciente (entre sessões)</h3>
  <p style="margin-top:0">Gere um link + uma senha simples para o(a) paciente preencher, no celular dele(a), um check-in curto entre as sessões (humor e o que aconteceu). Ele(a) não vê o prontuário — só esse formulário, e o conteúdo chega criptografado.</p>
  ${p.acesso.ativo ? `<div class="row" style="flex-wrap:wrap;gap:8px"><input readonly value="${esc(link)}" style="flex:1;min-width:200px" onclick="this.select()"><button class="btn sm" data-act="acCopiarLink" data-v="${p.id}">📋 Copiar link</button></div>
  <p class="ref">Senha de acesso: <b>${esc(p.acesso.senha)}</b> — combine com o(a) paciente (ex.: por WhatsApp). Troque a senha quando quiser encerrar o acesso anterior.</p>
  <div class="row"><button class="btn" data-act="acNovaSenha" data-v="${p.id}">🔑 Gerar nova senha</button><button class="btn del" data-act="acDesligar" data-v="${p.id}">Desligar acesso</button></div>`
    : `<button class="btn pri" data-act="acAtivar" data-v="${p.id}">Gerar acesso</button>`}
  <div class="row" style="margin-top:10px"><button class="btn" data-act="acImportar" data-v="${p.id}">⬆ Importar ficha recebida (.ficha)</button></div>
  ${p.fichas.length ? `<details class="item" style="margin-top:8px"${pend ? " open" : ""}><summary>📥 Fichas recebidas (${p.fichas.length})${pend ? ` · ${pend} nova(s)` : ""}</summary><div class="body">
  <ul class="plist">${[...p.fichas].reverse().map(f => `<li><div class="prow"><div class="ptxt"><b>${fmt(f.data)}</b>${f.humor !== undefined && f.humor !== "" ? ` · humor ${esc(f.humor)}/10` : ""}${!f.importado ? ` <span class="badge accent">novo</span>` : ""}<div class="ref">${esc(String(f.situacao || f.texto || "").slice(0, 160))}</div>${f.pensamento ? `<div class="ref">💭 ${esc(String(f.pensamento).slice(0, 140))}</div>` : ""}</div>
  <button class="btn sm" data-act="acLevarAb" data-v="${p.id}" data-f="${f.id}">💬 Para abordar</button></div></li>`).join("")}</ul></div></details>` : ""}</div>`;
}
document.addEventListener("click", async e => {
  const el = e.target.closest("[data-act]"); if (!el) return;
  const a = el.dataset.act;
  if (!["acAtivar", "acNovaSenha", "acDesligar", "acCopiarLink", "acImportar", "acLevarAb"].includes(a)) return;
  const pid = el.dataset.v, p = DB.pacientes.find(x => x.id === pid); if (!p) return;
  const go = () => { V._keepScroll = true; render(); };
  if (a === "acAtivar" || a === "acNovaSenha") {
    p.acesso = p.acesso || {}; p.acesso.ativo = true; p.acesso.senha = gerarSenhaFacil();
    logP(p, a === "acAtivar" ? "Acesso do paciente criado" : "Senha do acesso do paciente trocada"); touch(); go(); return;
  }
  if (a === "acDesligar") { if (confirm("Desligar o acesso do paciente? O link deixa de funcionar até gerar outra senha.")) { p.acesso.ativo = false; logP(p, "Acesso do paciente desligado"); touch(); go(); } return; }
  if (a === "acCopiarLink") { const link = kitLink() + "paciente.html?p=" + p.id; try { await navigator.clipboard.writeText(link); el.textContent = "Copiado ✓"; } catch (x) { prompt("Copie o link:", link); } return; }
  if (a === "acImportar") {
    const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".ficha,.json,.txt";
    inp.onchange = async () => {
      const f = inp.files[0]; if (!f) return;
      try {
        const o = JSON.parse(await f.text());
        const k = await kek(p.acesso.senha, ub64(o.salt), o.it || 600000);
        const pt = await aesDec(k, ub64(o.iv), ub64(o.ct));
        const dados = JSON.parse(td.decode(pt));
        p.fichas = p.fichas || []; p.fichas.push(Object.assign({ id: uid(), importado: false }, dados));
        logP(p, "Ficha do paciente importada"); touch(); go();
      } catch (x) { alert("Não foi possível abrir este arquivo. Confira se a senha do(a) paciente ainda é a mesma e se o arquivo não foi alterado."); }
    };
    inp.click(); return;
  }
  if (a === "acLevarAb") {
    const f = p.fichas.find(x => x.id === el.dataset.f); if (!f) return;
    const txt = `(do(a) paciente, ${fmt(f.data)}) ${f.situacao || f.texto || ""}${f.pensamento ? " — pensamento: " + f.pensamento : ""}`.slice(0, 300);
    p.abordar.push({ id: uid(), texto: txt, status: "aberto", criado: nowISO(), nota: "", sessao: "" });
    f.importado = true; logP(p, "Ficha do paciente levada para “Para abordar”"); touch(); go(); return;
  }
});
