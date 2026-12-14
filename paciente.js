/* =====================================================================
   Kit Clínico TCC — página do(a) paciente (check-in entre sessões)
   Página independente do prontuário: não lê nem grava nada do cofre do
   terapeuta. Tudo roda só neste aparelho; a senha nunca sai daqui — ela
   só serve para criptografar o arquivo que o(a) paciente baixa e envia
   de volta (WhatsApp/e-mail) ao(à) terapeuta.
   ===================================================================== */
"use strict";
const te = new TextEncoder();
const b64 = buf => { const a = new Uint8Array(buf); let s = ""; for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i + 0x8000)); return btoa(s); };
async function kek(secret, salt, it) {
  const base = await crypto.subtle.importKey("raw", te.encode(secret), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: it, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
}
async function cifrar(senha, obj) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), it = 600000;
  const k = await kek(senha, salt, it);
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, te.encode(JSON.stringify(obj)));
  return JSON.stringify({ v: 1, it, salt: b64(salt), iv: b64(iv), ct: b64(ct) });
}
const $ = s => document.querySelector(s);
const hoje = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
const params = new URLSearchParams(location.search);
const PID = params.get("p") || "";
let SENHA = "";

function telaSenha() {
  $("#app").innerHTML = `
  <h1>👤 Check-in entre sessões</h1>
  <p>Digite a senha combinada com seu(sua) terapeuta.</p>
  <label>Senha<input id="senha" type="password" autocomplete="off" autocapitalize="off"></label>
  <button id="btEntrar" class="pri">Entrar</button>
  <p class="ref">Ninguém além de você e seu(sua) terapeuta vê o que você escrever aqui.</p>`;
  $("#btEntrar").onclick = () => { const s = $("#senha").value.trim(); if (!s) return; SENHA = s; telaForm(); };
  $("#senha").addEventListener("keydown", e => { if (e.key === "Enter") $("#btEntrar").click(); });
}
function telaForm() {
  $("#app").innerHTML = `
  <h1>👤 Check-in entre sessões</h1>
  <p class="ref">${hoje().split("-").reverse().join("/")}</p>
  <label>Como está seu humor hoje? (0 = muito ruim, 10 = muito bom)
  <input id="humor" type="range" min="0" max="10" value="5">
  <output id="humorV" style="display:block;text-align:center;font-size:22px;font-weight:700">5</output></label>
  <label>O que aconteceu desde a última vez (situações, altos e baixos)?
  <textarea id="situacao" rows="4" placeholder="Escreva livremente..."></textarea></label>
  <label>Teve algum pensamento que te incomodou? (opcional)
  <textarea id="pensamento" rows="3" placeholder="Ex.: 'não vou dar conta', 'ninguém gosta de mim'..."></textarea></label>
  <button id="btEnviar" class="pri">Gerar arquivo para enviar</button>
  <p class="ref">Ao tocar no botão, um arquivo criptografado será baixado. Envie esse arquivo para seu(sua) terapeuta (WhatsApp ou e-mail) — só ele(a) consegue abrir, com a mesma senha.</p>`;
  $("#humor").oninput = e => { $("#humorV").textContent = e.target.value; };
  $("#btEnviar").onclick = enviar;
}
async function enviar() {
  const dados = { data: hoje(), humor: $("#humor").value, situacao: $("#situacao").value.trim(), pensamento: $("#pensamento").value.trim() };
  if (!dados.situacao && !dados.pensamento) { alert("Escreva ao menos um pouco sobre o que aconteceu."); return; }
  const blob = await cifrar(SENHA, dados);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([blob], { type: "application/json" }));
  a.download = `ficha-${(PID || "paciente").slice(0, 8)}-${hoje()}.ficha`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  $("#app").innerHTML = `<h1>✓ Arquivo gerado</h1><p>Agora envie o arquivo baixado (<b>.ficha</b>) para seu(sua) terapeuta, por WhatsApp ou e-mail.</p>
  <button id="btNovo" class="pri">Preencher outro check-in</button>`;
  $("#btNovo").onclick = telaSenha;
}
if (!PID) {
  $("#app").innerHTML = `<h1>👤 Check-in entre sessões</h1><p>Este link parece incompleto. Peça a seu(sua) terapeuta o link correto.</p>`;
} else telaSenha();
