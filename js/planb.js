/* Mi plan B: planes «si pasa X, entonces haré Y» para los momentos difíciles.

   Por qué: decidir de antemano qué harás en una situación concreta
   («implementation intentions») ayuda a comer más sano. En el metaanálisis
   de Adriaanse et al. (Appetite, 2011; 23 estudios) el efecto fue medio
   (d = 0,51) para comer más sano y menor (d = 0,29) para dejar de comer
   cosas poco sanas, así que cada plan está escrito en positivo: qué haces,
   no qué evitas.

   El usuario elige sus momentos difíciles y puede reescribir el «entonces»
   con sus palabras. En el resumen sale una tarjeta con el plan que más
   encaja con la hora y el día; si el plan tiene algo que abrir (una receta
   rápida, la nevera, comer fuera...) va un botón directo. */

const PLANB_SITUATIONS = [
  { key: "tarde", emoji: "🌙", when: "Si llego tarde y sin ganas de cocinar", then: "me hago lo más rápido de mi plan en vez de pedir comida." },
  { key: "hambre", emoji: "🍎", when: "Si me entra hambre entre horas", then: "me tomo la merienda de mi plan o una fruta con un yogur." },
  { key: "noche", emoji: "🛋️", when: "Si me apetece picar por la noche", then: "me preparo una infusión y cierro la cocina hasta mañana." },
  { key: "dulce", emoji: "🍫", when: "Si me apetece algo dulce", then: "tomo fruta con dos onzas de chocolate negro, sentado y sin prisa." },
  { key: "fuera", emoji: "🍽️", when: "Si como fuera de casa", then: "pido un plato con proteína y verdura y bebo agua." },
  { key: "finde", emoji: "🎉", when: "Si tengo una cena o un plan el fin de semana", then: "lo disfruto y el resto del día como lo normal, sin saltarme comidas." },
  { key: "compra", emoji: "🧊", when: "Si se me acaba la compra", then: "miro qué puedo cocinar con lo que tengo en casa." },
  { key: "estres", emoji: "😮‍💨", when: "Si estoy estresado o cansado", then: "salgo a caminar 10 minutos antes de abrir la nevera." },
];

const PLANB_BY_KEY = Object.fromEntries(PLANB_SITUATIONS.map((s) => [s.key, s]));
const PLANB_CUSTOM_MAX = 140;

let planbOffset = 0;

function planbState() {
  if (!state.planB || typeof state.planB !== "object") state.planB = { picked: [], custom: {}, used: 0 };
  if (!Array.isArray(state.planB.picked)) state.planB.picked = [];
  if (!state.planB.custom || typeof state.planB.custom !== "object") state.planB.custom = {};
  state.planB.picked = state.planB.picked.filter((k) => PLANB_BY_KEY[k]);
  return state.planB;
}

function planbEsc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function planbThen(key) {
  const custom = planbState().custom[key];
  return custom && custom.trim() ? custom.trim() : PLANB_BY_KEY[key].then;
}

/* La comida más rápida de lo que queda de semana (comida o cena), para
   «si llego tarde». Devuelve { dayIdx, slotKey, name, mins } o null. */
function planbQuickest() {
  if (!state.plan) return null;
  let best = null;
  const from = todayPlanIndex();
  for (let d = from; d < state.plan.length; d++) {
    for (const slotKey of ["cena", "comida"]) {
      if (!state.plan[d] || !state.plan[d][slotKey]) continue;
      const r = getRecipeInfo(state.plan[d][slotKey]).recipe;
      const mins = recipeCookMins(r);
      if (!mins) continue;
      if (!best || mins < best.mins) best = { dayIdx: d, slotKey, name: r.name, mins };
    }
  }
  return best;
}

/* Lo que se puede abrir desde cada plan, si existe en esta versión de la app */
function planbAction(key) {
  if (key === "tarde") {
    const q = planbQuickest();
    if (q) return { label: `⚡ ${q.name} · ${q.mins} min`, run: () => openRecipeSheet(q.dayIdx, q.slotKey) };
  }
  if (key === "hambre" && state.plan) {
    const d = todayPlanIndex();
    if (state.plan[d] && state.plan[d].merienda) {
      const r = getRecipeInfo(state.plan[d].merienda).recipe;
      return { label: `🍎 ${r.name}`, run: () => openRecipeSheet(d, "merienda") };
    }
  }
  if (key === "fuera" && typeof openEatOutSheet === "function") {
    return { label: "🍽️ Qué pedir fuera", run: () => openEatOutSheet() };
  }
  if (key === "compra" && typeof openFridgeSheet === "function") {
    return { label: "🧊 Cocinar con lo que tengo", run: () => openFridgeSheet() };
  }
  return null;
}

/* El plan que más encaja ahora: por la noche, picar o llegar tarde; por la
   tarde, el hambre entre horas; viernes a domingo, los planes del finde. */
function planbRanked(now = new Date()) {
  const picked = planbState().picked;
  if (!picked.length) return [];
  const h = now.getHours();
  const dow = now.getDay(); // 0 domingo
  const score = (k) => {
    if (k === "noche" && (h >= 21 || h < 2)) return 5;
    if (k === "tarde" && h >= 18 && h < 22) return 5;
    if (k === "hambre" && h >= 16 && h < 20) return 4;
    if (k === "hambre" && h >= 11 && h < 13) return 3;
    if (k === "finde" && (dow === 5 || dow === 6 || dow === 0)) return 4;
    if (k === "fuera" && h >= 12 && h < 16) return 3;
    if (k === "compra" && dow === 0) return 3;
    return 1;
  };
  return [...picked].sort((a, b) => score(b) - score(a));
}

function planbCardHtml() {
  const ranked = planbRanked();
  if (!ranked.length) {
    return `
      <div class="planb-card planb-empty" id="planb-card">
        <div class="planb-emoji" aria-hidden="true">🛟</div>
        <div class="planb-body">
          <span class="planb-kicker">Mi plan B</span>
          <p class="planb-text">Decide hoy qué harás en tus momentos difíciles. Tener un «si pasa esto, haré esto» ayuda a cumplir.</p>
          <button type="button" class="btn small" id="planb-setup">Preparar mi plan B · 1 min</button>
        </div>
      </div>`;
  }
  const key = ranked[planbOffset % ranked.length];
  const s = PLANB_BY_KEY[key];
  const action = planbAction(key);
  return `
    <div class="planb-card" id="planb-card" data-key="${key}">
      <div class="planb-emoji" aria-hidden="true">${s.emoji}</div>
      <div class="planb-body" aria-live="polite">
        <span class="planb-kicker">🛟 Mi plan B</span>
        <p class="planb-when">${s.when}</p>
        <p class="planb-then"><span class="planb-then-word">entonces</span> <span>${planbEsc(planbThen(key))}</span></p>
        <div class="planb-actions">
          ${action ? `<button type="button" class="btn small" id="planb-go">${planbEsc(action.label)}</button>` : ""}
          <button type="button" class="btn secondary small" id="planb-used">✓ Me ha servido</button>
          <button type="button" class="btn ghost small" id="planb-edit">Editar</button>
        </div>
      </div>
      ${ranked.length > 1 ? `<button type="button" class="tip-next planb-next" id="planb-next" aria-label="Otro plan">↻</button>` : ""}
    </div>`;
}

function refreshPlanbCard() {
  const card = document.getElementById("planb-card");
  if (!card) return;
  const tmp = document.createElement("div");
  tmp.innerHTML = planbCardHtml();
  const fresh = tmp.firstElementChild;
  card.replaceWith(fresh);
  bindPlanbCard(fresh.parentElement || document);
  return fresh;
}

function bindPlanbCard(root) {
  const card = root.querySelector("#planb-card");
  if (!card) return;
  const setup = card.querySelector("#planb-setup");
  if (setup) setup.addEventListener("click", () => openPlanbSheet());
  const edit = card.querySelector("#planb-edit");
  if (edit) edit.addEventListener("click", () => openPlanbSheet());
  const go = card.querySelector("#planb-go");
  if (go) {
    go.addEventListener("click", () => {
      const action = planbAction(card.dataset.key);
      track("planb-abrir");
      if (action) action.run();
    });
  }
  const used = card.querySelector("#planb-used");
  if (used) {
    used.addEventListener("click", () => {
      const pb = planbState();
      pb.used = (pb.used || 0) + 1;
      pb.lastUsed = todayIso();
      saveState();
      buzz(15);
      track("planb-servido");
      showToast(pb.used === 1 ? "🛟 ¡Bien hecho! Así se cumple en los días difíciles." : `🛟 Tu plan B te ha servido ${pb.used} veces`);
      used.disabled = true;
      used.textContent = "✓ Apuntado";
    });
  }
  const next = card.querySelector("#planb-next");
  if (next) {
    next.addEventListener("click", () => {
      planbOffset++;
      buzz(6);
      const fresh = refreshPlanbCard();
      const btn = fresh && fresh.querySelector("#planb-next");
      if (btn) btn.focus({ preventScroll: true });
    });
  }
}

function openPlanbSheet() {
  track("planb-editar");
  const pb = planbState();
  const body = document.getElementById("sheet-body");
  body.innerHTML = `
    <span class="tag">🛟 Mi plan B</span>
    <h3>Tus momentos difíciles</h3>
    <p class="hint">Marca los que te pasan a menudo. Puedes cambiar el «entonces» por lo que de verdad harías tú: lo que decides con tus palabras se cumple más.</p>
    <div class="planb-list">
      ${PLANB_SITUATIONS.map((s) => {
        const on = pb.picked.includes(s.key);
        return `
        <div class="planb-item ${on ? "on" : ""}" data-key="${s.key}">
          <label class="planb-pick">
            <input type="checkbox" ${on ? "checked" : ""} data-planb-pick="${s.key}">
            <span class="planb-item-emoji" aria-hidden="true">${s.emoji}</span>
            <span class="planb-item-when">${s.when}</span>
          </label>
          <label class="planb-then-field">
            <span class="planb-then-label">entonces…</span>
            <textarea rows="2" maxlength="${PLANB_CUSTOM_MAX}" data-planb-then="${s.key}" placeholder="${planbEsc(s.then)}">${planbEsc(pb.custom[s.key] || "")}</textarea>
          </label>
        </div>`;
      }).join("")}
    </div>
    <button type="button" class="btn block" id="planb-save">Guardar mi plan B</button>
    <p class="hint planb-source">Basado en los planes «si… entonces…» (implementation intentions): en 23 estudios ayudaron a comer más sano. <a href="https://www.aprifel.com/fr/resume-scientifique/do-implementation-intentions-help-to-eat-a-healthy-diet-a-systematic/" target="_blank" rel="noopener">Adriaanse et al., 2011</a></p>
  `;
  body.querySelectorAll("[data-planb-pick]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const item = cb.closest(".planb-item");
      item.classList.toggle("on", cb.checked);
      if (cb.checked) {
        const ta = item.querySelector("textarea");
        // al marcarlo, el «entonces» queda a la vista para personalizarlo
        if (ta && window.matchMedia && window.matchMedia("(pointer: fine)").matches) ta.focus({ preventScroll: true });
      }
    });
  });
  body.querySelector("#planb-save").addEventListener("click", () => {
    pb.picked = [...body.querySelectorAll("[data-planb-pick]")].filter((cb) => cb.checked).map((cb) => cb.dataset.planbPick);
    body.querySelectorAll("[data-planb-then]").forEach((ta) => {
      const v = ta.value.replace(/\s+/g, " ").trim().slice(0, PLANB_CUSTOM_MAX);
      if (v) pb.custom[ta.dataset.planbThen] = v;
      else delete pb.custom[ta.dataset.planbThen];
    });
    saveState();
    track("planb-guardado");
    planbOffset = 0;
    closeSheet();
    refreshPlanbCard();
    showToast(pb.picked.length ? `🛟 Plan B listo: ${pb.picked.length} ${pb.picked.length === 1 ? "situación" : "situaciones"}` : "Plan B vacío");
  });
  openSheet();
}
