// 20 Current Indian T20 Players (Post Retirements)
const indianSquad = [
    { id: 1, name: "Suryakumar Yadav", role: "BAT" },
    { id: 2, name: "Yashasvi Jaiswal", role: "BAT" },
    { id: 3, name: "Shubman Gill", role: "BAT" },
    { id: 4, name: "Ruturaj Gaikwad", role: "BAT" },
    { id: 5, name: "Rinku Singh", role: "BAT" },
    { id: 6, name: "Abhishek Sharma", role: "BAT" },
    { id: 7, name: "Rishabh Pant", role: "WK" },
    { id: 8, name: "Sanju Samson", role: "WK" },
    { id: 9, name: "Ishan Kishan", role: "WK" },
    { id: 10, name: "Hardik Pandya", role: "AR" },
    { id: 11, name: "Axar Patel", role: "AR" },
    { id: 12, name: "Washington Sundar", role: "AR" },
    { id: 13, name: "Shivam Dube", role: "AR" },
    { id: 14, name: "Jasprit Bumrah", role: "BOWL" },
    { id: 15, name: "Arshdeep Singh", role: "BOWL" },
    { id: 16, name: "Mohammed Siraj", role: "BOWL" },
    { id: 17, name: "Ravi Bishnoi", role: "BOWL" },
    { id: 18, name: "Kuldeep Yadav", role: "BOWL" },
    { id: 19, name: "Avesh Khan", role: "BOWL" },
    { id: 20, name: "Mukesh Kumar", role: "BOWL" }
];

let selectedPlayers = []; // IDs of selected players
let captainId = null; // ID of the captain

const playerListDiv = document.getElementById('player-list');
const statusBar = document.getElementById('status-bar');
const btnLock = document.getElementById('btn-lock');

// 1. Dender Players to Screen
function renderPlayers() {
    playerListDiv.innerHTML = ''; // Clear list
    
    indianSquad.forEach(player => {
        let isSelected = selectedPlayers.includes(player.id);
        let isCaptain = captainId === player.id;

        // Determine badge class
        let badgeClass = "role-bat";
        if(player.role === "WK") badgeClass = "role-wk";
        if(player.role === "AR") badgeClass = "role-ar";
        if(player.role === "BOWL") badgeClass = "role-bowl";

        const row = document.createElement('div');
        row.className = `player-row ${isSelected ? 'selected' : ''}`;
        
        row.innerHTML = `
            <div class="player-info">
                <span class="role-badge ${badgeClass}">${player.role}</span>
                <span class="player-name">${player.name}</span>
            </div>
            <div class="player-actions">
                <button class="btn-cap ${isCaptain ? 'is-captain' : ''}" onclick="toggleCaptain(${player.id})">C</button>
                <button class="btn-select" onclick="togglePlayer(${player.id})">${isSelected ? '✓' : '+'}</button>
            </div>
        `;
        playerListDiv.appendChild(row);
    });
}

// 2. Toggle Player Selection
function togglePlayer(id) {
    if (selectedPlayers.includes(id)) {
        // Remove player
        selectedPlayers = selectedPlayers.filter(playerId => playerId !== id);
        // If removed player was captain, remove captaincy
        if (captainId === id) captainId = null;
    } else {
        // Add player (max 11)
        if (selectedPlayers.length < 11) {
            selectedPlayers.push(id);
        } else {
            alert("Maximum 11 players can be selected!");
        }
    }
    checkRequirements();
    renderPlayers();
}

// 3. Toggle Captaincy
function toggleCaptain(id) {
    if (!selectedPlayers.includes(id)) return; // Only selected players can be captain
    
    if (captainId === id) {
        captainId = null; // Remove captaincy
    } else {
        captainId = id; // Make captain
    }
    checkRequirements();
    renderPlayers();
}

// 4. Validate Team Requirements
function checkRequirements() {
    let wkCount = 0;
    let bowlOptions = 0;

    selectedPlayers.forEach(id => {
        let player = indianSquad.find(p => p.id === id);
        if (player.role === "WK") wkCount++;
        if (player.role === "AR" || player.role === "BOWL") bowlOptions++;
    });

    let is11 = selectedPlayers.length === 11;
    let hasWk = wkCount >= 1;
    let hasBowlers = bowlOptions >= 5;
    let hasCap = captainId !== null;

    if (is11 && hasWk && hasBowlers && hasCap) {
        statusBar.innerText = "TEAM BALANCED! READY TO DOMINATE.";
        statusBar.classList.add('ready');
        btnLock.disabled = false;
    } else {
        statusBar.classList.remove('ready');
        btnLock.disabled = true;
        
        // Show what is missing
        let missing = [];
        if (!is11) missing.push(`Pick ${11 - selectedPlayers.length} more`);
        if (!hasWk) missing.push("Need 1 WK");
        if (!hasBowlers) missing.push(`Need ${5 - bowlOptions} more Bowlers`);
        if (!hasCap && is11) missing.push("Select a Captain (C)"); // Show cap warning only when 11 picked
        
        statusBar.innerText = "REQUIREMENTS: " + missing.join(" | ");
    }
}

// 5. Lock Squad and Proceed
function lockSquad() {
    // Getting final player details based on IDs
    let finalSquad = selectedPlayers.map(id => indianSquad.find(p => p.id === id));
    
    // Saving to Local Storage for the next page
    localStorage.setItem('mySquad', JSON.stringify(finalSquad));
    localStorage.setItem('captainId', captainId);

    alert("Squad Locked Successfully!\n\nPartner, ab batao Match shuru karein ya Toss page par jayein?");
    
    // Agla page link (Jab tum bataoge)
    window.location.href = 't20match.html'; 
}

// Initialize Page
renderPlayers();