document.addEventListener("DOMContentLoaded", () => {
    loadLeaderboard();
});

async function loadLeaderboard() {
    console.log("Fetching leaderboard data...");
    const container = document.getElementById("global-ranking-table");

    // Initial loading state
    if (container) {
        container.innerHTML = '<div class="loading-state" style="text-align: center; padding: 2rem; color: #888;">Sincronizando clasificaciones...</div>';
    }

    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_URL}/leaderboard`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.msg || "Error loading leaderboard");
        }

        const data = await response.json();
        console.log("Leaderboard data received:", data);
        renderLeaderboard(data);
    } catch (err) {
        console.error("Leaderboard Error:", err);
        if (container) {
            container.innerHTML = `<div class="empty-state" style="text-align: center; padding: 2rem; color: #ff4444;">Error: ${err.message}</div>`;
        }
    }
}

function renderLeaderboard(data) {
    const container = document.getElementById("global-ranking-table");
    if (!container) return;

    if (!data || data.length === 0) {
        container.innerHTML = '<div class="empty-state" style="text-align: center; padding: 2rem; color: #fff;">No hay guerreros registrados aún.</div>';
        return;
    }

    container.innerHTML = "";

    data.forEach((player) => {
        let goldStyle = player.position === 1 ? 'color: #ffd700;' : player.position === 2 ? 'color: #c0c0c0;' : player.position === 3 ? 'color: #cd7f32;' : 'color: #ff0000;';
        const html = `
            <div class="ranking-item" style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; border-bottom: 1px solid #222;">
                <span class="rank-num" style="font-size: 1.2rem; font-weight: 900; width: 40px; ${goldStyle}">#${player.position}</span>
                <span class="rank-name" style="font-size: 1.1rem; font-weight: 700; color: #fff; flex: 1; text-align: left; margin-left: 1rem;">${player.username}</span>
                <span class="rank-elo" style="font-size: 1.1rem; font-weight: 900; color: #ffaa00;">${player.elo} pts</span>
            </div>
        `;
        container.insertAdjacentHTML("beforeend", html);
    });
}
