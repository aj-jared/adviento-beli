import { CONFIG } from "./config.js";
import { Sound } from "./audio.js";
import { launchConfetti, toast, $ } from "./ui.js";

/* Renderiza la recompensa de un día según su tipo */
export function renderReward(day, onSaveComplete) {
    const reward = CONFIG.rewards[day];
    if (!reward) return `<p class="modal-text">Sorpresa del día ${day}.</p>`;

    switch (reward.type) {
        case "gift":   return renderGiftFinal(reward, day, onSaveComplete);
        case "letter": return renderLetter(reward, day, onSaveComplete);
        case "photo":  return renderPhoto(reward, day, onSaveComplete);
        case "song":   return renderSong(reward, day, onSaveComplete);
        case "coupon": return renderCoupon(reward, day, onSaveComplete);
        default:       return renderLetter(reward, day, onSaveComplete);
    }
}

/* Estructura común: regalo + contenido */
function wrapReward(innerContent, day, onSaveComplete, title = "Sorpresa desbloqueada") {
    setTimeout(() => {
        const box = $("#reward-gift");
        if (!box) return;
        box.addEventListener("click", () => {
            if (box.classList.contains("opening")) return;
            box.classList.add("opening");
            Sound.unlock();
            setTimeout(() => {
                Sound.victory();
                launchConfetti(2200);
                const content = $("#reward-content");
                if (content) {
                    content.style.display = "block";
                    content.classList.add("reveal");
                }
            }, 650);
        });
    }, 0);

    return `
        <span class="modal-date">Día ${String(day).padStart(2, "0")} • ${title}</span>
        <h3 id="modal-title">Tu sorpresa</h3>
        <div class="reward-stage">
            <div class="gift-box" id="reward-gift" role="button" tabindex="0" aria-label="Abrir regalo">
                <span class="gift-glow"></span>
                <span class="gift-body"></span>
                <span class="gift-lid"></span>
                <span class="gift-bow" aria-hidden="true">🎀</span>
            </div>
            <p class="reward-hint" id="reward-hint">Toca el regalo para abrirlo 🎁</p>
        </div>
        <div id="reward-content" style="display:none;">
            ${innerContent}
            <div class="reward-actions">
                <button class="btn-primary" type="button" id="btn-save-day">Guardar día como completado ✓</button>
            </div>
        </div>
    `;
}

function bindSave(day, onSaveComplete) {
    setTimeout(() => {
        const btn = $("#btn-save-day");
        if (!btn) return;
        btn.addEventListener("click", () => {
            onSaveComplete(day);
            toast(`Día ${day} guardado. ¡Sorpresa desbloqueada! ✨`);
            Sound.success();
        });
    }, 0);
}

/* --- Carta --- */
function renderLetter(r, day, onSaveComplete) {
    const html = wrapReward(`
        <div class="letter-card">
            <h4>${r.title || "Para ti"}</h4>
            <p>${r.text}</p>
            <p class="signature-line">— ${CONFIG.sender}</p>
        </div>
    `, day, onSaveComplete, "CARTA");
    bindSave(day, onSaveComplete);
    return html;
}

/* --- Foto --- */
function renderPhoto(r, day, onSaveComplete) {
    const html = wrapReward(`
        <div class="photo-frame">
            <img src="${r.src}" alt="${r.caption || "Foto"}" onerror="this.style.display='none'; this.parentElement.insertAdjacentHTML('beforeend', '<div style=&quot;padding:2rem;text-align:center;color:#8a7a6a;font-size:.8rem;&quot;>📷 Coloca tu foto en <code>${r.src}</code></div>');">
            <div class="caption">${r.caption || ""}</div>
        </div>
    `, day, onSaveComplete, "FOTOGRAFÍA");
    bindSave(day, onSaveComplete);
    return html;
}

/* --- Canción --- */
function renderSong(r, day, onSaveComplete) {
    const html = wrapReward(`
        <div class="song-card">
            <h4>${r.title || "Canción dedicada"}</h4>
            <div class="song-sub">${r.sub || ""}</div>
            <div class="song-player">
                <button class="song-play-btn" type="button" id="song-play" aria-label="Reproducir canción">▶</button>
                <div class="song-bar-wrap" id="song-bar"><div class="song-bar-fill" id="song-fill"></div></div>
                <span class="song-time" id="song-time">0:00</span>
            </div>
            <audio id="song-audio" src="${r.src}" preload="none"></audio>
            <div class="song-placeholder" id="song-placeholder">🎵 Si aún no has añadido el archivo, coloca tu canción en <code>${r.src}</code>.</div>
        </div>
    `, day, onSaveComplete, "CANCIÓN");

    setTimeout(() => setupSongPlayer(), 0);
    bindSave(day, onSaveComplete);
    return html;
}

function setupSongPlayer() {
    const audio = $("#song-audio");
    const playBtn = $("#song-play");
    const fill = $("#song-fill");
    const timeEl = $("#song-time");
    const placeholder = $("#song-placeholder");
    if (!audio || !playBtn) return;

    audio.addEventListener("error", () => {
        if (placeholder) placeholder.style.display = "block";
    });
    audio.addEventListener("canplay", () => {
        if (placeholder) placeholder.style.display = "none";
    });

    playBtn.addEventListener("click", () => {
        if (audio.paused) {
            audio.play().then(() => { playBtn.textContent = "⏸"; }).catch(() => {
                if (placeholder) placeholder.style.display = "block";
            });
        } else {
            audio.pause();
            playBtn.textContent = "▶";
        }
    });
    audio.addEventListener("timeupdate", () => {
        if (!audio.duration) return;
        const pct = (audio.currentTime / audio.duration) * 100;
        if (fill) fill.style.width = pct + "%";
        if (timeEl) timeEl.textContent = formatTime(audio.currentTime);
    });
    audio.addEventListener("ended", () => {
        playBtn.textContent = "▶";
        if (fill) fill.style.width = "0%";
    });
}

function formatTime(s) {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${String(sec).padStart(2, "0")}`;
}

/* --- Cupón --- */
function renderCoupon(r, day, onSaveComplete) {
    const html = wrapReward(`
        <div class="coupon-card">
            <div class="coupon-emoji">${r.emoji || "🎟️"}</div>
            <h4>${r.title}</h4>
            <p>${r.desc}</p>
            <span class="coupon-code">${r.code || "CUPÓN"}</span>
        </div>
    `, day, onSaveComplete, "CUPÓN SORPRESA");
    bindSave(day, onSaveComplete);
    return html;
}

/* --- Regalo final (Día 24) --- */
function renderGiftFinal(r, day, onSaveComplete) {
    const photosHtml = (r.photos || []).map(p => `
        <div class="photo-frame">
            <img src="${p.src}" alt="${p.caption || ""}" onerror="this.style.display='none'; this.parentElement.insertAdjacentHTML('beforeend', '<div style=&quot;padding:1rem;text-align:center;color:#8a7a6a;font-size:.7rem;&quot;>📷 ${p.src}</div>');">
            <div class="caption">${p.caption || ""}</div>
        </div>
    `).join("");

    const songsHtml = (r.songs || []).map((s, i) => `
        <div class="song-card">
            <h4>${s.title}</h4>
            <div class="song-sub">${s.sub || ""}</div>
            <div class="song-player">
                <button class="song-play-btn" type="button" data-song-idx="${i}" aria-label="Reproducir">▶</button>
                <div class="song-bar-wrap"><div class="song-bar-fill"></div></div>
            </div>
            <audio data-song-idx="${i}" src="${s.src}" preload="none"></audio>
        </div>
    `).join("");

    const couponsHtml = (r.coupons || []).map(c => `
        <div class="coupon-card">
            <div class="coupon-emoji">${c.emoji}</div>
            <h4>${c.title}</h4>
            <p>${c.desc}</p>
            <span class="coupon-code">${c.code}</span>
        </div>
    `).join("");

    const inner = `
        <div class="letter-card">
            <h4>${r.title}</h4>
            <p>${r.letter}</p>
            <p class="signature-line">— ${CONFIG.sender}</p>
        </div>
        ${photosHtml ? `<h4 style="font-family:var(--font-serif);color:var(--red-dark);margin-top:1rem;">Nuestros momentos</h4><div class="final-gallery">${photosHtml}</div>` : ""}
        ${songsHtml ? `<h4 style="font-family:var(--font-serif);color:var(--red-dark);margin-top:1rem;">Nuestras canciones</h4>${songsHtml}` : ""}
        ${couponsHtml ? `<h4 style="font-family:var(--font-serif);color:var(--red-dark);margin-top:1rem;">Cupones</h4>${couponsHtml}` : ""}
    `;

    const html = wrapReward(inner, day, onSaveComplete, "REGALO FINAL");
    setTimeout(() => {
        // Reproductores de canciones del regalo final
        document.querySelectorAll('#reward-content audio').forEach(audio => {
            const idx = audio.dataset.songIdx;
            const btn = document.querySelector(`#reward-content .song-play-btn[data-song-idx="${idx}"]`);
            if (!btn) return;
            btn.addEventListener("click", () => {
                if (audio.paused) {
                    audio.play().then(() => btn.textContent = "⏸").catch(() => {});
                } else {
                    audio.pause();
                    btn.textContent = "▶";
                }
            });
            audio.addEventListener("ended", () => btn.textContent = "▶");
        });
    }, 0);
    bindSave(day, onSaveComplete);
    return html;
}