const iplTeams = ["CSK", "MI", "RCB", "KKR", "SRH", "RR", "DC", "PBKS", "GT", "LSG"];

// 🔥 PLAYER DB SO AI CAN ASSIGN RUNS/WICKETS (UPDATED SQUADS)
const teamsDB = { 
    "CSK": ["Ruturaj Gaikwad", "Devon Conway", "Rachin Ravindra", "Shivam Dube", "Ravindra Jadeja", "MS Dhoni", "Sam Curran", "R Ashwin", "Rahul Tripathi", "Khaleel Ahmed", "Noor Ahmad", "Matheesha Pathirana", "Vijay Shankar", "Mukesh Choudhary", "Deepak Hooda"],
    "MI": ["Rohit Sharma", "Suryakumar Yadav", "Hardik Pandya", "Tilak Varma", "Jasprit Bumrah", "Trent Boult", "Will Jacks", "Mitchell Santner", "Deepak Chahar", "Ryan Rickelton", "Robin Minz", "Naman Dhir", "Mujeeb Ur Rahman", "Raj Angad Bawa", "Lizaad Williams"],
    "RCB": ["Virat Kohli", "Rajat Patidar", "Phil Salt", "Liam Livingstone", "Jitesh Sharma", "Tim David", "Krunal Pandya", "Bhuvneshwar Kumar", "Josh Hazlewood", "Yash Dayal", "Rasikh Dar", "Suyash Sharma", "Romario Shepherd", "Nuwan Thushara", "Devdutt Padikkal"],
    "KKR": ["Sunil Narine", "Andre Russell", "Rinku Singh", "Venkatesh Iyer", "Quinton de Kock", "Rahmanullah Gurbaz", "Angkrish Raghuvanshi", "Manish Pandey", "Rovman Powell", "Ramandeep Singh", "Varun Chakaravarthy", "Harshit Rana", "Anrich Nortje", "Spencer Johnson", "Vaibhav Arora"],
    "SRH": ["Pat Cummins", "Travis Head", "Abhishek Sharma", "Heinrich Klaasen", "Ishan Kishan", "Nitish Reddy", "Abhinav Manohar", "Mohammad Shami", "Harshal Patel", "Rahul Chahar", "Adam Zampa", "Jaydev Unadkat", "Kamindu Mendis", "Simarjeet Singh", "Wiaan Mulder"],
    "RR": ["Sanju Samson", "Yashasvi Jaiswal", "Riyan Parag", "Shimron Hetmyer", "Dhruv Jurel", "Nitish Rana", "Wanindu Hasaranga", "Jofra Archer", "Maheesh Theekshana", "Sandeep Sharma", "Akash Madhwal", "Tushar Deshpande", "Fazalhaq Farooqi", "Kwena Maphaka", "Kumar Karthikeya"],
    "DC": ["Axar Patel", "KL Rahul", "Jake Fraser-McGurk", "Faf du Plessis", "Tristan Stubbs", "Abhishek Porel", "Karun Nair", "Sameer Rizvi", "Ashutosh Sharma", "Mitchell Starc", "Kuldeep Yadav", "Mukesh Kumar", "Mohit Sharma", "T Natarajan", "Dushmantha Chameera"],
    "PBKS": ["Shreyas Iyer", "Josh Inglis", "Prabhsimran Singh", "Glenn Maxwell", "Marcus Stoinis", "Shashank Singh", "Aaron Hardie", "Marco Jansen", "Yuzvendra Chahal", "Arshdeep Singh", "Lockie Ferguson", "Harpreet Brar", "Yash Thakur", "Vijaykumar Vyshak", "Azmatullah Omarzai"],
    "GT": ["Shubman Gill", "Jos Buttler", "Sai Sudharsan", "Shahrukh Khan", "Washington Sundar", "Rahul Tewatia", "Rashid Khan", "Kagiso Rabada", "Mohammed Siraj", "Prasidh Krishna", "Gerald Coetzee", "Mahipal Lomror", "Sherfane Rutherford", "R Sai Kishore", "Ishant Sharma"],
    "LSG": ["Rishabh Pant", "Nicholas Pooran", "David Miller", "Aiden Markram", "Mitchell Marsh", "Ayush Badoni", "Abdul Samad", "Shahbaz Ahmed", "Ravi Bishnoi", "Mayank Yadav", "Mohsin Khan", "Avesh Khan", "Akash Deep", "Shamar Joseph", "M Siddharth"]
};

let userTeam = "";
let tourDataIpl = JSON.parse(localStorage.getItem('tourDataIpl'));

window.onload = () => {
    let matchData = JSON.parse(localStorage.getItem('lastMatchDataIpl'));
    
    if (tourDataIpl && tourDataIpl.schedule && tourDataIpl.schedule.length === 14) {
        userTeam = tourDataIpl.userTeam; 
        document.getElementById('screen-tour-setup').classList.add('hidden');
        document.getElementById('screen-tour-dashboard').classList.remove('hidden');
        
        if (matchData) {
            processUserMatch(matchData);
            localStorage.removeItem('lastMatchDataIpl'); 
        } else {
            renderDashboard();
        }
    } else {
        localStorage.removeItem('tourDataIpl');
        document.getElementById('screen-tour-setup').classList.remove('hidden');
        document.getElementById('screen-tour-dashboard').classList.add('hidden');
        renderTeamsGrid();
    }
};

function renderTeamsGrid() { 
    const grid = document.getElementById('tourTeamsGrid'); grid.innerHTML = ""; 
    iplTeams.forEach(code => { 
        const btn = document.createElement('div'); btn.className = "team-btn"; btn.innerHTML = code; btn.onclick = () => startNewTournament(code); grid.appendChild(btn); 
    }); 
}

function startNewTournament(selectedTeam) {
    userTeam = selectedTeam;
    localStorage.setItem('userTeam', userTeam);
    
    let available = iplTeams.filter(t => t !== userTeam);
    available = available.sort(() => 0.5 - Math.random()); 
    let t = [userTeam, ...available];
    
    let table = t.map(team => ({team: team, p: 0, w: 0, l: 0, pts: 0, runsFor: 0, oversFor: 0, runsAgainst: 0, oversAgainst: 0, nrr: 0.00}));
    
    let playerStats = [];
    Object.keys(teamsDB).forEach(team => {
        teamsDB[team].forEach(player => { playerStats.push({ name: player, team: team, runs: 0, wickets: 0 }); });
    });

    let schedule = [
        [{t1: t[0], t2: t[9]}, {t1: t[1], t2: t[8]}, {t1: t[2], t2: t[7]}, {t1: t[3], t2: t[6]}, {t1: t[4], t2: t[5]}],
        [{t1: t[0], t2: t[8]}, {t1: t[9], t2: t[7]}, {t1: t[1], t2: t[6]}, {t1: t[2], t2: t[5]}, {t1: t[3], t2: t[4]}],
        [{t1: t[0], t2: t[7]}, {t1: t[8], t2: t[6]}, {t1: t[9], t2: t[5]}, {t1: t[1], t2: t[4]}, {t1: t[2], t2: t[3]}],
        [{t1: t[0], t2: t[6]}, {t1: t[7], t2: t[5]}, {t1: t[8], t2: t[4]}, {t1: t[9], t2: t[3]}, {t1: t[1], t2: t[2]}],
        [{t1: t[0], t2: t[5]}, {t1: t[6], t2: t[4]}, {t1: t[7], t2: t[3]}, {t1: t[8], t2: t[2]}, {t1: t[9], t2: t[1]}],
        [{t1: t[0], t2: t[4]}, {t1: t[5], t2: t[3]}, {t1: t[6], t2: t[2]}, {t1: t[7], t2: t[1]}, {t1: t[8], t2: t[9]}],
        [{t1: t[0], t2: t[3]}, {t1: t[4], t2: t[2]}, {t1: t[5], t2: t[1]}, {t1: t[6], t2: t[9]}, {t1: t[7], t2: t[8]}],
        [{t1: t[0], t2: t[2]}, {t1: t[3], t2: t[1]}, {t1: t[4], t2: t[9]}, {t1: t[5], t2: t[8]}, {t1: t[6], t2: t[7]}],
        [{t1: t[0], t2: t[1]}, {t1: t[2], t2: t[9]}, {t1: t[3], t2: t[8]}, {t1: t[4], t2: t[7]}, {t1: t[5], t2: t[6]}],
        [{t1: t[9], t2: t[0]}, {t1: t[8], t2: t[1]}, {t1: t[7], t2: t[2]}, {t1: t[6], t2: t[3]}, {t1: t[5], t2: t[4]}], 
        [{t1: t[8], t2: t[0]}, {t1: t[7], t2: t[9]}, {t1: t[6], t2: t[1]}, {t1: t[5], t2: t[2]}, {t1: t[4], t2: t[3]}], 
        [{t1: t[7], t2: t[0]}, {t1: t[6], t2: t[8]}, {t1: t[5], t2: t[9]}, {t1: t[4], t2: t[1]}, {t1: t[3], t2: t[2]}], 
        [{t1: t[6], t2: t[0]}, {t1: t[5], t2: t[7]}, {t1: t[4], t2: t[8]}, {t1: t[3], t2: t[9]}, {t1: t[2], t2: t[1]}], 
        [{t1: t[5], t2: t[0]}, {t1: t[4], t2: t[6]}, {t1: t[3], t2: t[7]}, {t1: t[2], t2: t[8]}, {t1: t[1], t2: t[9]}]  
    ];

    tourDataIpl = { userTeam: userTeam, table: table, schedule: schedule, currentRound: 0, stage: "LEAGUE", playerStats: playerStats, logs: [] };
    saveData();
    document.getElementById('screen-tour-setup').classList.add('hidden');
    document.getElementById('screen-tour-dashboard').classList.remove('hidden');
    renderDashboard();
}

function saveData() { localStorage.setItem('tourDataIpl', JSON.stringify(tourDataIpl)); }

function calculateNRR(teamObj) {
    if(teamObj.oversFor === 0 || teamObj.oversAgainst === 0) return 0;
    let nrr = (teamObj.runsFor / teamObj.oversFor) - (teamObj.runsAgainst / teamObj.oversAgainst);
    return parseFloat(nrr.toFixed(3));
}

function renderDashboard() {
    tourDataIpl.table.forEach(t => { t.nrr = calculateNRR(t); });
    
    tourDataIpl.table.sort((a, b) => {
        if(b.pts !== a.pts) return b.pts - a.pts;
        return b.nrr - a.nrr;
    });

    renderTable('iplTable', tourDataIpl.table);
    renderStats(); 
    
    const title = document.getElementById('stageTitle'); const btn = document.getElementById('playMatchBtn');
    if (tourDataIpl.stage === "LEAGUE") {
        let myMatch = tourDataIpl.schedule[tourDataIpl.currentRound].find(m => m.t1 === userTeam || m.t2 === userTeam);
        title.innerText = `LEAGUE STAGE - ROUND ${tourDataIpl.currentRound + 1} OF 14`;
        let opponent = (myMatch.t1 === userTeam) ? myMatch.t2 : myMatch.t1;
        document.getElementById('oppTeamDisplay').innerText = opponent; document.getElementById('userTeamDisplay').innerText = userTeam;
        btn.innerText = "ENTER ARENA ➡️"; btn.onclick = playTournamentMatch;
    } 
    else if (tourDataIpl.stage === "SEMI") {
        title.innerText = "🏆 PLAYOFFS (SEMI-FINAL) 🏆"; title.style.color = "var(--ipl-gold)";
        document.querySelector('.vs-display').innerHTML = `<span class="team-name" style="color: var(--neon-blue);">${userTeam}</span><span class="vs-circle">VS</span><span class="team-name" style="color: var(--neon-red);">${tourDataIpl.semiOpponent}</span>`;
        btn.innerText = "PLAY PLAYOFF ➡️"; btn.onclick = playTournamentMatch;
    }
    else if (tourDataIpl.stage === "FINAL") {
        title.innerText = "👑 IPL GRAND FINAL 👑"; title.style.color = "var(--ipl-gold)";
        document.querySelector('.vs-display').innerHTML = `<span class="team-name" style="color: var(--neon-blue);">${userTeam}</span><span class="vs-circle">VS</span><span class="team-name" style="color: var(--neon-red);">${tourDataIpl.finalOpponent}</span>`;
        btn.innerText = "PLAY FINAL ➡️"; btn.onclick = playTournamentMatch;
    }
    else if (tourDataIpl.stage === "ELIMINATED" || tourDataIpl.stage === "WINNER") {
        title.innerText = tourDataIpl.stage === "WINNER" ? "🌟 IPL CHAMPIONS 🌟" : "💔 ELIMINATED 💔";
        document.querySelector('.vs-display').innerHTML = `<h3 style='color:${tourDataIpl.stage==="WINNER"?'var(--ipl-gold)':'var(--neon-red)'}'>${tourDataIpl.stage==="WINNER"?'You Won The IPL Trophy!':'Tournament Over'}</h3>`;
        btn.innerText = "START NEW IPL SEASON"; btn.onclick = resetTournament;
    }

    const logBox = document.getElementById('aiMatchesLog');
    logBox.innerHTML = "<h4 style='margin-top:0; color:var(--ipl-gold);'>League Updates:</h4>";
    tourDataIpl.logs.slice().reverse().forEach(log => {
        logBox.innerHTML += `<div class="ai-match-res">${log}</div>`;
    });
}

function renderTable(tableId, group) {
    let tbody = document.querySelector(`#${tableId} tbody`); tbody.innerHTML = "";
    group.forEach((team, index) => {
        let rowClass = (index < 4 && tourDataIpl.currentRound >= 14) ? "top-four" : "";
        let isUser = team.team === userTeam ? `style="color:var(--neon-blue);"` : "";
        let displayNRR = team.nrr > 0 ? `+${team.nrr.toFixed(3)}` : team.nrr.toFixed(3);
        tbody.innerHTML += `<tr class="${rowClass}" ${isUser}><td>${team.team}</td><td>${team.p}</td><td>${team.w}</td><td>${team.l}</td><td>${displayNRR}</td><td style="font-weight:bold; color:var(--ipl-gold);">${team.pts}</td></tr>`;
    });
}

function renderStats() {
    let bats = [...tourDataIpl.playerStats].sort((a,b) => b.runs - a.runs).slice(0, 5);
    let bowls = [...tourDataIpl.playerStats].sort((a,b) => b.wickets - a.wickets).slice(0, 5);
    
    let batHtml = "";
    bats.forEach((p, i) => { if(p.runs > 0) batHtml += `<div class="stat-item ${i===0?'rank-1':''}"><div class="stat-name">${p.name} <span class="stat-team">(${p.team})</span></div><div class="stat-val">${p.runs}</div></div>`; });
    document.getElementById('topScorersList').innerHTML = batHtml || "<div style='text-align:center; color:#888; font-size:0.8rem;'>No stats yet</div>";
    
    let bowlHtml = "";
    bowls.forEach((p, i) => { if(p.wickets > 0) bowlHtml += `<div class="stat-item ${i===0?'rank-1':''}"><div class="stat-name">${p.name} <span class="stat-team">(${p.team})</span></div><div class="stat-val">${p.wickets}</div></div>`; });
    document.getElementById('topBowlersList').innerHTML = bowlHtml || "<div style='text-align:center; color:#888; font-size:0.8rem;'>No stats yet</div>";
}

function playTournamentMatch() {
    localStorage.setItem('isTournamentMode', 'true'); localStorage.setItem('gameFormat', 'T20');
    if (tourDataIpl.stage === "LEAGUE") {
        let myMatch = tourDataIpl.schedule[tourDataIpl.currentRound].find(m => m.t1 === userTeam || m.t2 === userTeam);
        localStorage.setItem('oppTeam', (myMatch.t1 === userTeam) ? myMatch.t2 : myMatch.t1);
    } else if (tourDataIpl.stage === "SEMI") localStorage.setItem('oppTeam', tourDataIpl.semiOpponent);
    else if (tourDataIpl.stage === "FINAL") localStorage.setItem('oppTeam', tourDataIpl.finalOpponent);
    window.location.href = "tour_matchipl.html"; 
}

function processUserMatch(data) {
    if (tourDataIpl.stage === "LEAGUE") {
        let userObj = tourDataIpl.table.find(t => t.team === data.userTeamCode);
        let oppObj = tourDataIpl.table.find(t => t.team === data.oppTeamCode);

        userObj.p++; oppObj.p++;
        if (data.userWon) { 
            userObj.w++; userObj.pts += 2; oppObj.l++; 
            tourDataIpl.logs.push(`<b>${data.userTeamCode}</b> defeated ${data.oppTeamCode}`); 
        } else { 
            oppObj.w++; oppObj.pts += 2; userObj.l++; 
            tourDataIpl.logs.push(`<b>${data.oppTeamCode}</b> defeated ${data.userTeamCode}`); 
        }

        let inn2Overs = (Math.floor(data.finalBalls / 6) + ((data.finalBalls % 6) / 6));
        if (data.finalWickets >= 10) inn2Overs = 20.0; 
        let inn1Overs = 20.0;

        let userRuns, userOvers, aiRuns, aiOvers;
        if (data.isUserBattingFirst) {
            userRuns = data.target - 1; userOvers = inn1Overs;
            aiRuns = data.finalRuns; aiOvers = inn2Overs;
        } else {
            aiRuns = data.target - 1; aiOvers = inn1Overs;
            userRuns = data.finalRuns; userOvers = inn2Overs;
        }

        userObj.runsFor += userRuns; userObj.oversFor += userOvers;
        userObj.runsAgainst += aiRuns; userObj.oversAgainst += aiOvers;

        oppObj.runsFor += aiRuns; oppObj.oversFor += aiOvers;
        oppObj.runsAgainst += userRuns; oppObj.oversAgainst += userOvers;

        const addStat = (name, team, r, w) => {
            let cleanName = name.replace(" (C)", "");
            let p = tourDataIpl.playerStats.find(x => x.name === cleanName && x.team === team);
            if (p) { p.runs += r; p.wickets += w; }
        };

        let userBatArray = data.isUserBattingFirst ? data.batStats1 : data.batStats2;
        let aiBatArray = data.isUserBattingFirst ? data.batStats2 : data.batStats1;
        let userBowlArray = data.isUserBattingFirst ? data.bowlStats2 : data.bowlStats1;
        let aiBowlArray = data.isUserBattingFirst ? data.bowlStats1 : data.bowlStats2;

        userBatArray.forEach(p => addStat(p.name, data.userTeamCode, p.runs, 0));
        aiBatArray.forEach(p => addStat(p.name, data.oppTeamCode, p.runs, 0));
        userBowlArray.forEach(p => addStat(p.name, data.userTeamCode, 0, p.wickets));
        aiBowlArray.forEach(p => addStat(p.name, data.oppTeamCode, 0, p.wickets));

        tourDataIpl.schedule[tourDataIpl.currentRound].forEach(m => {
            if (m.t1 !== userTeam && m.t2 !== userTeam) simulateAIMatch(tourDataIpl.table, m);
        });

        tourDataIpl.currentRound++;

        if (tourDataIpl.currentRound === 14) {
            tourDataIpl.table.forEach(t => { t.nrr = calculateNRR(t); });
            tourDataIpl.table.sort((a, b) => { if(b.pts !== a.pts) return b.pts - a.pts; return b.nrr - a.nrr; });
            
            let top4 = tourDataIpl.table.slice(0, 4);
            let userRank = top4.findIndex(t => t.team === userTeam);

            if (userRank !== -1) {
                tourDataIpl.stage = "SEMI";
                if(userRank === 0) { tourDataIpl.semiOpponent = top4[3].team; tourDataIpl.otherSemi = {t1: top4[1].team, t2: top4[2].team}; }
                else if(userRank === 1) { tourDataIpl.semiOpponent = top4[2].team; tourDataIpl.otherSemi = {t1: top4[0].team, t2: top4[3].team}; }
                else if(userRank === 2) { tourDataIpl.semiOpponent = top4[1].team; tourDataIpl.otherSemi = {t1: top4[0].team, t2: top4[3].team}; }
                else if(userRank === 3) { tourDataIpl.semiOpponent = top4[0].team; tourDataIpl.otherSemi = {t1: top4[1].team, t2: top4[2].team}; }
                tourDataIpl.logs.push("🔥 QUALIFIED FOR PLAYOFFS! 🔥");
            } else { tourDataIpl.stage = "ELIMINATED"; }
        }
    } 
    else if (tourDataIpl.stage === "SEMI") {
        if(data.userWon) {
            tourDataIpl.logs.push(`<b>${userTeam}</b> won the Playoff!`);
            let otherWinner = (Math.random() > 0.5) ? tourDataIpl.otherSemi.t1 : tourDataIpl.otherSemi.t2;
            tourDataIpl.logs.push(`<b>${otherWinner}</b> won the other Playoff.`);
            tourDataIpl.stage = "FINAL";
            tourDataIpl.finalOpponent = otherWinner;
        } else { tourDataIpl.stage = "ELIMINATED"; }
    }
    else if (tourDataIpl.stage === "FINAL") { tourDataIpl.stage = data.userWon ? "WINNER" : "ELIMINATED"; }

    saveData(); renderDashboard();
}

function simulateAIMatch(tableArray, match) {
    if(!match) return;
    let t1Obj = tableArray.find(t => t.team === match.t1); let t2Obj = tableArray.find(t => t.team === match.t2);
    
    let t1Runs = Math.floor(Math.random() * 60) + 140; let t1Wickets = Math.floor(Math.random() * 7) + 3; let t1Overs = 20.0;
    let t2Won = Math.random() > 0.5; let t2Runs, t2Wickets, t2Overs;
    if (t2Won) { t2Runs = t1Runs + Math.floor(Math.random() * 4) + 1; t2Wickets = Math.floor(Math.random() * 6) + 2; t2Overs = 17 + Math.random() * 2.8; } 
    else { t2Runs = t1Runs - Math.floor(Math.random() * 30) - 5; t2Wickets = (Math.random() > 0.3) ? 10 : Math.floor(Math.random() * 3) + 7; t2Overs = 20.0; }

    t1Obj.p++; t2Obj.p++;
    if(t2Won) { t2Obj.w++; t2Obj.pts += 2; t1Obj.l++; tourDataIpl.logs.push(`<b>${match.t2}</b> defeated ${match.t1}`); } 
    else { t1Obj.w++; t1Obj.pts += 2; t2Obj.l++; tourDataIpl.logs.push(`<b>${match.t1}</b> defeated ${match.t2}`); }

    t1Obj.runsFor += t1Runs; t1Obj.oversFor += t1Overs; t1Obj.runsAgainst += t2Runs; t1Obj.oversAgainst += t2Overs;
    t2Obj.runsFor += t2Runs; t2Obj.oversFor += t2Overs; t2Obj.runsAgainst += t1Runs; t2Obj.oversAgainst += t1Overs;

    distributeStats(match.t1, t1Runs, t2Wickets); distributeStats(match.t2, t2Runs, t1Wickets);
}

// 🔥 REALISTIC STATS DISTRIBUTION ENGINE 🔥
function distributeStats(teamCode, totalRuns, totalWickets) {
    if(!teamsDB[teamCode]) return;
    let teamPlayers = tourDataIpl.playerStats.filter(p => p.team === teamCode);
    
    // Pick 3-4 Unique Batters to score the runs
    let numBatters = Math.floor(Math.random() * 2) + 3; 
    let batIndices = [];
    while(batIndices.length < numBatters) {
        let r = Math.floor(Math.random() * 6); // Mostly Top 6
        if(!batIndices.includes(r)) batIndices.push(r);
    }

    batIndices.forEach((idx, i) => {
        let p = teamPlayers[idx];
        if(p) {
            let runsForThisPlayer = 0;
            // First guy picked gets biggest chunk (25-45%), others get smaller pieces
            if (i === 0) runsForThisPlayer = Math.floor(totalRuns * (Math.random() * 0.20 + 0.25)); 
            else if (i === 1) runsForThisPlayer = Math.floor(totalRuns * (Math.random() * 0.15 + 0.15)); 
            else runsForThisPlayer = Math.floor(totalRuns * (Math.random() * 0.10 + 0.05)); 
            
            // Hard Cap: Ek player normally 110 se upar T20 me nahi jata
            if(runsForThisPlayer > 105) runsForThisPlayer = 105 - Math.floor(Math.random()*15); 
            p.runs += runsForThisPlayer;
        }
    });

    // Pick 3-4 Unique Bowlers to take wickets
    let numBowlers = Math.floor(Math.random() * 2) + 3; 
    let bowlIndices = [];
    while(bowlIndices.length < numBowlers) {
        let r = Math.floor(Math.random() * 6) + 6; // Bottom players (Bowlers/ARs)
        if(!bowlIndices.includes(r)) bowlIndices.push(r);
    }

    let remainingWickets = totalWickets;
    bowlIndices.forEach((idx, i) => {
        let p = teamPlayers[idx];
        if(p && remainingWickets > 0) {
            let w = 0;
            if (i === 0 && remainingWickets >= 2) w = Math.floor(Math.random() * 2) + 2; // Best bowler gets 2-3
            else w = Math.floor(Math.random() * 2) + 1; // Others get 1-2
            
            if(w > remainingWickets) w = remainingWickets;
            p.wickets += w;
            remainingWickets -= w;
        }
    });
}

function resetTournament() { localStorage.removeItem('tourDataIpl'); localStorage.removeItem('isTournamentMode'); window.location.reload(); }