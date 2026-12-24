import { CONFIG } from "./config.js";
import { Store } from "./store.js";
import { Sound } from "./audio.js";
import { $, $$, initModal, openModal, closeModal, toast, launchConfetti } from "./ui.js";
import { buildCalendar, markDoorOpened, updateMosaicReveal } from "./calendar.js";
import { renderReward } from "./reward.js";

document.addEventListener("DOMContentLoaded", () => {
    // Textos dinámicos
    $("#door-recipient").textContent = CONFIG.recipient;
    $("#plaque-name").textContent = CONFIG.recipient;
    $("#calendar-recipient").textContent = CONFIG.recipient;
    $("#sender-name").textContent = CONFIG.sender;

    crearLuces();
    crearNieve();
    initModal();
    configurarPuerta();
    buildCalendar(handleOpenDay);
    configurarBotonesCalendario();
    updateMosaicReveal();

    // Si ya hay días completados, mostrar cuántos
    const opened = Store.openedCount();
    if (opened > 0) {
        setTimeout(() => toast(`Llevas ${opened}/24 días completados ✨`), 800);
    }
});

/* --- Puerta --- */
function configurarPuerta() {
    const door = $("#main-door");
    const abrir = () => {
        if (door.classList.contains("open")) return;
        Sound.unlock();
        door.classList.add("open");
        setTimeout(() => {
            $("#door-screen").classList.remove("active");
            $("#calendar-screen").classList.add("active");
            const first = $(".door");
            if (first) first.focus({ preventScroll: true });
        }, 950);
    };
    door.addEventListener("click", abrir);
    door.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(); }
    });
}

/* --- Botones del calendario --- */
function configurarBotonesCalendario() {
    $("#back-to-door").addEventListener("click", () => {
        Sound.click();
        $("#calendar-screen").classList.remove("active");
        $("#door-screen").classList.add("active");
        $("#main-door").classList.remove("open");
        $("#main-door").focus({ preventScroll: true });
    });

    $("#reset-progress").addEventListener("click", () => {
        if (!confirm("¿Seguro que quieres reiniciar todo el progreso? Esta acción no se puede deshacer.")) return;
        Store.reset();
        $$(".door").forEach(d => d.classList.remove("opened"));
        updateMosaicReveal();
        toast("Progreso reiniciado 🔄");
        Sound.click();
    });
}

/* --- Abrir un día --- */
function handleOpenDay(day, doorElement) {
    Sound.click();

    // Fase 1: cada día abre directamente la recompensa (en fases 2-5 irá precedido del juego)
    const html = renderReward(day, (completedDay) => {
        markDoorOpened(completedDay);
        closeModal();
        launchConfetti(1800);
        if (Store.openedCount() >= 24) {
            setTimeout(() => toast("¡Completaste los 24 días! 🎄✨"), 600);
        }
    });
    openModal(html);
}

/* --- Luces y nieve --- */
function crearLuces() {
    const row = $("#lights-row");
    if (!row) return;
    const colores = ["#ff4d4d","#ffd93d","#4dd2ff","#6bff6b","#ff9f43","#e056fd"];
    for (let i = 0; i < 24; i++) {
        const bulb = document.createElement("div");
        bulb.className = "light-bulb";
        const c = colores[i % colores.length];
        bulb.style.background = c;
        bulb.style.color = c;
        bulb.style.animationDelay = `${i * 0.15}s`;
        row.appendChild(bulb);
    }
}

function crearNieve() {
    const cont = $("#snow-container");
    if (!cont) return;
    const flakes = ["❄","•","❅","✧"];
    for (let i = 0; i < 35; i++) {
        const s = document.createElement("div");
        s.className = "snowflake";
        s.textContent = flakes[i % flakes.length];
        s.style.left = `${Math.random() * 100}vw`;
        s.style.fontSize = `${Math.random() * 10 + 8}px`;
        s.style.animationDuration = `${Math.random() * 6 + 5}s`;
        s.style.animationDelay = `${Math.random() * 5}s`;
        cont.appendChild(s);
    }
}