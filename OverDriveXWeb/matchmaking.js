const MATCH_API = "https://overdrivexapi.onrender.com/matchmaking";
let pollInterval = null;
let currentMatchId = null;

let swiperInstance = null;

document.addEventListener("DOMContentLoaded", () => {
    initSwiper();
    setupVisualSelector();
    checkSearchStatus();

    document.getElementById("start-search-btn").addEventListener("click", startSearch);
    document.getElementById("cancel-search-btn").addEventListener("click", cancelSearch);
});

function initSwiper() {
    swiperInstance = new Swiper(".selectorSwiper", {
        slidesPerView: 3,
        spaceBetween: 20,
        centeredSlides: false,
        loop: false,
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        breakpoints: {
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });
}

function setupVisualSelector() {
    const items = document.querySelectorAll('.game-item');
    items.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('selected');
        });
    });
}

async function startSearch() {
    const selectedItems = document.querySelectorAll('.game-item.selected');
    const selectedGames = Array.from(selectedItems).map(item => item.getAttribute('data-slug'));

    if (selectedGames.length === 0) {
        alert("Por favor, selecciona al menos un juego pulsando sobre su imagen.");
        return;
    }

    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${MATCH_API}/join`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ games: selectedGames })
        });

        if (response.ok) {
            showScreen("searching-screen");
            startPolling();
        } else {
            const data = await response.json();
            alert(data.msg);
        }
    } catch (err) {
        console.error(err);
    }
}

async function cancelSearch() {
    try {
        const token = localStorage.getItem("token");
        await fetch(`${MATCH_API}/cancel`, {
            method: "POST",
            headers: { "Authorization": `Bearer ${token}` }
        });
        stopPolling();
        showScreen("game-selector");
    } catch (err) {
        console.error(err);
    }
}

function startPolling() {
    if (pollInterval) clearInterval(pollInterval);
    pollInterval = setInterval(checkSearchStatus, 3000);
}

function stopPolling() {
    clearInterval(pollInterval);
    pollInterval = null;
}

async function checkSearchStatus() {
    try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const response = await fetch(`${MATCH_API}/status`, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (!response.ok) return;

        const data = await response.json();

        if (data.status === "match_found") {
            stopPolling();
            currentMatchId = data.match_id;
            displayVersus(data);
        } else if (data.status === "in_queue") {
            showScreen("searching-screen");
            if (!pollInterval) startPolling();
        } else {
            showScreen("game-selector");
        }
    } catch (err) {
        console.error(err);
    }
}

function displayVersus(data) {
    showScreen("versus-screen");
    document.getElementById("player-me").textContent = (localStorage.getItem("username") || "TÚ").toUpperCase();
    document.getElementById("player-opponent").textContent = data.opponent_name.toUpperCase();
    document.getElementById("match-game").textContent = data.game_name.toUpperCase();

    // Actualizar imagen del jugador (TÚ) - Priorizar el arte FULL
    const playerImg = document.getElementById("match-player-img");
    const myFullImg = data.player_full || localStorage.getItem("userFullChar") || data.player_avatar;
    if (myFullImg && playerImg) {
        playerImg.src = myFullImg;
    }

    // Actualizar imagen del oponente - Priorizar el arte FULL
    const opponentImg = document.querySelector(".player-right .character-image img");
    const oppFullImg = data.opponent_full || data.opponent_avatar;
    if (oppFullImg && opponentImg) {
        opponentImg.src = oppFullImg;
    }

    startTimer(15 * 60); // 15 minutos
}

function startTimer(duration) {
    let timer = duration, minutes, seconds;
    const display = document.getElementById("match-timer");
    const interval = setInterval(() => {
        minutes = parseInt(timer / 60, 10);
        seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = minutes + ":" + seconds;

        if (--timer < 0) {
            clearInterval(interval);
            display.textContent = "00:00";
        }
    }, 1000);
}

async function reportResult(result) {
    if (!confirm(`¿Confirmas tu ${result === 'win' ? 'VICTORIA' : 'DERROTA'}?`)) return;

    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${MATCH_API}/report`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ match_id: currentMatchId, result: result })
        });

        const data = await response.json();

        if (data.status === "success") {
            alert("¡Resultado enviado y procesado con éxito!");
            window.location.href = "inicio.html";
        } else if (data.status === "disputed") {
            showScreen("dispute-screen");
        } else {
            alert(data.msg);
        }
    } catch (err) {
        console.error(err);
    }
}

function showScreen(screenId) {
    const screens = ["game-selector", "searching-screen", "versus-screen", "dispute-screen"];
    screens.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            if (id === "versus-screen") {
                el.style.display = (id === screenId) ? "grid" : "none";
            } else {
                el.style.display = (id === screenId) ? "flex" : "none";
            }
        }
    });
}
