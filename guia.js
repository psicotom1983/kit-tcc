/* =====================================================================
   Kit Clínico TCC — GUIA DE DICAS, PERFIL PROFISSIONAL E TUTORIAL (v3.25)
   1) 🧭 Guia de dicas (liga/desliga): mostra dicas ao abrir telas,
      janelas e ao tocar nos botões.
   2) 👤 Perfil profissional (opcional, “fazer depois”): áreas, público,
      abordagens e técnicas/avaliações favoritas.
   3) 📖 Tutorial completo, passo a passo.
   Carrega depois de ajuda.js e antes de licenca.js.
   ===================================================================== */

/* ---------------- dicas por tela ---------------- */
const GUIA_TELAS = {
  inicio: ["🏠 Início", "Aqui ficam os atalhos em quadradinhos e a busca geral. Digite um termo (ex.: “ACT”, “depressão”, “Gestalt”) para achar técnicas, protocolos, casos e livros.", "Ajustes de aparência, backup e acessibilidade ficam em ⚙ Configurações."],
  pacientes: ["👥 Pacientes", "Cadastre pacientes só com código (sem nome completo). Toque no paciente para abrir direcionamento, sessões, RPD, genograma e anexos.", "Use ＋ Novo paciente para começar. Todos os dados ficam criptografados no seu aparelho."],
  paciente: ["👤 Ficha do paciente", "As abas guiam o caso: direcionamento, sessões, RPD, cadastro e mais.", "No cadastro, use “Adicionar familiar” para alimentar o genograma automaticamente."],
  agenda: ["📅 Agenda", "Marque atendimentos, retornos e lembretes. O kit avisa pelo celular quando você permitir notificações.", "Dica: marque a próxima sessão ao final de cada atendimento."],
  protocolos: ["🧭 Protocolos", "Roteiros por problema (ansiedade, depressão, pânico etc.), com fases e técnicas sugeridas.", "Toque na fase para ver as técnicas e referências."],
  tecnicas: ["🧰 Técnicas e ferramentas", "Mais de 300 técnicas, escalas e panoramas por abordagem, todos com referências. Use a busca ou filtre por abordagem (TCC, ACT, DBT, Gestalt, junguiana, esquizoanálise, psicanálise…).", "Toque em ⭐ na técnica para favoritar. Configure seu perfil para ver suas abordagens primeiro."],
  avaliacao: ["📏 Avaliação", "Escalas, entrevistas e classificações. Use o filtro para achar por tema (depressão, sono, criança, risco).", "Atenção: testes psicológicos de uso privativo exigem parecer favorável no SATEPSI."],
  estudo: ["🎓 Estudo", "Glossário, casos clínicos e material de apoio. Pesquise termos de qualquer abordagem.", "Tudo vem com referências."],
  caderno: ["📓 Caderno", "Anotações livres, criptografadas, para ideias, supervisão e estudo.", "Não coloque nome do paciente."],
  literatura: ["📚 Literatura", "Referências cadastradas e filtros; use a IA para resumos quando precisar.", "Confira sempre a fonte original antes de citar."],
  etica: ["⚖ Ética e CFP", "Resoluções e orientações do Conselho Federal de Psicologia em um só lugar.", "Use junto de documentos e prontuário."],
  dados: ["☁️ Dados e backup", "Salve cópias e conecte o Google Drive. Sem backup, os dados ficam só neste aparelho.", "Baixe uma cópia (.tcc) de vez em quando."],
  config: ["⚙ Configurações", "Aqui ficam: Dados e backup, Temas, Acessibilidade, Google Drive, IA, perfil profissional e o Guia de dicas.", "Você pode ligar ou desligar o guia (🧭) quando quiser."],
  casos: ["📁 Casos clínicos", "Organize raciocínio clínico e formulação de casos.", "Revise a hipótese a cada 6–8 sessões."],
  glossario: ["📖 Glossário", "Termos de todas as abordagens, com exemplo e referência.", "Use a busca para achar rápido."]
};
const GUIA_ACOES = {
  newP: "Novo paciente: use apenas um código (ex.: P-001), sem nome completo.",
  newS: "Nova sessão: registre o que foi feito, as técnicas usadas e a tarefa de casa.",
  newRPD: "RPD: registro de pensamentos disfuncionais (situação, pensamento, emoção, alternativa).",
  newRisk: "Avaliação de risco: registre e siga o plano de segurança. Em risco alto, acione a rede.",
  tecAdd: "Minhas técnicas: adicione uma técnica sua. Lembre de incluir a referência científica.",
  saveNow: "O kit salva sozinho; este botão força o salvamento agora (Ctrl+S).",
  gConnect: "Conectar o Google Drive guarda cópias criptografadas e o histórico diário.",
  iaToggle: "O assistente de IA ajuda a buscar técnicas e redigir. Não envie dados que identifiquem pacientes.",
  lock: "Bloquear fecha o cofre. Você precisa da senha para reabrir.",
  tpAll: "Lista todas as técnicas por abordagem; marque as usadas na sessão.",
  ficha: "Gera uma ficha para imprimir e entregar ao paciente.",
  showTec: "Cada técnica traz quando usar, passos, cuidados e referências.",
  filt: "Filtra por abordagem. “Todas” volta a lista completa.",
  syncNow: "Sincroniza agora com o Drive.",
  openFile: "Abre um backup (.tcc) para restaurar dados."
};
const GUIA_DLG = [
  [/familiar|genograma/i, "Cada pessoa do genograma pode ter sexo, idade, vínculo e observações; relações aparecem como linhas."],
  [/sess[aã]o/i, "Anote objetivos da sessão, técnicas usadas, resultado e tarefa. Registrar logo após a sessão ajuda a lembrar."],
  [/rpd|pensamento/i, "Peça ao paciente para anotar situação, emoção, pensamento automático e resposta alternativa."],
  [/risco/i, "Pergunte diretamente sobre ideação, plano, meios e proteção; registre e defina o plano de segurança."],
  [/perfil/i, "Seu perfil ajusta a ordem das abordagens e das técnicas favoritas. Dá para mudar sempre."],
  [/tema/i, "Escolha cores e estilo; o contraste alto ajuda na leitura."],
  [/acessibilidade/i, "Aumente a letra, ative contraste e leitura de botões em voz alta."],
  [/ajuda|dicas/i, "Use o 📖 Tutorial completo para um passo a passo de todo o kit."]
];

/* ---------------- estado e utilidades ---------------- */
const guiaOn = () => !!(typeof DB !== "undefined" && DB && DB.config && DB.config.guia !== false);
const guiaChave = () => { const g = (typeof GRUPO_DE !== "undefined" && GRUPOS[V.page]) ? V.page : null; if (g) return GTAB[g] || GRUPOS[g].subs[0][0]; return V.page; };
const GUIA_SESSAO = { tela: {}, acao: {} };
function guiaSalvar() { try { touch(); save(); } catch (e) { } }

/* abordagens do perfil primeiro */
function abordOrdem() {
  const f = (typeof DB !== "undefined" && DB && DB.config && DB.config.perfil && DB.config.perfil.abords) || [];
  return [...ABORDAGENS].sort((a, b) => (f.includes(b) ? 1 : 0) - (f.includes(a) ? 1 : 0));
}
const guiaFav = id => !!(DB && DB.config.perfil && (DB.config.perfil.favs || []).includes(id));

/* ---------------- cartão de dica por tela ---------------- */
function guiaPosRender() {
  if (!guiaOn()) return;
  const main = document.querySelector("main"); if (!main || main.querySelector(".guia-card")) return;
  const k = guiaChave(), t = GUIA_TELAS[k]; if (!t) return;
  DB.config.guiaVistas = DB.config.guiaVistas || {};
  if (DB.config.guiaVistas[k] || GUIA_SESSAO.tela[k] === "off") return;
  const d = document.createElement("div"); d.className = "guia-card"; d.dataset.k = k; d.dataset.i = "1";
  d.innerHTML = guiaCardHTML(k, 1);
  main.insertBefore(d, main.firstChild);
}
function guiaCardHTML(k, i) {
  const t = GUIA_TELAS[k], n = t.length - 1;
  return `<div class="row" style="justify-content:space-between;gap:8px"><b>🧭 ${esc(t[0])}</b><span class="muted" style="font-size:12px">dica ${i}/${n}</span></div>
  <p style="margin:6px 0">${esc(t[i])}</p>
  <div class="row" style="gap:6px;flex-wrap:wrap">${n > 1 ? `<button class="btn sm" data-guia="prox">Próxima dica →</button>` : ""}<button class="btn sm pri" data-guia="ok">Entendi</button><button class="btn sm" data-guia="off">Desligar guia</button></div>`;
}

/* ---------------- aviso rápido (toast) ---------------- */
let GUIA_T = null;
function guiaToast(msg) {
  let el = document.getElementById("guiaToast");
  if (!el) { el = document.createElement("div"); el.id = "guiaToast"; document.body.appendChild(el); }
  el.innerHTML = `<span>🧭 ${esc(msg)}</span><button type="button" data-guia="toastx" aria-label="Fechar">✕</button>`;
  el.classList.add("on"); clearTimeout(GUIA_T); GUIA_T = setTimeout(() => el.classList.remove("on"), 7000);
}

/* ---------------- perfil profissional ---------------- */
const PERFIL_AREAS = ["Clínica", "Escolar e educacional", "Organizacional e do trabalho", "Hospitalar e da saúde", "Social (CRAS/CREAS/SUAS)", "Saúde mental / CAPS", "Neuropsicologia", "Avaliação psicológica", "Jurídica e forense", "Esporte e exercício", "Trânsito", "Docência e pesquisa", "Estudante / estágio"];
const PERFIL_PUBLICO = ["Crianças", "Adolescentes", "Adultos", "Idosos", "Casais", "Famílias", "Grupos", "Equipes e organizações"];
let PF = null;
function perfilAbrir(volta) {
  const p = (DB.config.perfil) || {};
  PF = { areas: [...(p.areas || [])], publico: [...(p.publico || [])], abords: [...(p.abords || [])], favs: [...(p.favs || [])], volta: volta || null };
  const dlg = document.getElementById("dlg");
  const ab = ABORDAGENS.filter(a => !["História e autores", "Outras áreas"].includes(a));
  const chips = (arr, tipo, sel) => arr.map(x => `<button type="button" class="chip ${sel.includes(x) ? "on" : ""}" data-pf="${tipo}" data-v="${esc(x)}">${esc(x)}</button>`).join("");
  dlg.innerHTML = `<h2 style="margin-top:0">👤 Meu perfil profissional</h2>
  <p class="muted" style="margin-top:-6px">Opcional. Serve para mostrar primeiro o que você usa. Pode fazer depois e mudar quando quiser.</p>
  <h3>Áreas de atuação</h3><div class="chips">${chips(PERFIL_AREAS, "areas", PF.areas)}</div>
  <h3>Público que atendo</h3><div class="chips">${chips(PERFIL_PUBLICO, "publico", PF.publico)}</div>
  <h3>Abordagens que uso</h3><div class="chips">${chips(ab, "abords", PF.abords)}</div>
  <h3>Técnicas, ferramentas e avaliações que mais uso</h3>
  <input id="pfBusca" type="search" placeholder="🔍 Buscar (ex.: PHQ-9, desfusão, cadeira vazia, sonhos…)" autocomplete="off" style="width:100%">
  <div id="pfRes" class="chips" style="margin-top:6px"></div>
  <div id="pfFav" class="chips" style="margin-top:6px"></div>
  <div class="row" style="justify-content:space-between;margin-top:14px;gap:8px;flex-wrap:wrap"><button class="btn" data-pf="depois">Fazer depois</button><span class="row" style="gap:6px"><button class="btn" data-pf="limpar">Limpar</button><button class="btn pri" data-pf="salvar">Salvar</button></span></div>`;
  if (!dlg.open) dlg.showModal();
  perfilFavs();
}
function perfilFavs() {
  const el = document.getElementById("pfFav"); if (!el) return;
  el.innerHTML = PF.favs.length ? `<span class="muted" style="width:100%;font-size:12px">⭐ Favoritas:</span>` + PF.favs.map(id => { const t = tecById(id); return `<button type="button" class="chip on" data-pf="favx" data-v="${esc(id)}">${esc(t.nome)} ✕</button>`; }).join("") : "";
}
function perfilBuscar(q) {
  const res = document.getElementById("pfRes"); if (!res) return;
  q = norm(q).trim(); if (q.length < 2) { res.innerHTML = ""; return; }
  const li = TECNICAS.filter(t => norm(t.nome + " " + t.ab + " " + t.ind).includes(q) && !t.id.startsWith("autor-")).slice(0, 14);
  res.innerHTML = li.length ? li.map(t => `<button type="button" class="chip" data-pf="fav" data-v="${esc(t.id)}">＋ ${esc(t.nome)} <small>${esc(t.ab)}</small></button>`).join("") : `<span class="muted">Nada encontrado.</span>`;
}

/* ---------------- tutorial completo ---------------- */
const TUTORIAL = [
  ["🔒", "Senha e sigilo", "Ao abrir, crie uma senha do cofre e guarde o código de recuperação. Tudo é criptografado neste aparelho. Identifique pacientes só por código.", null],
  ["🏠", "Início e busca", "Os quadradinhos levam às áreas. A busca geral encontra técnicas, protocolos, casos, termos, livros e pacientes.", "inicio"],
  ["👥", "Pacientes", "Cadastre o paciente com código, queixa e dados clínicos. No cadastro, use “Adicionar familiar” para montar o genograma.", "pacientes"],
  ["🧭", "Direcionamento e sessões", "Em cada paciente, as abas guiam o caso: direcionamento, sessões, RPD, escalas e plano. Registre cada sessão logo depois.", "pacientes"],
  ["🧰", "Técnicas e ferramentas", "Mais de 300 itens por abordagem (TCC, ACT, DBT, humanista, Gestalt, existencial, psicanálise, junguiana, esquizoanálise, psicodrama, sistêmica, narrativa e outras), todos com referências. Favorite com ⭐.", "tecnicas"],
  ["📏", "Avaliação e instrumentos", "Escalas, entrevistas e classificações, com orientação de uso, cuidados e referências. Teste psicológico de uso privativo precisa de parecer no SATEPSI.", "avaliacao"],
  ["📅", "Agenda", "Marque atendimentos e lembretes. Ative notificações para receber avisos.", "agenda"],
  ["🎓", "Estudos e anotações", "Glossário, casos clínicos e caderno para supervisão, ideias e estudo.", "estudo"],
  ["📚", "Literatura e ética", "Referências cadastradas e resoluções do CFP para consultar e citar.", "literatura"],
  ["☁️", "Dados, backup e Drive", "Conecte o Google Drive em ⚙ Configurações → Dados e backup. O kit guarda cópias criptografadas e histórico diário.", "dados"],
  ["⚙", "Configurações, temas e acessibilidade", "Em Configurações ficam Dados e backup, Temas, Acessibilidade, IA, Drive, seu perfil e o Guia de dicas.", "config"],
  ["🧭", "Guia de dicas", "Ligue ou desligue o guia no botão 🧭 do topo. Com ele ligado, aparecem dicas ao abrir telas, janelas e botões.", null],
  ["☕", "Cafezinho", "Se o Kit ajuda você, um Pix ajuda a manter a mensalidade baixa. É voluntário, no quadradinho Cafezinho do Início.", "inicio"]
];
function tutorialAbrir(i = 0) {
  const d = document.getElementById("dlg"), t = TUTORIAL[i], ult = i === TUTORIAL.length - 1;
  d.innerHTML = `<div style="text-align:center;font-size:44px;line-height:1">${t[0]}</div><h2 style="text-align:center;margin:8px 0">${esc(t[1])}</h2>
  <p style="text-align:center">${esc(t[2])}</p>
  ${t[3] ? `<div class="row" style="justify-content:center;margin:8px 0"><button class="btn" data-guia="tutir" data-v="${t[3]}">Ir para esta tela</button></div>` : ""}
  <div class="row" style="justify-content:center;gap:6px;margin:10px 0">${TUTORIAL.map((_, j) => `<span style="width:8px;height:8px;border-radius:50%;background:${j === i ? "var(--accent)" : "var(--line)"}"></span>`).join("")}</div>
  <div class="row" style="justify-content:space-between"><button class="btn" data-guia="${i ? "tutv" : "tutfim"}" data-v="${i - 1}">${i ? "← Voltar" : "Fechar"}</button><button class="btn pri" data-guia="${ult ? "tutfim" : "tutv"}" data-v="${i + 1}">${ult ? "Concluir" : "Próximo →"}</button></div>`;
  if (!d.open) d.showModal();
}

/* ---------------- eventos ---------------- */
document.addEventListener("click", e => {
  const g = e.target.closest("[data-guia]");
  if (g) {
    const a = g.dataset.guia, d = document.getElementById("dlg");
    if (a === "toggle") { DB.config.guia = !guiaOn(); guiaSalvar(); render(); guiaToast(DB.config.guia ? "Guia de dicas ligado." : "Guia de dicas desligado."); return; }
    if (a === "off") { DB.config.guia = false; guiaSalvar(); render(); return; }
    if (a === "ok") { const c = g.closest(".guia-card"); DB.config.guiaVistas = DB.config.guiaVistas || {}; DB.config.guiaVistas[c.dataset.k] = true; guiaSalvar(); c.remove(); return; }
    if (a === "prox") { const c = g.closest(".guia-card"), k = c.dataset.k, n = GUIA_TELAS[k].length - 1; let i = +c.dataset.i + 1; if (i > n) i = 1; c.dataset.i = i; c.innerHTML = guiaCardHTML(k, i); return; }
    if (a === "toastx") { document.getElementById("guiaToast")?.classList.remove("on"); return; }
    if (a === "reset") { DB.config.guiaVistas = {}; DB.config.guia = true; guiaSalvar(); render(); guiaToast("Dicas reativadas."); return; }
    if (a === "perfil") { perfilAbrir(g.dataset.volta ? +g.dataset.volta : null); return; }
    if (a === "tutorial") { tutorialAbrir(0); return; }
    if (a === "tutv") { tutorialAbrir(+g.dataset.v); return; }
    if (a === "tutfim") { d.close(); return; }
    if (a === "tutir") { d.close(); const v = g.dataset.v; if (GRUPO_DE[v]) { GTAB[GRUPO_DE[v]] = v; V.page = GRUPO_DE[v]; } else V.page = v; render(); return; }
    if (a === "fav") { const id = g.dataset.v; DB.config.perfil = DB.config.perfil || {}; const f = DB.config.perfil.favs = DB.config.perfil.favs || []; const i = f.indexOf(id); if (i < 0) f.push(id); else f.splice(i, 1); guiaSalvar(); g.textContent = f.includes(id) ? "⭐ Favorita (tocar para remover)" : "☆ Favoritar"; return; }
    return;
  }
  const p = e.target.closest("[data-pf]");
  if (p && PF) {
    const a = p.dataset.pf, v = p.dataset.v;
    if (["areas", "publico", "abords"].includes(a)) { const L = PF[a], i = L.indexOf(v); if (i < 0) L.push(v); else L.splice(i, 1); p.classList.toggle("on"); return; }
    if (a === "fav") { if (!PF.favs.includes(v)) PF.favs.push(v); perfilFavs(); return; }
    if (a === "favx") { PF.favs = PF.favs.filter(x => x !== v); perfilFavs(); return; }
    if (a === "limpar") { PF.areas = []; PF.publico = []; PF.abords = []; PF.favs = []; perfilAbrir(PF.volta); return; }
    if (a === "depois" || a === "salvar") {
      if (a === "salvar") { DB.config.perfil = { areas: PF.areas, publico: PF.publico, abords: PF.abords, favs: PF.favs, feito: nowISO() }; guiaSalvar(); }
      const volta = PF.volta; PF = null;
      if (volta !== null && !DB.config.bemVindo) return bemVindo(volta);
      document.getElementById("dlg").close(); render(); return;
    }
    return;
  }
  /* dica rápida ao tocar em botões */
  if (!guiaOn()) return;
  const b = e.target.closest("[data-act]"); if (!b) return;
  const a = b.dataset.act, msg = GUIA_ACOES[a];
  if (msg && !GUIA_SESSAO.acao[a]) { GUIA_SESSAO.acao[a] = 1; guiaToast(msg); }
});
document.addEventListener("input", e => { if (e.target && e.target.id === "pfBusca") perfilBuscar(e.target.value); });

/* dicas ao abrir janelas */
(() => {
  const st = document.createElement("style");
  st.textContent = `.guia-card{border:1px solid var(--accent);background:var(--panel);border-radius:14px;padding:12px;margin:0 0 12px}
#guiaToast{position:fixed;left:50%;bottom:78px;transform:translate(-50%,20px);max-width:92vw;width:420px;background:var(--panel);color:var(--ink);border:1px solid var(--accent);border-radius:14px;padding:10px 12px;display:flex;gap:8px;align-items:flex-start;box-shadow:0 6px 24px rgba(0,0,0,.25);opacity:0;pointer-events:none;transition:.25s;z-index:10000}
#guiaToast.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}#guiaToast button{border:0;background:none;color:inherit;font-size:16px;cursor:pointer}
.guia-dlg{border:1px dashed var(--accent);border-radius:10px;padding:8px 10px;margin:0 0 10px;font-size:13px}
.chips{display:flex;flex-wrap:wrap;gap:6px}.chips .chip small{opacity:.7;margin-left:4px}
.btn.guia-on{border-color:var(--accent);background:var(--accent);color:#fff}`;
  document.head.appendChild(st);
  const d = document.getElementById("dlg"); if (!d) return;
  new MutationObserver(() => {
    if (!d.open || !guiaOn() || d.querySelector(".guia-dlg")) return;
    const h = d.querySelector("h1,h2,h3"); if (!h) return;
    const m = GUIA_DLG.find(([re]) => re.test(h.textContent)); if (!m) return;
    const x = document.createElement("div"); x.className = "guia-dlg"; x.textContent = "🧭 " + m[1]; h.insertAdjacentElement("afterend", x);
  }).observe(d, { childList: true, attributes: true, attributeFilter: ["open"] });
})();

/* ---------------- liga no render ---------------- */
(() => { const _r = render; render = function (...a) { _r.apply(this, a); try { guiaPosRender(); } catch (e) { } }; })();
