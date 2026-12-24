import { Sound } from "./audio.js";

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

export function toast(message) {
    const cont = $("#toast-container");
    if (!cont) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    cont.appendChild(el);
    setTimeout(() => el.remove(), 2900);
}

/* --- Modal --- */
let modalCleanup = [];

export function openModal(html) {
    const modal = $("#modal");
    const body = $("#dynamic-body");
    body.innerHTML = html;
    modal.hidden = false;
    modal.classList.add("active");
    document.body.classList.add("modal-open");
    setTimeout(() => {
        const first = $("button, input, [tabindex]", body);
        if (first) first.focus({ preventScroll: true });
    }, 60);
}

export function closeModal() {
    const modal = $("#modal");
    if (!modal) return;
    modal.classList.remove("active");
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    modalCleanup.forEach(fn => { try { fn(); } catch {} });
    modalCleanup = [];
    $("#dynamic-body").innerHTML = "";
    const target = $(".door.opened") || $(".door") || $("#back-to-door");
    if (target) target.focus({ preventScroll: true });
}

export function addModalCleanup(fn) {
    modalCleanup.push(fn);
}

export function initModal() {
    const modal = $("#modal");
    $("#close-modal").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    modal.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
        if (e.key === "Tab") trapFocus(e, modal);
    });
}

function trapFocus(e, container) {
    const focusables = $$(
        'button:not([disabled]), [href], input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])',
        container
    ).filter(el => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

/* --- Confeti --- */
export function launchConfetti(duration = 2200) {
    const canvas = $("#confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    canvas.style.display = "block";
    ctx.scale(dpr, dpr);

    const colors = ["#e5b85c", "#e0313f", "#f3d990", "#8f1d2c", "#ffffff", "#2e6f4e"];
    const pieces = Array.from({ length: 140 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * -window.innerHeight * 0.3,
        w: Math.random() * 8 + 4,
        h: Math.random() * 4 + 3,
        vx: Math.random() * 2 - 1,
        vy: Math.random() * 3 + 2,
        rot: Math.random() * Math.PI * 2,
        vrot: Math.random() * 0.2 - 0.1,
        color: colors[Math.floor(Math.random() * colors.length)]
    }));

    const start = performance.now();
    function frame(now) {
        const elapsed = now - start;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        pieces.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.rot += p.vrot;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        });
        if (elapsed < duration) {
            requestAnimationFrame(frame);
        } else {
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
            canvas.style.display = "none";
        }
    }
    requestAnimationFrame(frame);
}

export { $, $$ };