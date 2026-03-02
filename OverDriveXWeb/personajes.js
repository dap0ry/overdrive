// personajes.js

// Definición agrupada de Franquicias y Personajes
const ROSTERS = [
    {
        gameId: "ggst",
        gameName: "Guilty Gear Strive",
        logo: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/GuiltyGearStriveLogo.png",
        bgImage: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/guiltyGearWallpaper.jpg",
        chars: [
            { id: "sol", name: "Sol Badguy", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/SolGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/SolGuiltyGear.png" },
            { id: "ky", name: "Ky Kiske", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/KiGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/KiGuiltyGear.png" },
            { id: "may", name: "May", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/MayGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/MayGuiltyGear.png" },
            { id: "aba", name: "A.B.A", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/AbaGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/AbaGuiltyGear.png" },
            { id: "anji", name: "Anji Mito", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/AnjiGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/AnjiGuiltyGear.png" },
            { id: "asuka", name: "Asuka R#", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/AsukaGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/AsukaGuiltyGear.png" },
            { id: "axl", name: "Axl Low", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/AxelGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/AxelGuiltyGear.png" },
            { id: "baiken", name: "Baiken", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/BaikenGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/BaikenGuiltyGear.png" },
            { id: "bedman", name: "Bedman?", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/BedManGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/BedManGuiltyGear.png" },
            { id: "bridget", name: "Bridget", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/BridgetGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/BridgetGuiltyGear.png" },
            { id: "chaos", name: "Happy Chaos", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/ChaosGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/ChaosGuiltyGear.png" },
            { id: "chipp", name: "Chipp Zanuff", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/ChipGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/ChipGuiltyGear.png" },
            { id: "elphet", name: "Elphelt Valentine", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/ElphetGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/ElphetGuiltyGear.png" },
            { id: "faust", name: "Faust", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/FaustGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/FaustGuiltyGear.png" },
            { id: "giovanna", name: "Giovanna", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/GiovanaGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/GiovanaGuiltyGear.png" },
            { id: "ino", name: "I-No", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/InoGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/InoGuiltyGear.png" },
            { id: "jacko", name: "Jack-O", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/JackOGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/JackOGuiltyGear.png" },
            { id: "johnny", name: "Johnny", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/JonnyGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/JonnyGuiltyGear.png" },
            { id: "leo", name: "Leo Whitefang", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/LeoGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/LeoGuiltyGear.png" },
            { id: "lewis", name: "Goldlewis Dickinson", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/LewisGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/LewisGuiltyGear.png" },
            { id: "millia", name: "Millia Rage", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/MilliaGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/MilliaGuiltyGear.png" },
            { id: "nagoriyuki", name: "Nagoriyuki", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/NagoriyukiGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/NagoriyukiGuiltyGear.png" },
            { id: "potemkin", name: "Potemkin", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/PotenkinGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/PotenkinGuiltyGear.png" },
            { id: "queendizzy", name: "Queen Dizzy", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/QueenDizzyGuityGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/QueenDizzyGuiltyGear.png" },
            { id: "ramlethal", name: "Ramlethal Valentine", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/RamlethalGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/RamlethalGuiltyGear.png" },
            { id: "sin", name: "Sin Kiske", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/SinGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/SinGuiltyGear.png" },
            { id: "slayer", name: "Slayer", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/SlayerGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/SlayerGuiltyGear.png" },
            { id: "testament", name: "Testament", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/TestamentGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/TestamentGuiltyGear.png" },
            { id: "zato", name: "Zato-1", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/ZatoGuiltyGearIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/ZatoGuiltyGear.png" }
        ]
    },
    {
        gameId: "sf6",
        gameName: "Street Fighter 6",
        logo: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/StreetFighterLogo.png",
        bgImage: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/streetFigfhter6.jpg",
        chars: [
            { id: "ryu", name: "Ryu", icon: "https://placehold.co/100x100?text=Ryu", image: "https://placehold.co/600x800/555/FFF?text=Ryu+Art" },
            { id: "chunli", name: "Chun-Li", icon: "https://placehold.co/100x100?text=ChunLi", image: "https://placehold.co/600x800/666/FFF?text=ChunLi+Art" },
            { id: "ken", name: "Ken Masters", icon: "https://placehold.co/100x100?text=Ken", image: "https://placehold.co/600x800/777/FFF?text=Ken+Art" },
            { id: "juri", name: "Juri Han", icon: "https://placehold.co/100x100?text=Juri", image: "https://placehold.co/600x800/888/FFF?text=Juri+Art" },
            { id: "luke", name: "Luke", icon: "https://placehold.co/100x100?text=Luke", image: "https://placehold.co/600x800/999/FFF?text=Luke+Art" }
        ]
    },
    {
        gameId: "tk8",
        gameName: "Tekken 8",
        logo: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/Tekken8Logo.png",
        bgImage: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/tekken8Wallpaper.jpg",
        chars: [
            { id: "jin", name: "Jin Kazama", icon: "https://placehold.co/100x100?text=Jin", image: "https://placehold.co/600x800/112/FFF?text=Jin+Art" },
            { id: "kazuya", name: "Kazuya Mishima", icon: "https://placehold.co/100x100?text=Kazuya", image: "https://placehold.co/600x800/223/FFF?text=Kazuya+Art" },
            { id: "nina", name: "Nina Williams", icon: "https://placehold.co/100x100?text=Nina", image: "https://placehold.co/600x800/334/FFF?text=Nina+Art" }
        ]
    },
    {
        gameId: "dbfz",
        gameName: "DB FighterZ",
        logo: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/DragonBallFighterZLogo.png",
        bgImage: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/fighterZWallpaper.jpg",
        chars: [
            { id: "goku", name: "Son Goku", icon: "https://placehold.co/100x100?text=Goku", image: "https://placehold.co/600x800/445/FFF?text=Goku+Art" },
            { id: "vegeta", name: "Vegeta", icon: "https://placehold.co/100x100?text=Vegeta", image: "https://placehold.co/600x800/556/FFF?text=Vegeta+Art" },
            { id: "cell", name: "Perfect Cell", icon: "https://placehold.co/100x100?text=Cell", image: "https://placehold.co/600x800/667/FFF?text=Cell+Art" },
            { id: "frieza", name: "Frieza", icon: "https://placehold.co/100x100?text=Frieza", image: "https://placehold.co/600x800/778/FFF?text=Frieza+Art" },
            { id: "gohan", name: "Gohan", icon: "https://placehold.co/100x100?text=Gohan", image: "https://placehold.co/600x800/889/FFF?text=Gohan+Art" }
        ]
    },
    {
        gameId: "sg",
        gameName: "Skullgirls",
        logo: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/SkullgirlsLogo.png",
        bgImage: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/skullgirlsWallpaper.jpg",
        chars: [
            { id: "devil", name: "Devil", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/DevilSkullGirlsIcon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/DevilSkullGirls.png" }
        ]
    },
    {
        gameId: "doa6",
        gameName: "Dead or Alive 6",
        logo: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/Doa6Logo.png",
        bgImage: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/deadOrAlive6Wallpaper.jpg",
        chars: [
            { id: "kasumi", name: "Kasumi", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/KasumiDoa6Icon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/KasumiDoa6.png" },
            { id: "hayabusa", name: "Ryu Hayabusa", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/HayabusaDoa6Icon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/HayabusaDoa6.png" },
            { id: "hayate", name: "Hayate", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/HayateDoa6Icon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/HayateDoa6.png" },
            { id: "helena", name: "Helena Douglas", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/HelenaDoa6Icon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/HelenaDoa6.png" },
            { id: "honoka", name: "Honoka", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/HonokaDoa6Icon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/HonokaDoa6.png" },
            { id: "jann", name: "Jann Lee", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/JannDoa6Icon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/JannDoa6.png" },
            { id: "diego", name: "Diego", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/DiegoDoa6Icon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/DiegoDoa6.png" },
            { id: "zack", name: "Zack", icon: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/ZackDoa6Icon.png", image: "https://res.cloudinary.com/dydqye3n1/image/upload/f_auto,q_auto/ZackDoa6.png" }
        ]
    }
];

let cursorRow = 0;
let cursorCol = 0;

const VISIBLE_CHARS = 8;
const VISIBLE_GAMES = 4;
let startRow = 0;
let rowStartCols = [];

document.addEventListener("DOMContentLoaded", () => {
    rowStartCols = ROSTERS.map(() => 0);
    buildRosterGrid();
    updateUI();
    setupKeyboardListeners();
});

// Build HTML dynamically for the 3D Grid
function buildRosterGrid() {
    const gridContainer = document.getElementById("grid-3d-container");
    gridContainer.innerHTML = "";

    ROSTERS.forEach((game, rowIndex) => {
        // Create Row
        const rowDiv = document.createElement("div");
        rowDiv.className = "game-row-3d";
        rowDiv.id = `row-${rowIndex}`;

        // Create Logo Container
        const logoDiv = document.createElement("div");
        logoDiv.className = "game-logo-box";
        if (game.logo.endsWith('.png') || game.logo.endsWith('.jpg') || game.logo.includes('placehold')) {
            logoDiv.innerHTML = `<img src="${game.logo}" alt="${game.gameName}" onerror="this.outerHTML='<div class=\\'game-logo-text\\'>${game.gameName}</div>'">`;
        } else {
            logoDiv.innerHTML = `<div class='game-logo-text'>${game.gameName}</div>`;
        }
        rowDiv.appendChild(logoDiv);

        // Create Characters container for this row
        const charsGrid = document.createElement("div");
        charsGrid.className = "chars-row-container";

        game.chars.forEach((char, colIndex) => {
            const iconDiv = document.createElement("div");
            iconDiv.className = "char-grid-icon";
            iconDiv.id = `char-${rowIndex}-${colIndex}`;

            const imgEl = document.createElement("img");
            imgEl.src = char.icon;
            imgEl.alt = char.name;
            imgEl.onerror = () => { imgEl.src = `https://placehold.co/100x100/333/FFF?text=${char.name.substring(0, 3)}`; };

            iconDiv.appendChild(imgEl);

            // Optional: fallback logic for mouse click
            iconDiv.addEventListener("click", () => {
                cursorRow = rowIndex;
                cursorCol = colIndex;
                updateUI();
            });

            charsGrid.appendChild(iconDiv);
        });

        rowDiv.appendChild(charsGrid);
        gridContainer.appendChild(rowDiv);
    });
}

// Master function to sync state -> UI (Grid + Coverflow + Background)
function updateUI() {
    // 1. Array wrapping guards
    if (cursorRow < 0) cursorRow = ROSTERS.length - 1;
    if (cursorRow >= ROSTERS.length) cursorRow = 0;

    const currentRowArray = ROSTERS[cursorRow].chars;
    if (cursorCol < 0) cursorCol = currentRowArray.length - 1;
    if (cursorCol >= currentRowArray.length) cursorCol = 0;

    const game = ROSTERS[cursorRow];
    const character = game.chars[cursorCol];

    // 2. Update 3D Grid visibility and order (Windowing)
    ROSTERS.forEach((g, r) => {
        const rowEl = document.getElementById(`row-${r}`);
        if (!rowEl) return;

        rowEl.classList.remove("active-row");

        // Windowing for rows
        if (ROSTERS.length <= VISIBLE_GAMES) {
            rowEl.style.display = 'flex';
            rowEl.style.order = r;
        } else {
            let relPos = (r - startRow + ROSTERS.length) % ROSTERS.length;
            if (relPos < VISIBLE_GAMES) {
                rowEl.style.display = 'flex';
                rowEl.style.order = relPos;
            } else {
                rowEl.style.display = 'none';
            }
        }

        // Windowing for characters
        const tCols = g.chars.length;
        const sCol = rowStartCols[r] || 0;

        g.chars.forEach((char, c) => {
            const charEl = document.getElementById(`char-${r}-${c}`);
            if (!charEl) return;

            charEl.classList.remove("selected");

            if (tCols <= VISIBLE_CHARS) {
                charEl.style.display = 'block';
                charEl.style.order = c;
            } else {
                let relCharPos = (c - sCol + tCols) % tCols;
                if (relCharPos < VISIBLE_CHARS) {
                    charEl.style.display = 'block';
                    charEl.style.order = relCharPos;
                } else {
                    charEl.style.display = 'none';
                }
            }
        });
    });

    const activeIcon = document.getElementById(`char-${cursorRow}-${cursorCol}`);
    const activeRow = document.getElementById(`row-${cursorRow}`);

    if (activeIcon) activeIcon.classList.add("selected");
    if (activeRow) activeRow.classList.add("active-row");

    // 3. Keep the grid fixed (No vertical movement)
    const gridContainer = document.getElementById("grid-3d-container");
    gridContainer.style.transform = `rotateY(-15deg) rotateX(10deg)`;

    // 4. Update Dynamic Background
    document.getElementById("dynamic-bg").style.backgroundImage = `url('${game.bgImage}')`;

    // 5. Update Center Text (Name + Game Title)
    document.getElementById("current-char-name").textContent = character.name;
    document.getElementById("current-game-title").textContent = game.gameName;
    document.getElementById("current-game-title").style.display = 'block';

    // Hide the logo image in the left panel if it exists (returning to original design)
    const gameLogoImg = document.getElementById("current-game-logo");
    if (gameLogoImg) gameLogoImg.style.display = 'none';

    // 6. Update Coverflow Data
    updateCoverflow(currentRowArray, cursorCol, game.gameId);
}

let lastCoverflowGame = null;

// Left Section 3D Coverflow Update
function updateCoverflow(charsArray, activeIndex, gameId) {
    const container = document.getElementById("coverflow-container");

    // Initialize DOM elements for the current game only once
    if (lastCoverflowGame !== gameId) {
        container.innerHTML = "";
        charsArray.forEach((char, i) => {
            const div = document.createElement("div");
            div.className = "coverflow-item hidden";
            div.id = `cover-item-${i}`;
            const img = document.createElement("img");
            img.src = char.image;
            img.alt = char.name;
            div.appendChild(img);
            container.appendChild(div);
        });
        lastCoverflowGame = gameId; // Force flush so CSS transition starts cleanly
        // Small delay to allow CSS to register the new elements before sliding them
        setTimeout(() => updateCoverflowClasses(charsArray, activeIndex), 50);
        return;
    }

    updateCoverflowClasses(charsArray, activeIndex);
}

function updateCoverflowClasses(charsArray, activeIndex) {
    let prevIndex = activeIndex - 1;
    if (prevIndex < 0) prevIndex = charsArray.length - 1;

    let nextIndex = activeIndex + 1;
    if (nextIndex >= charsArray.length) nextIndex = 0;

    charsArray.forEach((_, i) => {
        const div = document.getElementById(`cover-item-${i}`);
        if (!div) return;
        div.className = "coverflow-item"; // Reset class

        if (i === activeIndex) {
            div.classList.add("current");
        } else if (i === prevIndex) {
            div.classList.add("prev");
        } else if (i === nextIndex) {
            div.classList.add("next");
        } else {
            // Determine relative direction to hide elegantly
            let diff = i - activeIndex;
            const half = charsArray.length / 2;
            if (diff > half) diff -= charsArray.length;
            if (diff < -half) diff += charsArray.length;

            if (diff < 0) {
                div.classList.add("hidden-left");
            } else {
                div.classList.add("hidden-right");
            }
        }
    });
}

function setupKeyboardListeners() {
    document.addEventListener("keydown", (e) => {
        if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
        }

        switch (e.key) {
            case "ArrowUp":
                cursorRow--;
                if (cursorRow < 0) cursorRow = ROSTERS.length - 1;

                if (ROSTERS.length > VISIBLE_GAMES) {
                    let relUp = (cursorRow - startRow + ROSTERS.length) % ROSTERS.length;
                    if (relUp >= VISIBLE_GAMES) {
                        startRow = cursorRow;
                    }
                }
                adjustColumn();
                break;

            case "ArrowDown":
                cursorRow++;
                if (cursorRow >= ROSTERS.length) cursorRow = 0;

                if (ROSTERS.length > VISIBLE_GAMES) {
                    let relDown = (cursorRow - startRow + ROSTERS.length) % ROSTERS.length;
                    if (relDown >= VISIBLE_GAMES) {
                        startRow = (cursorRow - VISIBLE_GAMES + 1 + ROSTERS.length) % ROSTERS.length;
                    }
                }
                adjustColumn();
                break;

            case "ArrowLeft":
                const tColsL = ROSTERS[cursorRow].chars.length;
                cursorCol--;
                if (cursorCol < 0) cursorCol = tColsL - 1;

                if (tColsL > VISIBLE_CHARS) {
                    let relL = (cursorCol - rowStartCols[cursorRow] + tColsL) % tColsL;
                    if (relL >= VISIBLE_CHARS) {
                        rowStartCols[cursorRow] = cursorCol;
                    }
                }
                break;

            case "ArrowRight":
                const tColsR = ROSTERS[cursorRow].chars.length;
                cursorCol++;
                if (cursorCol >= tColsR) cursorCol = 0;

                if (tColsR > VISIBLE_CHARS) {
                    let relR = (cursorCol - rowStartCols[cursorRow] + tColsR) % tColsR;
                    if (relR >= VISIBLE_CHARS) {
                        rowStartCols[cursorRow] = (cursorCol - VISIBLE_CHARS + 1 + tColsR) % tColsR;
                    }
                }
                break;

            case "Enter":
                saveCharacter();
                return;
            default:
                return;
        }

        updateUI();
    });
}

function adjustColumn() {
    const totalCols = ROSTERS[cursorRow].chars.length;
    if (cursorCol >= totalCols) {
        cursorCol = totalCols - 1;
    }

    if (totalCols > VISIBLE_CHARS) {
        let relPos = (cursorCol - rowStartCols[cursorRow] + totalCols) % totalCols;
        if (relPos >= VISIBLE_CHARS) {
            rowStartCols[cursorRow] = (cursorCol - VISIBLE_CHARS + 1 + totalCols) % totalCols;
        }
    }
}

function saveCharacter() {
    const character = ROSTERS[cursorRow].chars[cursorCol];

    // Guardar en localStorage
    localStorage.setItem("selectedCharacterName", character.name);

    // Guardar en la API (Base de Datos)
    const token = localStorage.getItem("token");
    if (token) {
        fetch("https://overdrivexapi.onrender.com/user/avatar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                avatar_url: character.icon,
                full_char_url: character.image
            })
        })
            .then(res => res.json())
            .then(data => {
                console.log("API Avatar Sync:", data);
                // Actualización inmediata local
                localStorage.setItem("userAvatar", character.icon);
                localStorage.setItem("userFullChar", character.image);
                if (typeof updateNavbarProfilePic === 'function') {
                    updateNavbarProfilePic();
                }
            })
            .catch(err => console.error("API Avatar Error:", err));
    }

    // Visual Feedback
    const promptBox = document.getElementById("save-prompt");
    const originalHTML = promptBox.innerHTML;

    promptBox.innerHTML = `<span class="btn-indicator"><i class="fa-solid fa-check"></i></span> ¡GUARDADO EN EL PERFIL!`;
    promptBox.classList.add("save-success");

    // Update Navbar Profile immediately if available
    if (typeof updateNavbarProfilePic === 'function') {
        updateNavbarProfilePic();
    }

    setTimeout(() => {
        promptBox.innerHTML = originalHTML;
        promptBox.classList.remove("save-success");
    }, 2000);
}
