const API_URL = "https://overdrivexapi.onrender.com";

document.addEventListener("DOMContentLoaded", () => {
    checkSession();
    handleAuthForms();
});

// ============================================
// SESSION MANAGEMENT
// ============================================
function checkSession() {
    const token = localStorage.getItem("token");
    const user = parseJwt(token);
    const path = window.location.pathname;
    const isAuthPage = path.includes("login") || path.includes("register");
    const isDashboard = path.includes("inicio.html");

    // 1. Valid Session
    if (user && user.exp * 1000 > Date.now()) {
        console.log("Session Valid:", user);

        // Redirect if on login/register
        if (isAuthPage) {
            window.location.href = "inicio.html";
            return;
        }

        // Update UI (User Menu)
        updateNavbarWithUser(localStorage.getItem("username") || "Usuario");

        // Load Dashboard Data
        if (isDashboard) {
            loadDashboardData(user.sub); // sub is user_id
        }
    }
    // 2. Invalid/No Session
    else {
        console.log("No Session");
        if (isDashboard) {
            window.location.href = "login.html";
            return;
        }
        // Ensure Login/Register buttons are visible (default HTML usually has them)
    }
}

function parseJwt(token) {
    if (!token) return null;
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function (c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
    } catch (e) {
        return null;
    }
}

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    window.location.href = "login.html";
}

// ============================================
// UI UPDATES
// ============================================
function updateNavbarWithUser(username) {
    // 1. Logic for Dashboard (Element already exists, just bind event)
    const dashboardUser = document.getElementById("dashboard-username");
    if (dashboardUser) {
        dashboardUser.textContent = username;
        bindLogout();
        return;
    }

    // 2. Logic for General Navbar (Index, Wallpapers, etc.)
    const navLinks = document.querySelector(".nav-links");
    if (navLinks) {
        // Remove existing login buttons
        const loginBtn = navLinks.querySelector(".btn-login");
        const signupBtn = navLinks.querySelector(".btn-signup");
        if (loginBtn) loginBtn.remove();
        if (signupBtn) signupBtn.remove();

        // Check if already injected
        if (navLinks.querySelector(".user-menu-container")) return;

        // Inject User Menu HTML
        const userMenuHtml = `
            <div class="user-menu-container" style="margin-left: 1rem;">
                <div class="user-menu-trigger" style="color: #fff; display: flex; align-items: center; gap: 8px; cursor: pointer;">
                    <img id="nav-profile-pic" class="nav-profile-pic" src="" alt="Profile" style="display: none;">
                    <div id="nav-profile-icon" class="nav-profile-pic default-profile-icon">
                        <i class="fa-solid fa-user"></i>
                    </div>
                    <span>${username}</span>
                    <i class="fa-solid fa-chevron-down"></i>
                </div>
                <div class="user-dropdown">
                    <a href="inicio.html"><i class="fa-solid fa-gauge-high"></i> Dashboard</a>
                    <a href="amigos.html"><i class="fa-solid fa-user-group"></i> Amigos</a>
                    <a href="personajes.html"><i class="fa-solid fa-users"></i> Personajes</a>
                    <a href="torneos.html"><i class="fa-solid fa-trophy"></i> Torneos</a>
                    <a href="aviso.html"><i class="fa-solid fa-gamepad"></i> Juegos</a>
                    <a href="clasificacion.html"><i class="fa-solid fa-chart-simple"></i> Clasificación</a>
                    <a href="#"><i class="fa-regular fa-circle-question"></i> Ayuda</a>
                    <div class="dropdown-divider"></div>
                    <a href="#" id="logout-btn" class="logout-link"><i class="fa-solid fa-right-from-bracket"></i> Cerrar Sesión</a>
                </div>
            </div>
        `;
        navLinks.insertAdjacentHTML("beforeend", userMenuHtml);
        bindLogout();
        updateNavbarProfilePic();
    }
}

function updateNavbarProfilePic() {
    const picImg = document.getElementById("nav-profile-pic");
    const picIcon = document.getElementById("nav-profile-icon");
    if (!picImg || !picIcon) return;

    // Solo usamos el avatar que viene del servidor (o el actualizado localmente tras elegir)
    const savedImg = localStorage.getItem("userAvatar");
    if (savedImg && savedImg !== "" && savedImg !== "null" && savedImg !== "undefined") {
        picImg.src = savedImg;
        picImg.style.display = "block";
        picIcon.style.display = "none";
    } else {
        picImg.style.display = "none";
        picIcon.style.display = "flex";
    }
}

function bindLogout() {
    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
        logoutBtn.removeEventListener("click", logout); // prevent dupes
        logoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            logout();
        });
    }
}

// ============================================
// AUTH FORMS
// ============================================
function handleAuthForms() {
    const loginForm = document.querySelector("form");

    // Login
    if (loginForm && window.location.pathname.includes("login")) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;

            try {
                const response = await fetch(`${API_URL}/login`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password })
                });

                const data = await response.json();

                if (response.ok) {
                    localStorage.setItem("token", data.access_token);
                    localStorage.setItem("username", data.username);
                    window.location.href = "inicio.html";
                } else {
                    alert(data.msg);
                }
            } catch (err) {
                console.error(err);
                alert("Error de conexión");
            }
        });
    }

    // Register
    if (loginForm && window.location.pathname.includes("register")) {
        const registerForm = document.getElementById("register-form");
        const verificationContainer = document.getElementById("verification-container");
        const btnVerify = document.getElementById("btn-verify");
        const btnResend = document.getElementById("btn-resend");
        let timerInterval;

        registerForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const username = document.getElementById("username").value;
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;
            const confirmPassword = document.getElementById("confirm-password").value;

            if (password !== confirmPassword) {
                alert("Las contraseñas no coinciden");
                return;
            }

            try {
                const response = await fetch(`${API_URL}/auth/request-verification`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, email, password })
                });

                const data = await response.json();

                if (response.ok) {
                    alert("Se ha enviado un código de verificación a tu correo.");
                    // Hide register form, show verification
                    registerForm.style.display = "none";
                    verificationContainer.style.display = "block";
                    startVerificationTimer(120); // 2 minutes
                } else {
                    alert(data.msg);
                }
            } catch (err) {
                console.error(err);
                alert("Error de conexión");
            }
        });

        btnVerify.addEventListener("click", async () => {
            const email = document.getElementById("email").value;
            const code = document.getElementById("verification-code").value;

            if (!code || code.length !== 6) {
                alert("Introduce un código válido de 6 dígitos.");
                return;
            }

            try {
                const response = await fetch(`${API_URL}/auth/verify-registration`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, code })
                });

                const data = await response.json();

                if (response.ok) {
                    alert("¡Cuenta verificada y creada correctamente!");
                    window.location.href = "login.html";
                } else {
                    alert(data.msg);
                }
            } catch (err) {
                console.error(err);
                alert("Error al verificar el código");
            }
        });

        btnResend.addEventListener("click", async () => {
            const username = document.getElementById("username").value;
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;

            try {
                const response = await fetch(`${API_URL}/auth/request-verification`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, email, password })
                });

                const data = await response.json();
                if (response.ok) {
                    alert("Nuevo código enviado.");
                    startVerificationTimer(120);
                } else {
                    alert(data.msg);
                }
            } catch (err) {
                console.error(err);
            }
        });

        function startVerificationTimer(seconds) {
            clearInterval(timerInterval);
            const timerDisplay = document.getElementById("timer");
            let timeLeft = seconds;

            const updateTimer = () => {
                const minutes = Math.floor(timeLeft / 60);
                const secs = timeLeft % 60;
                timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    timerDisplay.textContent = "EXPIRADO";
                    timerDisplay.style.color = "#ff0000";
                    btnVerify.disabled = true;
                    btnVerify.style.opacity = "0.5";
                } else {
                    btnVerify.disabled = false;
                    btnVerify.style.opacity = "1";
                    timerDisplay.style.color = "#ff0000";
                }
                timeLeft--;
            };

            updateTimer();
            timerInterval = setInterval(updateTimer, 1000);
        }
    }
}

// ============================================
// DASHBOARD LOGIC
// ============================================
async function loadDashboardData(userId) {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_URL}/dashboard/${userId}`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            if (response.status === 401) logout();
            throw new Error("Failed to fetch dashboard data");
        }

        const data = await response.json();

        // 0. Update Avatar
        if (data.avatar_url) {
            localStorage.setItem("userAvatar", data.avatar_url);
            updateNavbarProfilePic();
        }

        // 1. Update Profile Info
        document.getElementById("welcome-username").textContent = data.username;
        const mainUsername = document.querySelector(".username-display");
        if (mainUsername) mainUsername.textContent = data.username;
        const mainRank = document.querySelector(".user-rank");
        if (mainRank) mainRank.textContent = data.stats.global_rank;

        // 2. Update Stats Cards
        document.getElementById("global-rank").textContent = data.stats.global_rank;
        document.getElementById("player-level").textContent = `Nivel ${data.level}`;
        document.getElementById("player-xp").textContent = `${data.xp} pts`;

        document.getElementById("total-wins").textContent = `${data.stats.total_wins} partidas`;
        document.getElementById("total-matches").textContent = `${data.total_tournaments} torneos`;

        // 3. Update Friends Stats
        const friendsCountElem = document.getElementById("friends-count");
        if (friendsCountElem) {
            friendsCountElem.textContent = `${data.friends.online} / ${data.friends.total}`;
        }
        const pendingCountElem = document.getElementById("pending-requests-count");
        if (pendingCountElem) {
            pendingCountElem.textContent = `${data.friends.pending} solicitudes pendientes`;
        }

        // 4. Update Activity List
        const listContainer = document.getElementById("activity-list");
        if (listContainer && data.last_matches.length > 0) {
            listContainer.innerHTML = ""; // Clear loader/placeholder

            data.last_matches.forEach(match => {
                const isWin = match.result === "WIN";
                const resultClass = isWin ? "build-win" : "build-loss";
                const resultText = isWin ? "Victoria" : "Derrota";
                const timeAgo = getTimeAgo(new Date(match.created_at));

                const html = `
                    <div class="activity-item">
                        <div class="game-icon" style="color: ${isWin ? '#00ff88' : '#ff4444'}">
                            <i class="fa-solid fa-gamepad"></i>
                        </div>
                        <div class="activity-details">
                            <h4>${match.game_name}</h4>
                            <p>ELO ${match.elo_before} -> ${match.elo_after}</p>
                        </div>
                        <div class="activity-result">
                            <span class="badge ${resultClass}">${resultText}</span>
                            <span class="time">${timeAgo}</span>
                        </div>
                    </div>
                `;
                listContainer.insertAdjacentHTML("beforeend", html);
            });
        }

    } catch (err) {
        console.error(err);
    }
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " años";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " meses";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " días";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " h";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " min";
    return Math.floor(seconds) + " s";
}
