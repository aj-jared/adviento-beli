import { CONFIG } from "./config.js";

export const Store = {
    load() {
        try {
            return JSON.parse(localStorage.getItem(CONFIG.storageKey)) || { opened: [] };
        } catch {
            return { opened: [] };
        }
    },
    save(state) {
        try {
            localStorage.setItem(CONFIG.storageKey, JSON.stringify(state));
        } catch (e) {
            console.warn("No se pudo guardar en localStorage", e);
        }
    },
    markOpened(day) {
        const s = this.load();
        if (!s.opened.includes(day)) {
            s.opened.push(day);
            this.save(s);
        }
    },
    isOpened(day) {
        return this.load().opened.includes(day);
    },
    reset() {
        try { localStorage.removeItem(CONFIG.storageKey); } catch {}
    },
    openedCount() {
        return this.load().opened.length;
    }
};