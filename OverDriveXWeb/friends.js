const FRIENDS_API = "https://overdrivexapi.onrender.com/friends";

document.addEventListener("DOMContentLoaded", () => {
    loadFriends();
    loadPendingRequests();
    loadFriendsRanking();

    // Event Listeners
    document.getElementById("add-friend-btn").addEventListener("click", sendFriendRequest);
    document.getElementById("friend-search-input").addEventListener("input", filterFriends);
});

async function loadFriends() {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${FRIENDS_API}/list`, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        const friends = await response.json();
        const container = document.getElementById("friends-list");
        container.innerHTML = "";

        if (friends.length === 0) {
            container.innerHTML = '<div class="empty-state">No tienes amigos añadidos aún.</div>';
            return;
        }

        friends.forEach(friend => {
            const hasAvatar = friend.avatar_url && friend.avatar_url !== "";
            const avatarHtml = hasAvatar
                ? `<img src="${friend.avatar_url}" class="friend-avatar-img" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`
                : `<i class="fa-solid fa-user"></i>`;

            const html = `
                <div class="friend-card" data-username="${friend.username}">
                    <div class="friend-info">
                        <div class="friend-avatar">
                            ${avatarHtml}
                            <span class="status-dot ${friend.online ? 'online' : 'offline'}"></span>
                        </div>
                        <div>
                            <h4>${friend.username}</h4>
                            <p>${friend.rank} • ${friend.elo} ELO</p>
                        </div>
                    </div>
                    <div class="friend-actions">
                        <button class="btn-icon-danger" onclick="removeFriend('${friend.id}')" title="Eliminar Amigo">
                            <i class="fa-solid fa-user-minus"></i>
                        </button>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML("beforeend", html);
        });
    } catch (err) {
        console.error("Load Friends Error:", err);
    }
}

async function loadPendingRequests() {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${FRIENDS_API}/pending`, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        const requests = await response.json();
        const mainContainer = document.getElementById("requests-container");
        const listContainer = document.getElementById("pending-list");

        if (requests.length > 0) {
            mainContainer.style.display = "block";
            listContainer.innerHTML = "";
            requests.forEach(req => {
                const html = `
                    <div class="activity-item">
                        <div class="activity-details">
                            <h4>${req.username}</h4>
                            <p>Quiere ser tu amigo</p>
                        </div>
                        <div class="activity-result">
                            <button class="action-btn accept" onclick="handleRequest('${req.id}', 'accept')">Aceptar</button>
                            <button class="action-btn reject" onclick="handleRequest('${req.id}', 'reject')">Rechazar</button>
                        </div>
                    </div>
                `;
                listContainer.insertAdjacentHTML("beforeend", html);
            });
        } else {
            mainContainer.style.display = "none";
        }
    } catch (err) {
        console.error("Load Requests Error:", err);
    }
}

async function loadFriendsRanking() {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${FRIENDS_API}/ranking`, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        const ranking = await response.json();
        const container = document.getElementById("friends-ranking-table");
        container.innerHTML = "";

        ranking.forEach((entry, index) => {
            const html = `
                <div class="ranking-item ${entry.is_me ? 'me' : ''}">
                    <span class="rank-num">#${index + 1}</span>
                    <span class="rank-name">${entry.username}</span>
                    <span class="rank-elo">${entry.elo} pts</span>
                </div>
            `;
            container.insertAdjacentHTML("beforeend", html);
        });
    } catch (err) {
        console.error("Load Ranking Error:", err);
    }
}

async function sendFriendRequest() {
    const input = document.getElementById("add-friend-name");
    const msg = document.getElementById("add-msg");
    const username = input.value.trim();

    if (!username) return;

    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${FRIENDS_API}/request`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ username })
        });

        const data = await response.json();
        msg.textContent = data.msg;
        msg.style.color = response.ok ? "#00ff88" : "#ff4444";

        if (response.ok) {
            input.value = "";
            setTimeout(() => { msg.textContent = ""; }, 3000);
        }
    } catch (err) {
        console.error(err);
    }
}

async function handleRequest(requestId, action) {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${FRIENDS_API}/${action}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ request_id: requestId })
        });

        if (response.ok) {
            loadPendingRequests();
            loadFriends();
            loadFriendsRanking();
        }
    } catch (err) {
        console.error(err);
    }
}

// Function to handle removal (which is the same as reject for existing relationships)
async function removeFriend(friendId) {
    // In our backend, reject can also cancel or delete existing friendships
    // But we need the request_id. Actually, let's fix the backend to handle user_id removal too if needed,
    // or fetch the friendship ID. For now, let's assume we can't delete directly without finding the link.
    // I'll add a check or just use the existing reject logic if I can pass the right ID.
    // IMPROVEMENT: I'll just use a generic 'remove' logic later if needed.
    alert("Función de eliminar amigo en desarrollo (requiere ID de relación).");
}

function filterFriends() {
    const query = this.value.toLowerCase();
    const cards = document.querySelectorAll(".friend-card");
    cards.forEach(card => {
        const username = card.dataset.username.toLowerCase();
        card.style.display = username.includes(query) ? "flex" : "none";
    });
}
