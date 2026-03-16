const allTeams = ["IND", "AUS", "ENG", "PAK", "NZ", "SA", "WI", "SL", "BAN", "AFG"];
let userTeam = "";
let tourData = JSON.parse(localStorage.getItem('tourData'));

window.onload = () => {
    let lastResult = localStorage.getItem('lastMatchResult');
    
    // 🔥 AUTO-CLEANER BUG FIX: Check if tournament has exactly 5 teams per group.
    // Agar purana 4-team wala data hai, toh usko reject kar dega aur naya setup khulega!
    if (tourData && tourData.groupA && tourData.groupA.length === 5) {
        userTeam = tourData.userTeam; 
        document.getElementById('screen-tour-setup').classList.add('hidden');
        document.getElementById('screen-tour-dashboard').classList.remove('hidden');
        
        if (lastResult) {
            processMatchResult(lastResult === 'WIN');
            localStorage.removeItem('lastMatchResult');
        }
        renderDashboard();
    } else {
        // Purana data delete karo aur Fresh 10-team Tournament start karo
        localStorage.removeItem('tourData');
        document.getElementById('screen-tour-setup').classList.remove('hidden');
        document.getElementById('screen-tour-dashboard').classList.add('hidden');
        renderTeamsGrid();
    }
};

function renderTeamsGrid() { 
    const grid = document.getElementById('tourTeamsGrid'); 
    grid.innerHTML = ""; 
    allTeams.forEach(code => { 
        const btn = document.createElement('div'); 
        btn.className = "team-btn"; 
        btn.innerHTML = code; 
        btn.onclick = () => startNewTournament(code); 
        grid.appendChild(btn); 
    }); 
}

function startNewTournament(selectedTeam) {
    userTeam = selectedTeam;
    localStorage.setItem('userTeam', userTeam);
    
    let available = allTeams.filter(t => t !== userTeam);
    // Shuffle remaining 9 teams
    available = available.sort(() => 0.5 - Math.random()); 
    
    // Group A gets 5 Teams (User + 4 AI), Group B gets 5 Teams (5 AI)
    let groupA = [userTeam, available[0], available[1], available[2], available[3]].map(t => ({team: t, p: 0, w: 0, l: 0, pts: 0}));
    let groupB = [available[4], available[5], available[6], available[7], available[8]].map(t => ({team: t, p: 0, w: 0, l: 0, pts: 0}));

    // EXACT 4 ROUNDS SCHEDULE FOR 5 TEAMS (10 Matches Total per group)
    let scheduleA = [
        [{t1: groupA[0].team, t2: groupA[1].team}, {t1: groupA[2].team, t2: groupA[3].team}],
        [{t1: groupA[0].team, t2: groupA[2].team}, {t1: groupA[1].team, t2: groupA[4].team}],
        [{t1: groupA[0].team, t2: groupA[3].team}, {t1: groupA[2].team, t2: groupA[4].team}],
        [{t1: groupA[0].team, t2: groupA[4].team}, {t1: groupA[1].team, t2: groupA[2].team}, {t1: groupA[1].team, t2: groupA[3].team}, {t1: groupA[3].team, t2: groupA[4].team}]
    ];

    let scheduleB = [
        [{t1: groupB[0].team, t2: groupB[1].team}, {t1: groupB[2].team, t2: groupB[3].team}],
        [{t1: groupB[0].team, t2: groupB[2].team}, {t1: groupB[1].team, t2: groupB[4].team}],
        [{t1: groupB[0].team, t2: groupB[3].team}, {t1: groupB[2].team, t2: groupB[4].team}],
        [{t1: groupB[0].team, t2: groupB[4].team}, {t1: groupB[1].team, t2: groupB[2].team}, {t1: groupB[1].team, t2: groupB[3].team}, {t1: groupB[3].team, t2: groupB[4].team}]
    ];

    tourData = {
        userTeam: userTeam,
        groupA: groupA, groupB: groupB,
        scheduleA: scheduleA, scheduleB: scheduleB,
        currentRound: 0,
        stage: "GROUP", 
        logs: []
    };
    
    saveData();
    
    document.getElementById('screen-tour-setup').classList.add('hidden');
    document.getElementById('screen-tour-dashboard').classList.remove('hidden');
    renderDashboard();
}

function saveData() { localStorage.setItem('tourData', JSON.stringify(tourData)); }

function renderDashboard() {
    renderTable('groupATable', tourData.groupA);
    renderTable('groupBTable', tourData.groupB);
    
    const title = document.getElementById('stageTitle');
    const btn = document.getElementById('playMatchBtn');
    
    if (tourData.stage === "GROUP") {
        title.innerText = `GROUP STAGE - ROUND ${tourData.currentRound + 1}`;
        let myMatch = tourData.scheduleA[tourData.currentRound].find(m => m.t1 === userTeam || m.t2 === userTeam);
        let opponent = (myMatch.t1 === userTeam) ? myMatch.t2 : myMatch.t1;
        
        document.getElementById('oppTeamDisplay').innerText = opponent;
        document.getElementById('userTeamDisplay').innerText = userTeam;
    } 
    else if (tourData.stage === "SEMI") {
        title.innerText = "🏆 SEMI-FINAL 🏆";
        title.style.color = "var(--neon-gold)";
        document.getElementById('oppTeamDisplay').innerText = tourData.semiOpponent;
        document.getElementById('userTeamDisplay').innerText = userTeam;
    }
    else if (tourData.stage === "FINAL") {
        title.innerText = "👑 GRAND FINAL 👑";
        title.style.color = "var(--neon-gold)";
        document.getElementById('oppTeamDisplay').innerText = tourData.finalOpponent;
        document.getElementById('userTeamDisplay').innerText = userTeam;
    }
    else if (tourData.stage === "ELIMINATED") {
        title.innerText = "💔 ELIMINATED 💔";
        document.querySelector('.vs-display').innerHTML = "<h3 style='color:var(--neon-red)'>Tournament Over</h3>";
        btn.innerText = "START NEW TOURNAMENT";
        btn.onclick = resetTournament;
    }
    else if (tourData.stage === "WINNER") {
        title.innerText = "🌍 WORLD CHAMPIONS 🌍";
        document.querySelector('.vs-display').innerHTML = "<h3 style='color:var(--neon-gold)'>You Won The World Cup!</h3>";
        btn.innerText = "START NEW TOURNAMENT";
        btn.onclick = resetTournament;
    }

    const logBox = document.getElementById('aiMatchesLog');
    logBox.innerHTML = "<h4 style='margin-top:0;'>Tournament Updates:</h4>";
    tourData.logs.slice().reverse().forEach(log => {
        logBox.innerHTML += `<div class="ai-match-res">${log}</div>`;
    });
}

function renderTable(tableId, group) {
    let tbody = document.querySelector(`#${tableId} tbody`);
    tbody.innerHTML = "";
    group.sort((a, b) => b.pts - a.pts);
    group.forEach((team, index) => {
        // Top 2 highlighted only when all 4 matches are done
        let rowClass = (index < 2 && tourData.currentRound >= 4) ? "top-two" : "";
        let isUser = team.team === userTeam ? `style="color:var(--neon-blue);"` : "";
        tbody.innerHTML += `
            <tr class="${rowClass}" ${isUser}>
                <td>${team.team}</td><td>${team.p}</td><td>${team.w}</td><td>${team.l}</td><td style="font-weight:bold; color:var(--neon-gold);">${team.pts}</td>
            </tr>
        `;
    });
}

function playTournamentMatch() {
    localStorage.setItem('isTournamentMode', 'true');
    localStorage.setItem('gameFormat', 'T20');
    
    if (tourData.stage === "GROUP") {
        let myMatch = tourData.scheduleA[tourData.currentRound].find(m => m.t1 === userTeam || m.t2 === userTeam);
        let opponent = (myMatch.t1 === userTeam) ? myMatch.t2 : myMatch.t1;
        localStorage.setItem('oppTeam', opponent);
    } else if (tourData.stage === "SEMI") {
        localStorage.setItem('oppTeam', tourData.semiOpponent);
    } else if (tourData.stage === "FINAL") {
        localStorage.setItem('oppTeam', tourData.finalOpponent);
    }
    
    window.location.href = "tour_match.html"; 
}

function processMatchResult(userWon) {
    let logMsg = "";
    if (tourData.stage === "GROUP") {
        let userObj = tourData.groupA.find(t => t.team === userTeam);
        let myMatch = tourData.scheduleA[tourData.currentRound].find(m => m.t1 === userTeam || m.t2 === userTeam);
        let oppName = (myMatch.t1 === userTeam) ? myMatch.t2 : myMatch.t1;
        let oppObj = tourData.groupA.find(t => t.team === oppName);

        userObj.p++; oppObj.p++;
        if(userWon) { userObj.w++; userObj.pts += 2; oppObj.l++; logMsg = `<b>${userTeam}</b> defeated ${oppName}`; }
        else { oppObj.w++; oppObj.pts += 2; userObj.l++; logMsg = `<b>${oppName}</b> defeated ${userTeam}`; }
        tourData.logs.push(logMsg);

        // Simulate other matches in this round safely
        tourData.scheduleA[tourData.currentRound].forEach(m => {
            if (m.t1 !== userTeam && m.t2 !== userTeam) simulateAIMatch(tourData.groupA, m);
        });
        tourData.scheduleB[tourData.currentRound].forEach(m => {
            simulateAIMatch(tourData.groupB, m);
        });

        tourData.currentRound++;

        // Group Stage ends after 4 matches
        if (tourData.currentRound === 4) {
            tourData.groupA.sort((a, b) => b.pts - a.pts);
            tourData.groupB.sort((a, b) => b.pts - a.pts);
            
            if (tourData.groupA[0].team === userTeam || tourData.groupA[1].team === userTeam) {
                tourData.stage = "SEMI";
                if(tourData.groupA[0].team === userTeam) {
                    tourData.semiOpponent = tourData.groupB[1].team;
                    tourData.otherSemi = {t1: tourData.groupB[0].team, t2: tourData.groupA[1].team};
                } else {
                    tourData.semiOpponent = tourData.groupB[0].team;
                    tourData.otherSemi = {t1: tourData.groupA[0].team, t2: tourData.groupB[1].team};
                }
                tourData.logs.push("🔥 QUALIFIED FOR SEMI-FINALS! 🔥");
            } else {
                tourData.stage = "ELIMINATED";
            }
        }
    } 
    else if (tourData.stage === "SEMI") {
        if(userWon) {
            tourData.logs.push(`<b>${userTeam}</b> won the Semi-Final!`);
            let otherWinner = (Math.random() > 0.5) ? tourData.otherSemi.t1 : tourData.otherSemi.t2;
            tourData.logs.push(`<b>${otherWinner}</b> won the other Semi-Final.`);
            tourData.stage = "FINAL";
            tourData.finalOpponent = otherWinner;
        } else {
            tourData.stage = "ELIMINATED";
        }
    }
    else if (tourData.stage === "FINAL") {
        if(userWon) tourData.stage = "WINNER";
        else tourData.stage = "ELIMINATED";
    }

    saveData();
}

function simulateAIMatch(groupArray, match) {
    if(!match) return;
    let t1Obj = groupArray.find(t => t.team === match.t1);
    let t2Obj = groupArray.find(t => t.team === match.t2);
    if(!t1Obj || !t2Obj) return; // safety check
    
    t1Obj.p++; t2Obj.p++;
    if(Math.random() > 0.5) { t1Obj.w++; t1Obj.pts += 2; t2Obj.l++; tourData.logs.push(`<b>${match.t1}</b> defeated ${match.t2}`); }
    else { t2Obj.w++; t2Obj.pts += 2; t1Obj.l++; tourData.logs.push(`<b>${match.t2}</b> defeated ${match.t1}`); }
}

function resetTournament() {
    localStorage.removeItem('tourData');
    localStorage.removeItem('isTournamentMode');
    window.location.reload();
}