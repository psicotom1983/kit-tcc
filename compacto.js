/* Kit Clínico TCC — telas mais limpas (v3.31)
   1) Blocos (cards) grandes ganham ＋/− no título; a escolha fica salva.
   2) Fileiras com muitos botões mostram 4 e um "＋ mais" para o resto. */
(() => {
  const st = document.createElement("style");
  st.textContent = `.dobra-b{float:right;border:1px solid var(--line);background:var(--panel);color:inherit;border-radius:8px;min-width:32px;height:28px;font-size:18px;line-height:1;cursor:pointer;margin-left:8px}
.dobra-f>:not(h3):not(h2){display:none!important}
.mais-b{border:1px dashed var(--accent)!important}.mais-x{display:none!important}`;
  document.head.appendChild(st);
  const chave = (c, h) => (typeof V !== "undefined" ? V.page + (V.tab || "") : "") + "|" + h.textContent.replace(/[＋−]/g, "").trim().slice(0, 40);
  function dobras() {
    const main = document.querySelector("main"); if (!main) return;
    DB.config.dobras = DB.config.dobras || {};
    const cards = [...main.querySelectorAll(".card")].filter(c => !c.closest("dialog") && c.firstElementChild && c.firstElementChild.tagName === "H3" && !c.querySelector(".dobra-b"));
    const grande = cards.filter(c => c.scrollHeight > 160);
    grande.forEach((c, i) => {
      const h = c.firstElementChild, k = chave(c, h);
      let f = DB.config.dobras[k];
      if (f === undefined) f = grande.length >= 4 && i > 0;       // muitos blocos: só o primeiro aberto
      const b = document.createElement("button"); b.type = "button"; b.className = "dobra-b"; b.dataset.k = k;
      h.insertBefore(b, h.firstChild);
      aplica(c, b, f);
    });
    main.querySelectorAll(".card .row, main > .row").forEach(r => {
      if (r.dataset.mais || r.closest("dialog") || r.closest("header")) return;
      const bs = [...r.children].filter(x => x.tagName === "BUTTON" && x.classList.contains("btn"));
      if (bs.length < 6 || bs.length !== r.children.length) return;
      r.dataset.mais = "1"; const extra = bs.slice(4);
      extra.forEach(x => x.classList.add("mais-x"));
      const m = document.createElement("button"); m.type = "button"; m.className = "btn mais-b"; m.textContent = "＋ mais (" + extra.length + ")";
      m.onclick = () => { const a = extra[0].classList.contains("mais-x"); extra.forEach(x => x.classList.toggle("mais-x", !a)); m.textContent = a ? "− menos" : "＋ mais (" + extra.length + ")"; };
      r.insertBefore(m, bs[4]);
    });
  }
  function aplica(c, b, fechado) { c.classList.toggle("dobra-f", fechado); b.textContent = fechado ? "＋" : "−"; b.setAttribute("aria-label", fechado ? "Abrir bloco" : "Fechar bloco"); }
  document.addEventListener("click", e => {
    const b = e.target.closest(".dobra-b"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const c = b.closest(".card"), f = !c.classList.contains("dobra-f");
    aplica(c, b, f); DB.config.dobras[b.dataset.k] = f; try { touch(); save(); } catch (x) { }
  }, true);
  const _r = render; render = function (...a) { _r.apply(this, a); try { dobras(); } catch (e) { } };
})();
