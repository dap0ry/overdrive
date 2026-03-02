document.addEventListener("DOMContentLoaded", () => {
    loadTournaments();
    setupEventListeners();
});

const TOURNAMENT_API_URL = "https://overdrivexapi.onrender.com";

async function loadTournaments() {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${TOURNAMENT_API_URL}/tournaments`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) throw new Error("Error loading tournaments");

        const tournaments = await response.json();
        renderTournaments(tournaments);

        // Find if user is in any active tournament
        const activeT = tournaments.find(t => t.status === "in_progress" && t.is_joined);
        if (activeT) {
            loadTournamentBracket(activeT.id, false); // load but don't show yet
        }
    } catch (err) {
        console.error(err);
        document.getElementById("tournaments-grid").innerHTML = `<p class="error">Error al cargar torneos.</p>`;
    }
}

function renderTournaments(tournaments) {
    const grid = document.getElementById("tournaments-grid");
    grid.innerHTML = "";

    if (tournaments.length === 0) {
        grid.innerHTML = `<p class="empty-msg">No hay torneos activos en este momento.</p>`;
        return;
    }

    tournaments.forEach(t => {
        const buttonText = t.is_joined ? "Ver Bracket" : "Inscribirse Ahora";
        const buttonAction = t.is_joined ? `openBracketModal('${t.id}')` : `joinTournament('${t.id}')`;
        const buttonClass = t.is_joined ? "btn-join-t btn-view" : "btn-join-t";

        const card = `
            <div class="t-card">
                <div class="t-card-badge">${t.status === 'open' ? 'Inscripción Abierta' : 'En Curso'}</div>
                <div class="t-card-icon"><i class="fa-solid fa-trophy"></i></div>
                <h4>${t.name}</h4>
                <p class="t-game">${t.game_name}</p>
                <div class="t-card-stats">
                    <div class="t-stat-row">
                        <span class="t-stat-label"><i class="fa-solid fa-users"></i> Participantes</span>
                        <span class="t-stat-value">${t.participants_count} / ${t.max_participants}</span>
                    </div>
                    <div class="t-stat-row">
                        <span class="t-stat-label"><i class="fa-solid fa-gift"></i> Premio</span>
                        <span class="t-stat-value prize">${t.prize}</span>
                    </div>
                </div>
                <button class="${buttonClass}" onclick="${buttonAction}" ${t.status !== 'open' && !t.is_joined ? 'disabled' : ''}>${buttonText}</button>
            </div>
        `;
        grid.insertAdjacentHTML("beforeend", card);
    });
}

async function joinTournament(id) {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${TOURNAMENT_API_URL}/tournaments/${id}/join`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();
        if (response.ok) {
            alert("¡Te has inscrito correctamente!");
            loadTournaments();
        } else {
            alert(data.msg);
        }
    } catch (err) {
        console.error(err);
        alert("Error al unirse al torneo");
    }
}

function openBracketModal(id) {
    loadTournamentBracket(id, true);
}

async function loadTournamentBracket(id, showModal) {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${TOURNAMENT_API_URL}/tournaments/${id}/bracket`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) throw new Error("Error loading bracket");

        const data = await response.json();
        renderStylizedBracket(data);

        if (showModal) {
            document.getElementById("modal-tournament-name").textContent = data.name;
            document.getElementById("bracket-modal").classList.add("active");
        }
    } catch (err) {
        console.error(err);
    }
}

function renderStylizedBracket(data) {
    const currentUsername = localStorage.getItem("username");

    // For this prototype, we'll map the matches to the round columns
    const r1Container = document.getElementById("round-1-matches");
    const r2Container = document.getElementById("round-2-matches");
    const r3Container = document.getElementById("round-3-matches");

    r1Container.innerHTML = "";
    r2Container.innerHTML = "";
    r3Container.innerHTML = "";

    // Grouping matches by round (hardcoded logic for this layout)
    data.bracket.forEach(match => {
        const isPlayer1Me = match.player1_name === currentUsername;
        const isPlayer2Me = match.player2_name === currentUsername;
        // In this simple backend version, "pending" status isn't explicitly defined, 
        // but we'll assume matches without a winner_id are "next matches" if the player is in them.
        const isMyNextMatch = !match.winner_id && (isPlayer1Me || isPlayer2Me);

        const matchHtml = `
            <div class="m-match-box ${isMyNextMatch ? 'active-match' : ''}">
                <div class="m-participant ${match.winner_id === match.player1_id ? 'winner' : ''}">
                    <span class="m-name">
                        <i class="fa-solid fa-crown winner-crown" style="visibility: ${match.winner_id === match.player1_id ? 'visible' : 'hidden'}"></i>
                        ${match.player1_name}
                    </span>
                    <span class="m-score">${match.score1}</span>
                </div>
                <div class="m-participant ${match.winner_id === match.player2_id ? 'winner' : ''}">
                    <span class="m-name">
                        <i class="fa-solid fa-crown winner-crown" style="visibility: ${match.winner_id === match.player2_id ? 'visible' : 'hidden'}"></i>
                        ${match.player2_name}
                    </span>
                    <span class="m-score">${match.score2}</span>
                </div>
                ${isMyNextMatch ? '<div class="next-match-label">Tu Próximo Combate</div>' : ''}
            </div>
        `;

        // Simplified assignment to columns based on round names
        if (match.round === "Quarter-finals" || match.id <= 4) r1Container.insertAdjacentHTML("beforeend", matchHtml);
        else if (match.round === "Semi-finals" || (match.id > 4 && match.id <= 6)) r2Container.insertAdjacentHTML("beforeend", matchHtml);
        else r3Container.insertAdjacentHTML("beforeend", matchHtml);
    });

    // Update winner announcement if tournament is finished
    if (data.status === "finished") {
        document.getElementById("tournament-winner-name").textContent = data.winner_name || "TBD";
    }
}

function setupEventListeners() {
    const createBtn = document.getElementById("btn-create-tournament");
    const closeCreateBtn = document.getElementById("close-modal-btn");
    const closeBracketBtn = document.querySelector(".close-bracket-modal");

    const createModal = document.getElementById("create-modal");
    const bracketModal = document.getElementById("bracket-modal");

    const createForm = document.getElementById("create-tournament-form");

    if (createBtn) createBtn.onclick = () => createModal.classList.add("active");
    if (closeCreateBtn) closeCreateBtn.onclick = () => createModal.classList.remove("active");
    if (closeBracketBtn) closeBracketBtn.onclick = () => bracketModal.classList.remove("active");

    // Close on background click
    window.onclick = (event) => {
        if (event.target == createModal) createModal.classList.remove("active");
        if (event.target == bracketModal) bracketModal.classList.remove("active");
    };

    createForm.onsubmit = async (e) => {
        e.preventDefault();
        const payload = {
            name: document.getElementById("t-name").value,
            game_name: document.getElementById("t-game").value,
            max_participants: parseInt(document.getElementById("t-max").value),
            prize: document.getElementById("t-prize").value
        };

        try {
            const token = localStorage.getItem("token");
            const response = await fetch(`${TOURNAMENT_API_URL}/tournaments/create`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                alert("Torneo creado con éxito");
                createModal.classList.remove("active");
                loadTournaments();
            } else {
                const data = await response.json();
                alert(data.msg);
            }
        } catch (err) {
            console.error(err);
            alert("Error de conexión");
        }
    };
}
