// Hamari 16 Teams ki list
const allTeams = [
    "IND", "AUS", "ENG", "PAK", 
    "NZ", "SA", "WI", "SL", 
    "BAN", "AFG", "ZIM", "IRE", 
    "NEP", "CAN", "SCO", "UAE"
];

let myTeam = null;
let oppTeam = null;

const teamsGrid = document.getElementById('teamsGrid');
const mainTitle = document.getElementById('mainTitle');
const subTitle = document.getElementById('subTitle');

// Screen par teams dikhane ka function
function renderTeams(isOpponentPhase = false) {
    teamsGrid.innerHTML = ''; // Grid clear karo

    allTeams.forEach(teamCode => {
        // Agar opponent chun rahe hain, toh khud ki team hide kar do
        if (isOpponentPhase && teamCode === myTeam) {
            return;
        }

        const btn = document.createElement('div');
        btn.className = "team-box";
        btn.innerText = teamCode;

        // Click Event
        btn.onclick = () => handleTeamClick(teamCode);

        teamsGrid.appendChild(btn);
    });
}

// Jab kisi team par click ho
function handleTeamClick(teamCode) {
    if (myTeam === null) {
        // STEP 1: User ne apni team select ki
        myTeam = teamCode;
        
        // Title aur UI update karo Opponent ke liye
        mainTitle.innerText = "SELECT OPPONENT";
        subTitle.innerText = "Who will you face?";
        document.querySelector('.glass-panel').classList.add('opponent-mode');
        
        // Grid wapas load karo (is baar meri team nahi dikhegi)
        renderTeams(true);

    } else if (oppTeam === null) {
        // STEP 2: User ne Opponent select kiya
        oppTeam = teamCode;
        
        // Dono teams Local Storage mein save karo
        localStorage.setItem('userTeam', myTeam);
        localStorage.setItem('oppTeam', oppTeam);

        // Seedha Squad page par le jao
        window.location.href = 'squad.html';
    }
}

// Page load hote hi teams dikhao
renderTeams();