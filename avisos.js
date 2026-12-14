/* =====================================================================
   Kit Clínico TCC — AVISOS POR E-MAIL / WHATSAPP (kit fechado)
   Usa um "robô" grátis do Google (Apps Script) que o próprio usuário
   configura uma vez: o Kit manda pra ele a lista de lembretes (só
   horário e código do paciente) e o robô, sozinho, manda o e-mail
   (grátis) e/ou o WhatsApp (precisa de Twilio, pago) na hora certa —
   mesmo com o kit fechado. Nada daqui toca nos dados do cofre além
   do endereço/código salvos em DB.config.aviso.
   ===================================================================== */
"use strict";

function avisoCfg() { return (DB.config.aviso = DB.config.aviso || { url: "", token: "", email: "", whats: "", emailOn: false, whatsOn: false }); }

/* lembretes dos próximos dias que ainda não foram respondidos/concluídos */
function avisosProximos(dias) {
  if (typeof agOcc !== "function" || !DB) return [];
  const now = new Date(), until = new Date(now.getTime() + (dias || 10) * 86400000);
  return agOcc(now, until)
    .filter(o => (o.ev.lembretes || []).length && !(o.ev.ack || {})[o.date] && !(o.ev.st || {})[o.date])
    .map(o => ({ key: o.key, quando: o.start.toISOString(), texto: agTitulo(o.ev) }));
}

let AVISO_ULTIMO = 0, AVISO_ENVIANDO = false;
async function avisosSync(forcar) {
  const c = DB && DB.config && DB.config.aviso;
  if (!c || !c.url || !c.token || (!c.emailOn && !c.whatsOn)) return;
  if (!forcar && Date.now() - AVISO_ULTIMO < 10 * 60000) return;
  if (AVISO_ENVIANDO) return;
  AVISO_ENVIANDO = true; AVISO_ULTIMO = Date.now();
  try {
    await fetch(c.url, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ token: c.token, acao: "sync", email: c.emailOn ? c.email : "", whats: c.whatsOn ? c.whats : "", lembretes: avisosProximos(10) })
    });
  } catch (e) { /* sem internet ou robô fora do ar: tenta de novo no próximo ciclo, não interrompe o kit */ }
  finally { AVISO_ENVIANDO = false; }
}
async function avisosTestar() {
  const c = avisoCfg();
  if (!c.url || !c.token) { alert("Preencha o endereço (URL) e o código secreto do robô primeiro."); return; }
  if (!c.emailOn && !c.whatsOn) { alert("Ligue pelo menos um aviso (e-mail ou WhatsApp) e preencha o destino."); return; }
  try {
    await fetch(c.url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ token: c.token, acao: "teste", email: c.emailOn ? c.email : "", whats: c.whatsOn ? c.whats : "" }) });
    alert("Pedido de teste enviado! Confira o e-mail/WhatsApp em alguns segundos. Se não chegar, revise o endereço, o código secreto e os acionadores no Apps Script.");
  } catch (e) { alert("Não consegui falar com o endereço configurado: " + e.message); }
}

/* ---------- código pronto do "robô" (Google Apps Script), pra copiar/baixar ---------- */
const AVISO_GS = `/* Kit Clínico TCC — robô de avisos (Google Apps Script)
   Como configurar (uma vez só):
   1) Acesse script.google.com → Novo projeto → apague o conteúdo e cole este código inteiro.
   2) No relógio/engrenagem "Configurações do projeto" (ou Arquivo → Propriedades do projeto) →
      "Propriedades do script" → adicione:
        TOKEN = invente um código secreto (cole o mesmo campo "Código secreto" no Kit)
      Só se for usar WhatsApp (precisa de conta paga no Twilio, com número de WhatsApp aprovado):
        TWILIO_SID, TWILIO_AUTH, TWILIO_FROM (ex.: whatsapp:+14155238886)
   3) Botão azul "Implantar" → "Nova implantação" → tipo "Aplicativo da Web" →
      Executar como "Eu", Quem pode acessar "Qualquer pessoa" → Implantar.
      Autorize o acesso quando pedir. Copie a URL gerada e cole no Kit (Configurações → Avisos).
   4) No menu "Acionadores" (ícone de relógio, à esquerda) → "+ Adicionar acionador" →
      função "verificarEnviar" → evento "baseado em tempo" → "a cada 5 minutos" → Salvar.
   Pronto: o robô passa a checar sozinho, mesmo com o Kit fechado. */

function doPost(e) {
  const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
  const props = PropertiesService.getScriptProperties();
  if (body.token !== props.getProperty("TOKEN")) return ContentService.createTextOutput("não autorizado");
  if (body.acao === "teste") {
    if (body.email) enviarEmail(body.email, "Kit TCC — teste", "Este é um aviso de teste do Kit Clínico TCC. Se você recebeu isto, o e-mail está funcionando.");
    if (body.whats) enviarWhatsApp(body.whats, "Kit TCC — teste: o WhatsApp está funcionando.");
    return ContentService.createTextOutput("ok-teste");
  }
  if (body.acao === "sync") {
    const sheet = planilha();
    const linhas = sheet.getDataRange().getValues(), existentes = {};
    for (let i = 1; i < linhas.length; i++) existentes[linhas[i][0]] = i + 1;
    (body.lembretes || []).forEach(l => {
      const linha = [l.key, l.quando, l.texto, body.email || "", body.whats || "", false];
      if (existentes[l.key]) sheet.getRange(existentes[l.key] + 1, 1, 1, 6).setValues([linha]);
      else sheet.appendRow(linha);
    });
    const chaves = new Set((body.lembretes || []).map(l => l.key));
    const atuais = sheet.getDataRange().getValues();
    for (let i = atuais.length - 1; i >= 1; i--) if (!chaves.has(atuais[i][0]) && !atuais[i][5]) sheet.deleteRow(i + 1);
    return ContentService.createTextOutput("ok-sync");
  }
  return ContentService.createTextOutput("ação desconhecida");
}
function planilha() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty("SHEET_ID"), ss = null;
  try { if (id) ss = SpreadsheetApp.openById(id); } catch (e) {}
  if (!ss) { ss = SpreadsheetApp.create("Kit TCC - Avisos"); props.setProperty("SHEET_ID", ss.getId()); ss.getSheets()[0].appendRow(["chave", "quando", "texto", "email", "whats", "enviado"]); }
  return ss.getSheets()[0];
}
function enviarEmail(destino, assunto, texto) { try { MailApp.sendEmail(destino, assunto, texto); } catch (e) {} }
function enviarWhatsApp(numero, texto) {
  const props = PropertiesService.getScriptProperties();
  const sid = props.getProperty("TWILIO_SID"), auth = props.getProperty("TWILIO_AUTH"), de = props.getProperty("TWILIO_FROM");
  if (!sid || !auth || !de) return; /* WhatsApp não configurado (precisa de conta Twilio paga) */
  try {
    UrlFetchApp.fetch(\`https://api.twilio.com/2010-04-01/Accounts/\${sid}/Messages.json\`, {
      method: "post", headers: { Authorization: "Basic " + Utilities.base64Encode(sid + ":" + auth) },
      payload: { From: de, To: "whatsapp:" + String(numero).replace(/\\D/g, ""), Body: texto }, muteHttpExceptions: true
    });
  } catch (e) {}
}
function verificarEnviar() {
  const sheet = planilha(), linhas = sheet.getDataRange().getValues(), agora = new Date();
  for (let i = 1; i < linhas.length; i++) {
    const [chave, quando, texto, email, whats, enviado] = linhas[i];
    if (enviado || !quando || new Date(quando) > agora) continue;
    const hora = Utilities.formatDate(new Date(quando), Session.getScriptTimeZone(), "dd/MM/yyyy HH:mm");
    if (email) enviarEmail(email, "⏰ Kit TCC — lembrete", texto + "\\n\\nHorário: " + hora);
    if (whats) enviarWhatsApp(whats, "⏰ Kit TCC: " + texto + " (" + hora + ")");
    sheet.getRange(i + 1, 6).setValue(true);
  }
}
`;

function avisosCard() {
  const c = avisoCfg();
  return `<div class="card"><h3>🔔 Avisos por e-mail / WhatsApp (mesmo com o kit fechado)</h3>
  <p style="margin-top:0">Um "robô" grátis do Google (Apps Script) fica de olho sozinho e manda o aviso na hora certa, mesmo com o kit fechado. Configure o robô uma vez (veja o código abaixo) e cole aqui o endereço e o código secreto dele.</p>
  <div class="row"><button class="btn" data-act="avisoCodigo">📋 Ver / copiar o código do robô</button><button class="btn" data-act="avisoBaixarGs">⬇ Baixar o código (.gs)</button></div>
  <div class="g2" style="margin-top:8px">${fld(c, "url", "Endereço do robô (URL do Web App)", "text", { ph: "https://script.google.com/macros/s/.../exec" })}${fld(c, "token", "Código secreto (igual ao do robô)", "password")}</div>
  <div class="g2">${fld(c, "emailOn", "Avisar por e-mail (grátis)", "check")}${fld(c, "email", "Seu e-mail", "text", { ph: "voce@gmail.com" })}</div>
  <div class="g2">${fld(c, "whatsOn", "Avisar por WhatsApp (precisa de Twilio, pago)", "check")}${fld(c, "whats", "Seu WhatsApp (com DDI, ex.: 5527...)", "text", { ph: "55279..." })}</div>
  <div class="row"><button class="btn" data-act="avisoTestar">🔔 Testar agora</button></div>
  <p class="ref">O kit manda pro robô só o horário e o código do paciente (nunca nome, nunca anotações).</p></div>`;
}
document.addEventListener("click", async e => {
  const el = e.target.closest("[data-act]"); if (!el || !el.dataset.act.startsWith("aviso")) return;
  const a = el.dataset.act;
  if (a === "avisoTestar") { el.disabled = true; await avisosTestar(); el.disabled = false; return; }
  if (a === "avisoBaixarGs") { download("kit-tcc-robo-avisos.gs", AVISO_GS, "text/plain"); return; }
  if (a === "avisoCodigo") {
    const dlg = $("#dlg");
    dlg.innerHTML = `<h2 style="margin-top:0">📋 Código do robô (Google Apps Script)</h2>
    <p>Copie tudo abaixo e cole em <a href="https://script.google.com/" target="_blank" rel="noopener">script.google.com</a> → Novo projeto. As instruções de configuração estão nos comentários do próprio código.</p>
    <textarea readonly style="width:100%;height:260px;font-family:monospace;font-size:12px" onclick="this.select()">${esc(AVISO_GS)}</textarea>
    <div class="row" style="justify-content:flex-end;margin-top:12px">
    <button class="btn" data-act="avisoBaixarGs">⬇ Baixar .gs</button>
    <button class="btn pri" data-act="avisoCopiarGs">📋 Copiar</button>
    <button class="btn" data-act="closeDlg">Fechar</button></div>`;
    dlg.showModal(); return;
  }
  if (a === "avisoCopiarGs") { try { await navigator.clipboard.writeText(AVISO_GS); el.textContent = "Copiado ✓"; } catch (x) { alert("Não foi possível copiar — selecione o texto e copie manualmente."); } return; }
});
