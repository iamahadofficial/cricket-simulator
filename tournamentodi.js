const allTeams = ["IND", "AUS", "ENG", "PAK", "NZ", "SA", "WI", "SL", "BAN", "AFG"];
let userTeam = "";

// 🔥 UNIQUE STORAGE KEY FOR ODI: 'tourDataOdi'
let tourDataOdi = JSON.parse(localStorage.getItem('tourDataOdi'));

window.onload = () => {
    // 🔥 UNIQUE MATCH RESULT KEY FOR ODI
    let lastResult = localStorage.getItem('lastMatchResultOdi');
    
    if (tourDataOdi && tourDataOdi.groupA && tourDataOdi.groupA.length === 5) {
        userTeam = tourDataOdi.userTeam; 
        document.getElementById('screen-tour-setup').classList.add('hidden');
        document.getElementById('screen-tour-dashboard').classList.remove('hidden');
        
        if (lastResult) {
            processMatchResult(lastResult === 'WIN');
            localStorage.removeItem('lastMatchResultOdi');
        }
        renderDashboard();
    } else {
        localStorage.removeItem('tourDataOdi');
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
    available = available.sort(() => 0.5 - Math.random()); 
    
    let groupA = [userTeam, available[0], available[1], available[2], available[3]].map(t => ({team: t, p: 0, w: 0, l: 0, pts: 0}));
    let groupB = [available[4], available[5], available[6], available[7], available[8]].map(t => ({team: t, p: 0, w: 0, l: 0, pts: 0}));

    let scheduleA = [
        [{t1: groupA[0].team, t2: groupA[1].team}, {t1: groupA[2].team, t2: groupA[3].team}],
        [{t1: groupA[0].team, t2: groupA[2].team}, {t1: groupA[1].team, t2: groupA[4].team}],
        [{t1: groupA[0].team, t2: groupA[3].team}, {t1: groupA[2].team, t2: groupA[4].team}],
        [{t1: groupA[0].team, t2: groupA[4].team}, {t1: groupA[1].team, t2: groupA[3].team}],
        [{t1: groupA[1].team, t2: groupA[2].team}, {t1: groupA[3].team, t2: groupA[4].team}]  
    ];

    let scheduleB = [
        [{t1: groupB[0].team, t2: groupB[1].team}, {t1: groupB[2].team, t2: groupB[3].team}],
        [{t1: groupB[0].team, t2: groupB[2].team}, {t1: groupB[1].team, t2: groupB[4].team}],
        [{t1: groupB[0].team, t2: groupB[3].team}, {t1: groupB[2].team, t2: groupB[4].team}],
        [{t1: groupB[0].team, t2: groupB[4].team}, {t1: groupB[1].team, t2: groupB[3].team}],
        [{t1: groupB[1].team, t2: groupB[2].team}, {t1: groupB[3].team, t2: groupB[4].team}]
    ];

    tourDataOdi = {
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

function saveData() { localStorage.setItem('tourDataOdi', JSON.stringify(tourDataOdi)); }

function renderDashboard() {
    renderTable('groupATable', tourDataOdi.groupA);
    renderTable('groupBTable', tourDataOdi.groupB);
    
    const title = document.getElementById('stageTitle');
    const btn = document.getElementById('playMatchBtn');
    
    if (tourDataOdi.stage === "GROUP") {
        let myMatch = tourDataOdi.scheduleA[tourDataOdi.currentRound].find(m => m.t1 === userTeam || m.t2 === userTeam);
        
        if (myMatch) {
            title.innerText = `GROUP STAGE - ROUND ${tourDataOdi.currentRound + 1}`;
            let opponent = (myMatch.t1 === userTeam) ? myMatch.t2 : myMatch.t1;
            document.getElementById('oppTeamDisplay').innerText = opponent;
            document.getElementById('userTeamDisplay').innerText = userTeam;
            btn.innerText = "ENTER ODI ARENA ➡️";
            btn.onclick = playTournamentMatch;
        } else {
            title.innerText = `GROUP STAGE - ROUND ${tourDataOdi.currentRound + 1} (REST)`;
            document.querySelector('.vs-display').innerHTML = "<h3 style='color:var(--neon-blue)'>YOUR TEAM IS RESTING THIS ROUND</h3>";
            btn.innerText = "SIMULATE ROUND ➡️";
            btn.onclick = simulateByeRound;
        }
    } 
    else if (tourDataOdi.stage === "SEMI") {
        title.innerText = "🏆 SEMI-FINAL 🏆";
        title.style.color = "var(--neon-gold)";
        document.querySelector('.vs-display').innerHTML = `
            <span class="team-name" style="color: var(--neon-blue);">${userTeam}</span>
            <span class="vs-circle">VS</span>
            <span class="team-name" style="color: var(--neon-red);">${tourDataOdi.semiOpponent}</span>
        `;
        btn.innerText = "PLAY SEMI-FINAL ➡️";
        btn.onclick = playTournamentMatch;
    }
    else if (tourDataOdi.stage === "FINAL") {
        title.innerText = "👑 GRAND FINAL 👑";
        title.style.color = "var(--neon-gold)";
        document.querySelector('.vs-display').innerHTML = `
            <span class="team-name" style="color: var(--neon-blue);">${userTeam}</span>
            <span class="vs-circle">VS</span>
            <span class="team-name" style="color: var(--neon-red);">${tourDataOdi.finalOpponent}</span>
        `;
        btn.innerText = "PLAY FINAL ➡️";
        btn.onclick = playTournamentMatch;
    }
    else if (tourDataOdi.stage === "ELIMINATED") {
        title.innerText = "💔 ELIMINATED 💔";
        document.querySelector('.vs-display').innerHTML = "<h3 style='color:var(--neon-red)'>Tournament Over</h3>";
        btn.innerText = "START NEW ODI TOURNAMENT";
        btn.onclick = resetTournament;
    }
    else if (tourDataOdi.stage === "WINNER") {
        title.innerText = "🌍 ODI WORLD CHAMPIONS 🌍";
        document.querySelector('.vs-display').innerHTML = "<h3 style='color:var(--neon-gold)'>You Won The World Cup!</h3>";
        btn.innerText = "START NEW ODI TOURNAMENT";
        btn.onclick = resetTournament;
    }

    const logBox = document.getElementById('aiMatchesLog');
    logBox.innerHTML = "<h4 style='margin-top:0;'>Tournament Updates:</h4>";
    tourDataOdi.logs.slice().reverse().forEach(log => {
        logBox.innerHTML += `<div class="ai-match-res">${log}</div>`;
    });
}

function renderTable(tableId, group) {
    let tbody = document.querySelector(`#${tableId} tbody`);
    tbody.innerHTML = "";
    group.sort((a, b) => b.pts - a.pts);
    group.forEach((team, index) => {
        let rowClass = (index < 2 && tourDataOdi.currentRound >= 5) ? "top-two" : "";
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
    localStorage.setItem('gameFormat', 'ODI'); // FORCING IT TO ODI
    
    if (tourDataOdi.stage === "GROUP") {
        let myMatch = tourDataOdi.scheduleA[tourDataOdi.currentRound].find(m => m.t1 === userTeam || m.t2 === userTeam);
        let opponent = (myMatch.t1 === userTeam) ? myMatch.t2 : myMatch.t1;
        localStorage.setItem('oppTeam', opponent);
    } else if (tourDataOdi.stage === "SEMI") {
        localStorage.setItem('oppTeam', tourDataOdi.semiOpponent);
    } else if (tourDataOdi.stage === "FINAL") {
        localStorage.setItem('oppTeam', tourDataOdi.finalOpponent);
    }
    
    // REDIRECT TO THE NEW ODI MATCH FILE
    window.location.href = "tour_matchodi.html"; 
}

function processMatchResult(userWon) {
    let logMsg = "";
    if (tourDataOdi.stage === "GROUP") {
        let userObj = tourDataOdi.groupA.find(t => t.team === userTeam);
        let myMatch = tourDataOdi.scheduleA[tourDataOdi.currentRound].find(m => m.t1 === userTeam || m.t2 === userTeam);
        let oppName = (myMatch.t1 === userTeam) ? myMatch.t2 : myMatch.t1;
        let oppObj = tourDataOdi.groupA.find(t => t.team === oppName);

        userObj.p++; oppObj.p++;
        if(userWon) { userObj.w++; userObj.pts += 2; oppObj.l++; logMsg = `<b>${userTeam}</b> defeated ${oppName}`; }
        else { oppObj.w++; oppObj.pts += 2; userObj.l++; logMsg = `<b>${oppName}</b> defeated ${userTeam}`; }
        tourDataOdi.logs.push(logMsg);

        tourDataOdi.scheduleA[tourDataOdi.currentRound].forEach(m => {
            if (m.t1 !== userTeam && m.t2 !== userTeam) simulateAIMatch(tourDataOdi.groupA, m);
        });
        tourDataOdi.scheduleB[tourDataOdi.currentRound].forEach(m => {
            simulateAIMatch(tourDataOdi.groupB, m);
        });

        tourDataOdi.currentRound++;
    } 
    else if (tourDataOdi.stage === "SEMI") {
        if(userWon) {
            tourDataOdi.logs.push(`<b>${userTeam}</b> won the Semi-Final!`);
            let otherWinner = (Math.random() > 0.5) ? tourDataOdi.otherSemi.t1 : tourDataOdi.otherSemi.t2;
            tourDataOdi.logs.push(`<b>${otherWinner}</b> won the other Semi-Final.`);
            tourDataOdi.stage = "FINAL";
            tourDataOdi.finalOpponent = otherWinner;
        } else {
            tourDataOdi.stage = "ELIMINATED";
        }
    }
    else if (tourDataOdi.stage === "FINAL") {
        if(userWon) tourDataOdi.stage = "WINNER";
        else tourDataOdi.stage = "ELIMINATED";
    }

    saveData();
}

function simulateByeRound() {
    tourDataOdi.scheduleA[tourDataOdi.currentRound].forEach(m => simulateAIMatch(tourDataOdi.groupA, m));
    tourDataOdi.scheduleB[tourDataOdi.currentRound].forEach(m => simulateAIMatch(tourDataOdi.groupB, m));
    tourDataOdi.logs.push(`<b>${userTeam}</b> rested this round.`);
    
    tourDataOdi.currentRound++;

    if (tourDataOdi.currentRound === 5) {
        tourDataOdi.groupA.sort((a, b) => b.pts - a.pts);
        tourDataOdi.groupB.sort((a, b) => b.pts - a.pts);
        
        if (tourDataOdi.groupA[0].team === userTeam || tourDataOdi.groupA[1].team === userTeam) {
            tourDataOdi.stage = "SEMI";
            if(tourDataOdi.groupA[0].team === userTeam) {
                tourDataOdi.semiOpponent = tourDataOdi.groupB[1].team;
                tourDataOdi.otherSemi = {t1: tourDataOdi.groupB[0].team, t2: tourDataOdi.groupA[1].team};
            } else {
                tourDataOdi.semiOpponent = tourDataOdi.groupB[0].team;
                tourDataOdi.otherSemi = {t1: tourDataOdi.groupA[0].team, t2: tourDataOdi.groupB[1].team};
            }
            tourDataOdi.logs.push("🔥 QUALIFIED FOR SEMI-FINALS! 🔥");
        } else {
            tourDataOdi.stage = "ELIMINATED";
        }
    }
    saveData();
    renderDashboard();
}

function simulateAIMatch(groupArray, match) {
    if(!match) return;
    let t1Obj = groupArray.find(t => t.team === match.t1);
    let t2Obj = groupArray.find(t => t.team === match.t2);
    if(!t1Obj || !t2Obj) return;
    
    t1Obj.p++; t2Obj.p++;
    if(Math.random() > 0.5) { t1Obj.w++; t1Obj.pts += 2; t2Obj.l++; tourDataOdi.logs.push(`<b>${match.t1}</b> defeated ${match.t2}`); }
    else { t2Obj.w++; t2Obj.pts += 2; t1Obj.l++; tourDataOdi.logs.push(`<b>${match.t2}</b> defeated ${match.t1}`); }
}

function resetTournament() {
    localStorage.removeItem('tourDataOdi');
    localStorage.removeItem('isTournamentMode');
    window.location.reload();
}