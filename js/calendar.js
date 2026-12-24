import { CONFIG } from "./config.js";
import { Store } from "./store.js";
import { $, $$ } from "./ui.js";

const VISUALES = [
    { emoji: "🐶", bg: "#c92a3e" }, { emoji: "🃏", bg: "#2e6f4e" },
    { emoji: "🎄", bg: "#1e6b34" }, { emoji: "🔍", bg: "#4a7c9b" },
    { emoji: "❤️", bg: "#8f1d2c" }, { emoji: "❄️", bg: "#5c8aa6" },
    { emoji: "🔠", bg: "#6f4e37" }, { emoji: "👀", bg: "#9e1c2c" },
    { emoji: "🐥", bg: "#c79a2e" }, { emoji: "🎡", bg: "#b8860b" },
    { emoji: "❌", bg: "#3b4d7a" }, { emoji: "🔢", bg: "#2f5d50" },
    { emoji: "🎅", bg: "#d92b3a" }, { emoji: "🎨", bg: "#c92a6e" },
    { emoji: "🎈", bg: "#4a7c9b" }, { emoji: "🎵", bg: "#5c3317" },
    { emoji: "💎", bg: "#2b5c7a" }, { emoji: "🧠", bg: "#6e4720" },
    { emoji: "🎁", bg: "#9e6b4a" }, { emoji: "🎅", bg: "#a31822" },
    { emoji: "💬", bg: "#7a8fa6" }, { emoji: "🔐", bg: "#3d2b1f" },
    { emoji: "⭐", bg: "#b8860b" }, { emoji: "🎄", bg: "#8f1d2c" }
];

const POSICIONES = [
    "pos-tl","pos-br","pos-tr","pos-bl","pos-tc","pos-bc",
    "pos-ml","pos-mr","pos-tl","pos-br","pos-tr","pos-bl",
    "pos-tc","pos-bc","pos-ml","pos-mr","pos-tl","pos-br",
    "pos-tr","pos-bl","pos-tc","pos-bc","pos-ml","pos-br"
];

export function buildCalendar(onOpenDay) {
    const grid = $("#calendar-grid");
    grid.innerHTML = "";

    const hoy = new Date();
    const esDiciembre = hoy.getMonth() === 11;
    const diaActual = esDiciembre ? hoy.getDate() : 0;

    for (let i = 1; i <= 24; i++) {
        const door = document.createElement("button");
        door.type = "button";
        const borde = i === 24 ? "border-gold" : ["border-red","border-burgundy","border-cream","border-gold"][(i - 1) % 4];
        door.className = `door door-${i} ${borde} ${POSICIONES[i - 1]}`;
        door.setAttribute("aria-label", `Día ${i} de diciembre`);
        door.dataset.day = i;

        const visual = VISUALES[i - 1];
        door.innerHTML = `
            <span class="door-bg" style="background: linear-gradient(145deg, ${visual.bg}, #1a0b0e); color:#fff;" aria-hidden="true">
                <span>${visual.emoji}</span>
            </span>
            <span class="door-number" aria-hidden="true">${String(i).padStart(2, "0")}</span>
        `;

        const bloqueado = !CONFIG.testMode && i > diaActual;
        if (bloqueado) {
            door.classList.add("locked");
            door.disabled = true;
        }
        if (Store.isOpened(i)) door.classList.add("opened");

        door.addEventListener("click", () => {
            if (bloqueado) return;
            onOpenDay(i, door);
        });

        grid.appendChild(door);
    }

    updateMosaicReveal();
}

export function markDoorOpened(day) {
    const door = $(`.door-${day}`);
    if (door) door.classList.add("opened");
    Store.markOpened(day);
    updateMosaicReveal();
}

/* Revela progresivamente el mosaico según días completados */
export function updateMosaicReveal() {
    const reveal = $("#mosaic-reveal");
    if (!reveal) return;

    const opened = Store.load().opened;
    const total = opened.length;

    if (total === 0) {
        reveal.style.opacity = "0";
        reveal.classList.remove("complete");
        return;
    }

    // Fondo con imagen (con fallback si no carga)
    reveal.style.backgroundImage = `url("${CONFIG.images.mosaic}")`;
    reveal.style.opacity = String(Math.min(0.15 + (total / 24) * 0.85, 1));

    // Máscara radial que crece con los días completados
    const percent = (total / 24) * 100;
    reveal.style.clipPath = `circle(${percent}% at 50% 50%)`;
    reveal.style.webkitClipPath = `circle(${percent}% at 50% 50%)`;

    if (total >= 24) {
        reveal.style.clipPath = "none";
        reveal.style.webkitClipPath = "none";
        reveal.classList.add("complete");
    } else {
        reveal.classList.remove("complete");
    }
}