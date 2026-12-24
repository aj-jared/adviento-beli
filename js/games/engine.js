/* Motor común para los 24 juegos (se completará en Fase 2) */
export function createGameShell({ title, intro, onWin, onLose }) {
    // Placeholder: en Fase 2 montará bienvenida + HUD + victoria
    return {
        render(container) {
            container.innerHTML = `
                <div class="game-screen">
                    <span class="modal-date">${title}</span>
                    <h3 class="game-intro-title">Bienvenida</h3>
                    <p class="game-intro-goal">${intro?.goal || ""}</p>
                </div>
            `;
        }
    };
}