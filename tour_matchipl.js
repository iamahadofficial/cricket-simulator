// --- DIFFICULTY SETTINGS ---
const DIFFICULTY = (localStorage.getItem('gameDifficulty') || 'NORMAL').toUpperCase();
const SETTING = { name: DIFFICULTY };

// --- IPL FRANCHISE DATA (UPDATED LATEST SQUADS) ---
const teamsDB = { 
    "CSK": [ {name:"Ruturaj Gaikwad",role:"BAT",bat:92,bowl:5}, {name:"Devon Conway",role:"WK",bat:89,bowl:5}, {name:"Rachin Ravindra",role:"AR",bat:88,bowl:65}, {name:"Shivam Dube",role:"AR",bat:90,bowl:40}, {name:"Ravindra Jadeja",role:"AR",bat:85,bowl:88}, {name:"MS Dhoni",role:"WK",bat:86,bowl:5}, {name:"Sam Curran",role:"AR",bat:84,bowl:85}, {name:"R Ashwin",role:"AR",bat:75,bowl:86}, {name:"Rahul Tripathi",role:"BAT",bat:84,bowl:5}, {name:"Khaleel Ahmed",role:"BOWL",bat:10,bowl:85}, {name:"Noor Ahmad",role:"BOWL",bat:15,bowl:87}, {name:"Matheesha Pathirana",role:"BOWL",bat:10,bowl:92}, {name:"Vijay Shankar",role:"AR",bat:78,bowl:60}, {name:"Mukesh Choudhary",role:"BOWL",bat:10,bowl:80}, {name:"Deepak Hooda",role:"AR",bat:80,bowl:50} ],
    "MI": [ {name:"Rohit Sharma",role:"BAT",bat:92,bowl:5}, {name:"Suryakumar Yadav",role:"BAT",bat:96,bowl:5}, {name:"Hardik Pandya",role:"AR",bat:88,bowl:82}, {name:"Tilak Varma",role:"BAT",bat:87,bowl:10}, {name:"Jasprit Bumrah",role:"BOWL",bat:15,bowl:98}, {name:"Trent Boult",role:"BOWL",bat:20,bowl:92}, {name:"Will Jacks",role:"AR",bat:86,bowl:65}, {name:"Mitchell Santner",role:"AR",bat:70,bowl:86}, {name:"Deepak Chahar",role:"BOWL",bat:40,bowl:85}, {name:"Ryan Rickelton",role:"WK",bat:82,bowl:5}, {name:"Robin Minz",role:"WK",bat:75,bowl:5}, {name:"Naman Dhir",role:"AR",bat:78,bowl:50}, {name:"Mujeeb Ur Rahman",role:"BOWL",bat:10,bowl:85}, {name:"Raj Angad Bawa",role:"AR",bat:70,bowl:70}, {name:"Lizaad Williams",role:"BOWL",bat:15,bowl:82} ],
    "RCB": [ {name:"Virat Kohli",role:"BAT",bat:95,bowl:5}, {name:"Rajat Patidar",role:"BAT",bat:87,bowl:5}, {name:"Phil Salt",role:"WK",bat:90,bowl:5}, {name:"Liam Livingstone",role:"AR",bat:86,bowl:65}, {name:"Jitesh Sharma",role:"WK",bat:85,bowl:5}, {name:"Tim David",role:"BAT",bat:86,bowl:5}, {name:"Krunal Pandya",role:"AR",bat:75,bowl:82}, {name:"Bhuvneshwar Kumar",role:"BOWL",bat:30,bowl:86}, {name:"Josh Hazlewood",role:"BOWL",bat:15,bowl:90}, {name:"Yash Dayal",role:"BOWL",bat:10,bowl:84}, {name:"Rasikh Dar",role:"BOWL",bat:15,bowl:80}, {name:"Suyash Sharma",role:"BOWL",bat:5,bowl:82}, {name:"Romario Shepherd",role:"AR",bat:75,bowl:75}, {name:"Nuwan Thushara",role:"BOWL",bat:10,bowl:84}, {name:"Devdutt Padikkal",role:"BAT",bat:82,bowl:5} ],
    "KKR": [ {name:"Sunil Narine",role:"AR",bat:85,bowl:92}, {name:"Andre Russell",role:"AR",bat:92,bowl:85}, {name:"Rinku Singh",role:"BAT",bat:90,bowl:5}, {name:"Venkatesh Iyer",role:"AR",bat:85,bowl:40}, {name:"Quinton de Kock",role:"WK",bat:88,bowl:5}, {name:"Rahmanullah Gurbaz",role:"WK",bat:86,bowl:5}, {name:"Angkrish Raghuvanshi",role:"BAT",bat:82,bowl:5}, {name:"Manish Pandey",role:"BAT",bat:80,bowl:5}, {name:"Rovman Powell",role:"BAT",bat:85,bowl:5}, {name:"Ramandeep Singh",role:"AR",bat:80,bowl:50}, {name:"Varun Chakaravarthy",role:"BOWL",bat:10,bowl:88}, {name:"Harshit Rana",role:"BOWL",bat:15,bowl:86}, {name:"Anrich Nortje",role:"BOWL",bat:10,bowl:89}, {name:"Spencer Johnson",role:"BOWL",bat:10,bowl:85}, {name:"Vaibhav Arora",role:"BOWL",bat:10,bowl:82} ],
    "SRH": [ {name:"Pat Cummins",role:"BOWL",bat:50,bowl:92}, {name:"Travis Head",role:"BAT",bat:94,bowl:10}, {name:"Abhishek Sharma",role:"AR",bat:92,bowl:40}, {name:"Heinrich Klaasen",role:"WK",bat:95,bowl:5}, {name:"Ishan Kishan",role:"WK",bat:88,bowl:5}, {name:"Nitish Reddy",role:"AR",bat:85,bowl:40}, {name:"Abhinav Manohar",role:"BAT",bat:82,bowl:5}, {name:"Mohammad Shami",role:"BOWL",bat:15,bowl:92}, {name:"Harshal Patel",role:"BOWL",bat:30,bowl:86}, {name:"Rahul Chahar",role:"BOWL",bat:20,bowl:82}, {name:"Adam Zampa",role:"BOWL",bat:10,bowl:90}, {name:"Jaydev Unadkat",role:"BOWL",bat:20,bowl:80}, {name:"Kamindu Mendis",role:"AR",bat:80,bowl:65}, {name:"Simarjeet Singh",role:"BOWL",bat:10,bowl:82}, {name:"Wiaan Mulder",role:"AR",bat:75,bowl:75} ],
    "RR": [ {name:"Sanju Samson",role:"WK",bat:90,bowl:5}, {name:"Yashasvi Jaiswal",role:"BAT",bat:92,bowl:10}, {name:"Riyan Parag",role:"BAT",bat:88,bowl:20}, {name:"Shimron Hetmyer",role:"BAT",bat:86,bowl:5}, {name:"Dhruv Jurel",role:"WK",bat:84,bowl:5}, {name:"Nitish Rana",role:"AR",bat:82,bowl:40}, {name:"Wanindu Hasaranga",role:"AR",bat:75,bowl:90}, {name:"Jofra Archer",role:"BOWL",bat:30,bowl:90}, {name:"Maheesh Theekshana",role:"BOWL",bat:15,bowl:88}, {name:"Sandeep Sharma",role:"BOWL",bat:15,bowl:86}, {name:"Akash Madhwal",role:"BOWL",bat:10,bowl:82}, {name:"Tushar Deshpande",role:"BOWL",bat:10,bowl:80}, {name:"Fazalhaq Farooqi",role:"BOWL",bat:10,bowl:85}, {name:"Kwena Maphaka",role:"BOWL",bat:10,bowl:82}, {name:"Kumar Karthikeya",role:"BOWL",bat:15,bowl:80} ],
    "DC": [ {name:"Axar Patel",role:"AR",bat:82,bowl:88}, {name:"KL Rahul",role:"WK",bat:90,bowl:5}, {name:"Jake Fraser-McGurk",role:"BAT",bat:92,bowl:5}, {name:"Faf du Plessis",role:"BAT",bat:88,bowl:5}, {name:"Tristan Stubbs",role:"WK",bat:88,bowl:10}, {name:"Abhishek Porel",role:"WK",bat:82,bowl:5}, {name:"Karun Nair",role:"BAT",bat:80,bowl:5}, {name:"Sameer Rizvi",role:"BAT",bat:80,bowl:5}, {name:"Ashutosh Sharma",role:"BAT",bat:84,bowl:5}, {name:"Mitchell Starc",role:"BOWL",bat:30,bowl:92}, {name:"Kuldeep Yadav",role:"BOWL",bat:20,bowl:90}, {name:"Mukesh Kumar",role:"BOWL",bat:10,bowl:84}, {name:"Mohit Sharma",role:"BOWL",bat:15,bowl:85}, {name:"T Natarajan",role:"BOWL",bat:10,bowl:86}, {name:"Dushmantha Chameera",role:"BOWL",bat:15,bowl:82} ],
    "PBKS": [ {name:"Shreyas Iyer",role:"BAT",bat:88,bowl:5}, {name:"Josh Inglis",role:"WK",bat:86,bowl:5}, {name:"Prabhsimran Singh",role:"WK",bat:84,bowl:5}, {name:"Glenn Maxwell",role:"AR",bat:90,bowl:75}, {name:"Marcus Stoinis",role:"AR",bat:85,bowl:75}, {name:"Shashank Singh",role:"BAT",bat:86,bowl:5}, {name:"Aaron Hardie",role:"AR",bat:80,bowl:75}, {name:"Marco Jansen",role:"AR",bat:60,bowl:85}, {name:"Yuzvendra Chahal",role:"BOWL",bat:10,bowl:90}, {name:"Arshdeep Singh",role:"BOWL",bat:15,bowl:88}, {name:"Lockie Ferguson",role:"BOWL",bat:10,bowl:86}, {name:"Harpreet Brar",role:"AR",bat:60,bowl:80}, {name:"Yash Thakur",role:"BOWL",bat:10,bowl:82}, {name:"Vijaykumar Vyshak",role:"BOWL",bat:15,bowl:80}, {name:"Azmatullah Omarzai",role:"AR",bat:78,bowl:80} ],
    "GT": [ {name:"Shubman Gill",role:"BAT",bat:92,bowl:5}, {name:"Jos Buttler",role:"WK",bat:92,bowl:5}, {name:"Sai Sudharsan",role:"BAT",bat:88,bowl:5}, {name:"Shahrukh Khan",role:"BAT",bat:84,bowl:10}, {name:"Washington Sundar",role:"AR",bat:75,bowl:82}, {name:"Rahul Tewatia",role:"AR",bat:82,bowl:50}, {name:"Rashid Khan",role:"AR",bat:65,bowl:95}, {name:"Kagiso Rabada",role:"BOWL",bat:20,bowl:92}, {name:"Mohammed Siraj",role:"BOWL",bat:15,bowl:88}, {name:"Prasidh Krishna",role:"BOWL",bat:10,bowl:85}, {name:"Gerald Coetzee",role:"BOWL",bat:30,bowl:86}, {name:"Mahipal Lomror",role:"AR",bat:75,bowl:50}, {name:"Sherfane Rutherford",role:"BAT",bat:85,bowl:5}, {name:"R Sai Kishore",role:"BOWL",bat:20,bowl:80}, {name:"Ishant Sharma",role:"BOWL",bat:15,bowl:82} ],
    "LSG": [ {name:"Rishabh Pant",role:"WK",bat:92,bowl:5}, {name:"Nicholas Pooran",role:"WK",bat:94,bowl:5}, {name:"David Miller",role:"BAT",bat:88,bowl:5}, {name:"Aiden Markram",role:"AR",bat:86,bowl:50}, {name:"Mitchell Marsh",role:"AR",bat:88,bowl:70}, {name:"Ayush Badoni",role:"BAT",bat:82,bowl:20}, {name:"Abdul Samad",role:"BAT",bat:80,bowl:10}, {name:"Shahbaz Ahmed",role:"AR",bat:75,bowl:75}, {name:"Ravi Bishnoi",role:"BOWL",bat:15,bowl:88}, {name:"Mayank Yadav",role:"BOWL",bat:10,bowl:86}, {name:"Mohsin Khan",role:"BOWL",bat:10,bowl:85}, {name:"Avesh Khan",role:"BOWL",bat:10,bowl:84}, {name:"Akash Deep",role:"BOWL",bat:15,bowl:82}, {name:"Shamar Joseph",role:"BOWL",bat:15,bowl:84}, {name:"M Siddharth",role:"BOWL",bat:10,bowl:80} ]
};
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx; let noiseBuffer = null;

function enterGame() { 
    audioCtx = new AudioContext(); document.getElementById('screen-splash').style.opacity = '0'; 
    setTimeout(() => { 
        document.getElementById('screen-splash').classList.add('hidden'); 
        userTeamCode = localStorage.getItem('userTeam') || "MI";
        oppTeamCode = localStorage.getItem('oppTeam') || "CSK";
        document.getElementById('screen-squad').classList.remove('hidden'); renderSquad(); 
    }, 500); 
}

function createNoiseBuffer() { if(!audioCtx || noiseBuffer) return; const bufferSize = audioCtx.sampleRate * 2; const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate); const data = buffer.getChannelData(0); for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1; noiseBuffer = buffer; }
function playTone(freq, type, duration, vol=0.1) { if(!audioCtx) return; if(audioCtx.state === 'suspended') audioCtx.resume(); const osc = audioCtx.createOscillator(); const gain = audioCtx.createGain(); osc.type = type; osc.frequency.setValueAtTime(freq, audioCtx.currentTime); gain.gain.setValueAtTime(vol, audioCtx.currentTime); gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration); osc.connect(gain); gain.connect(audioCtx.destination); osc.start(); osc.stop(audioCtx.currentTime + duration); }
function playCrowdRoar() { if(!audioCtx) return; if(audioCtx.state === 'suspended') audioCtx.resume(); createNoiseBuffer(); const noise = audioCtx.createBufferSource(); noise.buffer = noiseBuffer; const gain = audioCtx.createGain(); const filter = audioCtx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 600; noise.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination); gain.gain.setValueAtTime(0, audioCtx.currentTime); gain.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 0.1); gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.5); noise.start(); }
function playSound(type) { if(!audioCtx) return; if(type === 'hit') playTone(200, 'square', 0.1, 0.1); else if(type === 'coin') playTone(1200, 'sine', 0.5, 0.1); else if(type === 'wicket') { playTone(100, 'sawtooth', 0.4, 0.2); playCrowdRoar(); if(navigator.vibrate) navigator.vibrate(300); } else if(type === 'cheer') { playCrowdRoar(); } }
function speakCommentary(text) { if ('speechSynthesis' in window) { window.speechSynthesis.cancel(); const utterance = new SpeechSynthesisUtterance(text); utterance.rate = 1.1; window.speechSynthesis.speak(utterance); } }

// --- STATE VARIABLES ---
let maxBalls = 120; 
let userTeamCode="", oppTeamCode="", selectedIndices=[], captainIndex=null, currentInnings=1, isUserBatting=true, runs=0, wickets=0, ballsBowled=0, target=null, striker=1, nextBatIndex=2, fieldingTeamRoster=[], currentBowlerIndex=-1, previousBowlerIndex=-1;
let p1={index:0,name:"",runs:0,balls:0,skill:50}, p2={index:1,name:"",runs:0,balls:0,skill:50};
let currentBattingLineup=[], batStats1=[], bowlStats1=[], batStats2=[], bowlStats2=[], inn1Score="", inn2Score="", partnershipRuns=0, partnershipBalls=0, thisOverData=[], extras=0, isFreeHit=false;
let globalUserWon = false; 

function renderSquad() { 
    const grid = document.getElementById('roster'); grid.innerHTML = ""; const squad = teamsDB[userTeamCode]; 
    squad.forEach((player, index) => { 
        let isSelected = selectedIndices.includes(index); let isCaptain = captainIndex === index;
        let badgeClass = ""; if(player.role === "BAT") badgeClass = "role-bat"; else if(player.role === "WK") badgeClass = "role-wk"; else if(player.role === "AR") badgeClass = "role-ar"; else badgeClass = "role-bowl"; 
        const div = document.createElement('div'); div.className = `player-row ${isSelected ? 'selected' : ''}`;
        div.innerHTML = `<div class="player-info-grp"><span class="role-badge ${badgeClass}">${player.role}</span><span class="player-name">${player.name} ${isCaptain ? '<span style="color:#ffd700;">(C)</span>' : ''}</span><span class="rating-val">${player.bat}/${player.bowl}</span></div><div class="player-actions"><button class="btn-cap ${isCaptain ? 'is-captain' : ''}" onclick="toggleCaptain(${index})">C</button><button class="btn-select" onclick="togglePlayer(${index})">${isSelected ? '✓' : '+'}</button></div>`; 
        grid.appendChild(div); 
    }); 
}
function togglePlayer(index) { if(selectedIndices.includes(index)) { selectedIndices = selectedIndices.filter(i => i !== index); if(captainIndex === index) captainIndex = null; } else { if(selectedIndices.length < 11) { selectedIndices.push(index); } else { alert("Maximum 11 players can be selected!"); } } validateTeam(); renderSquad(); }
function toggleCaptain(index) { if (!selectedIndices.includes(index)) return; if (captainIndex === index) captainIndex = null; else captainIndex = index; validateTeam(); renderSquad(); }
function validateTeam() { 
    let wkCount = 0; let bowlOptions = 0; const squad = teamsDB[userTeamCode]; 
    selectedIndices.forEach(idx => { let role = squad[idx].role; if(role === "WK") wkCount++; if(role === "BOWL" || role === "AR") bowlOptions++; }); 
    const btn = document.getElementById('lockTeamBtn'); const status = document.getElementById('selectionStatus'); 
    let is11 = selectedIndices.length === 11; let hasWk = wkCount >= 1; let hasBowlers = bowlOptions >= 5; let hasCap = captainIndex !== null;
    if(is11 && hasWk && hasBowlers && hasCap) { btn.innerText = "LOCK TEAM & TOSS ➡️"; btn.style.background = "#238636"; btn.style.color = "white"; btn.style.cursor = "pointer"; btn.disabled = false; status.innerText = "TEAM BALANCED! READY TO DOMINATE."; status.style.color = "#2ecc71"; } 
    else { btn.innerText = "TEAM INCOMPLETE"; btn.style.background = "#21262d"; btn.style.color = "#8b949e"; btn.disabled = true; let missing = []; if (!is11) missing.push(`Pick ${11 - selectedIndices.length} more`); if (!hasWk) missing.push("Need 1 WK"); if (!hasBowlers) missing.push(`Need ${5 - bowlOptions} more Bowlers`); if (!hasCap && is11) missing.push("Select a Captain (C)"); status.innerText = "REQUIREMENTS: " + missing.join(" | "); status.style.color = "#ff7b72"; } 
}
function lockTeam() { if(captainIndex !== null) { teamsDB[userTeamCode][captainIndex].name += " (C)"; } document.getElementById('screen-squad').classList.add('hidden'); document.getElementById('screen-toss').classList.remove('hidden'); document.getElementById('tossMyTeam').innerText = userTeamCode; document.getElementById('tossOppTeam').innerText = oppTeamCode; }
function startToss(userChoice) { document.getElementById('tossBtnGroup').classList.add('hidden'); document.getElementById('tossStatus').innerText="SPINNING..."; playSound('coin'); const coin=document.getElementById('coin'); const isHeads=Math.random()<0.5; const winningSide=isHeads?"Heads":"Tails"; const angle=(5*360)+(isHeads?0:180); coin.style.transform=`rotateX(${angle}deg)`; setTimeout(()=>{ if(userChoice===winningSide) { document.getElementById('tossStatus').innerHTML=`<span style="color:#f1c40f">${winningSide}!</span> YOU WON!`; document.getElementById('decisionBtnGroup').classList.remove('hidden'); } else { document.getElementById('tossStatus').innerHTML=`<span style="color:#bdc3c7">${winningSide}!</span> ${oppTeamCode} WON!`; setTimeout(()=>{ const aiChoice=Math.random()<0.5?"Batting":"Bowling"; document.getElementById('tossStatus').innerHTML+=`<br>THEY CHOSE TO <b>${aiChoice.toUpperCase()}</b>`; isUserBatting=(aiChoice!=="Batting"); document.getElementById('startMatchBtn').classList.remove('hidden'); },1500); } },3000); }
function userDecision(choice) { document.getElementById('decisionBtnGroup').classList.add('hidden'); document.getElementById('tossStatus').innerHTML=`YOU CHOSE <b>${choice.toUpperCase()}</b>`; isUserBatting=(choice==="Batting"); document.getElementById('startMatchBtn').classList.remove('hidden'); }
function switchToMatch() { document.getElementById('screen-toss').classList.add('hidden'); document.getElementById('screen-match').classList.remove('hidden'); setupInnings(); }

function initStats(battingTeam) { currentBattingLineup=battingTeam.map(p=>({name:p.name,runs:0,balls:0,fours:0,sixes:0,out:false,dismissalInfo:"not out",active:false})); partnershipRuns=0; partnershipBalls=0; extras=0; isFreeHit=false; }
function saveStats() { let batData=JSON.parse(JSON.stringify(currentBattingLineup)); let bowlData=JSON.parse(JSON.stringify(fieldingTeamRoster)); let currentBatTeam=(currentInnings===1)?(isUserBatting?userTeamCode:oppTeamCode):(isUserBatting?oppTeamCode:userTeamCode); let scoreStr=`${currentBatTeam}: ${runs}-${wickets} (${Math.floor(ballsBowled/6)}.${ballsBowled%6})`; if(currentInnings===1) { batStats1=batData; bowlStats1=bowlData; inn1Score=scoreStr; } else { batStats2=batData; bowlStats2=bowlData; inn2Score=scoreStr; } }

function setupInnings() { 
    document.getElementById('matchTitle').innerText=`${userTeamCode} vs ${oppTeamCode} (${SETTING.name})`; 
    runs=0; wickets=0; ballsBowled=0; striker=1; nextBatIndex=2; previousBowlerIndex=-1; currentBowlerIndex=-1; thisOverData=[]; extras=0; isFreeHit=false; 
    renderOverBoard();
    
    let userBattingNow = (currentInnings === 1) ? isUserBatting : !isUserBatting;
    
    let myFullSquad = teamsDB[userTeamCode]; 
    let myPlaying11 = selectedIndices.map(i => myFullSquad[i]);
    
    let oppFullSquad = teamsDB[oppTeamCode]; 
    let oppPlaying11 = oppFullSquad.slice(0, 11);
    
    // Sort AI lineup by Batting Skill so proper batters come first!
    let oppBatting11 = [...oppPlaying11].sort((a, b) => b.bat - a.bat);
    
    let battingTeam = userBattingNow ? myPlaying11 : oppBatting11; 
    let bowlingTeam = userBattingNow ? oppPlaying11 : myPlaying11;
    
    initStats(battingTeam);
    
    if(userBattingNow) { 
        p1 = {index:0, name:battingTeam[0].name, runs:0, balls:0, skill:battingTeam[0].bat}; 
        p2 = {index:1, name:battingTeam[1].name, runs:0, balls:0, skill:battingTeam[1].bat}; 
        fieldingTeamRoster = bowlingTeam.map(p => ({name:p.name, role:p.role, runsGiven:0, wickets:0, ballsBowled:0, oversBowled:0, skill:p.bowl})); 
        aiPickBowler(true); 
        document.getElementById('batControls').classList.remove('hidden'); 
        document.getElementById('bowlControls').classList.add('hidden'); 
        addCommentary(`Innings ${currentInnings}: You are Batting.`); 
    } else { 
        p1 = {index:0, name:battingTeam[0].name, runs:0, balls:0, skill:battingTeam[0].bat}; 
        p2 = {index:1, name:battingTeam[1].name, runs:0, balls:0, skill:battingTeam[1].bat}; 
        fieldingTeamRoster = bowlingTeam.map(p => ({name:p.name, role:p.role, runsGiven:0, wickets:0, ballsBowled:0, oversBowled:0, skill:p.bowl})); 
        openBowlerSelection(); 
        return; 
    }
    currentBattingLineup[0].active=true; 
    currentBattingLineup[1].active=true; 
    updateUI();
}
function openBowlerSelection() { document.getElementById('screen-match').classList.add('hidden'); document.getElementById('screen-bowler-select').classList.remove('hidden'); const list=document.getElementById('bowlerListContainer'); list.innerHTML=""; fieldingTeamRoster.forEach((player,index)=>{ let isBowlerOrAR=(player.role==="BOWL"||player.role==="AR"); if(isBowlerOrAR) { const div=document.createElement('div'); div.className="bowler-option"; let isMaxed=player.oversBowled>=4; let isConsecutive=(index===currentBowlerIndex); let disabled=isMaxed||isConsecutive; let btnText=isMaxed?"DONE":(isConsecutive?"REST":"SELECT"); div.innerHTML=`<div><div style="font-weight:bold; color:#f0f6fc;">${player.name}</div><div class="bowler-stats">Rating: ${player.skill} | ${player.wickets}-${player.runsGiven}</div></div><button style="padding:8px 15px; border-radius:6px; border:none; background:${disabled?'#30363d':'#238636'}; color:${disabled?'#8b949e':'white'}; cursor:${disabled?'not-allowed':'pointer'};" ${disabled?'disabled':''} onclick="confirmBowler(${index})">${btnText}</button>`; list.appendChild(div); } }); }
function confirmBowler(index) { previousBowlerIndex=currentBowlerIndex; currentBowlerIndex=index; document.getElementById('screen-bowler-select').classList.add('hidden'); document.getElementById('screen-match').classList.remove('hidden'); let userBattingNow=(currentInnings===1)?isUserBatting:!isUserBatting; if(!userBattingNow) { document.getElementById('bowlControls').classList.remove('hidden'); document.getElementById('batControls').classList.add('hidden'); addCommentary(`${fieldingTeamRoster[index].name} to bowl.`); } updateUI(); }
function aiPickBowler(isFirstOver=false) { let validBowlers=[]; fieldingTeamRoster.forEach((p,i)=>{ if((p.role==="BOWL"||p.role==="AR") && i!==currentBowlerIndex && p.oversBowled<4) validBowlers.push(i); }); if(validBowlers.length>0) { validBowlers.sort((a,b)=>fieldingTeamRoster[b].skill-fieldingTeamRoster[a].skill); let pick=validBowlers[0]; previousBowlerIndex=currentBowlerIndex; currentBowlerIndex=pick; addCommentary(`${fieldingTeamRoster[pick].name} to bowl.`); } }
function handleOverEnd() { let userBattingNow=(currentInnings===1)?isUserBatting:!isUserBatting; if(wickets>=10||ballsBowled>=maxBalls) return; if(userBattingNow) aiPickBowler(); else openBowlerSelection(); }

function renderOverBoard() {
    const board = document.getElementById('overBoard'); board.innerHTML = "";
    for(let i=0; i<6; i++) {
        const slot = document.createElement('div'); slot.className = "ball-slot";
        if (thisOverData[i]) {
            const val = thisOverData[i]; slot.classList.add('active');
            if (val === "W") { slot.innerHTML = "W"; slot.classList.add('res-out'); }
            else if (val === "0") { slot.innerHTML = "●"; slot.classList.add('res-dot'); }
            else if (val === "4") { slot.innerHTML = "4"; slot.classList.add('res-four'); }
            else if (val === "6") { slot.innerHTML = "6"; slot.classList.add('res-six'); }
            else if (val === "WD") { slot.innerHTML = "wd"; slot.style.background="#f1c40f"; }
            else if (val === "NB") { slot.innerHTML = "nb"; slot.style.background="#e67e22"; }
            else { slot.innerHTML = val; slot.classList.add('res-run'); }
        } else { slot.classList.add('empty'); }
        board.appendChild(slot);
    }
}

function playBall(intent) {
    if (ballsBowled > 0 && ballsBowled % 6 === 0) { thisOverData = []; }
    let extraRnd = Math.random();
    if (extraRnd < 0.03) {
        if (extraRnd < 0.02) { runs++; extras++; let b = fieldingTeamRoster[currentBowlerIndex]; b.runsGiven++; thisOverData.push("WD"); addCommentary("Wide Ball! Extra run."); updateUI(); renderOverBoard(); return; } 
        else { runs++; extras++; let b = fieldingTeamRoster[currentBowlerIndex]; b.runsGiven++; isFreeHit = true; thisOverData.push("NB"); addCommentary("No Ball! Free Hit coming up! 🚨"); updateUI(); renderOverBoard(); return; }
    }

    let outcome = getOutcome(intent); let runsScored = outcome.runs; let isWicket = outcome.wicket;
    
    if (isFreeHit) { if (isWicket) { isWicket = false; addCommentary("Saved by Free Hit!"); } isFreeHit = false; }
    let isLegBye = false; if (!isWicket && runsScored > 0 && runsScored < 4 && Math.random() < 0.05) { isLegBye = true; extras += runsScored; }

    ballsBowled++; runs += runsScored;
    let b = fieldingTeamRoster[currentBowlerIndex]; b.ballsBowled++; b.runsGiven += runsScored; if(isWicket) b.wickets++;
    
    let outcomeStr = isWicket ? "W" : (runsScored === 0 ? "0" : runsScored.toString());
    thisOverData.push(outcomeStr); renderOverBoard();

    let activeIdx = (striker === 1) ? p1.index : p2.index; let batterStat = currentBattingLineup[activeIdx];
    
    if (!isLegBye) { batterStat.runs += runsScored; batterStat.balls++; if(runsScored === 4) batterStat.fours++; if(runsScored === 6) batterStat.sixes++; } 
    else { batterStat.balls++; addCommentary(runsScored + " Leg Byes."); }
    if(!isWicket && !isLegBye) { partnershipRuns += runsScored; partnershipBalls++; }

    const stumpsVisual = document.getElementById('stumpsVisual'); const boundaryPopup = document.getElementById('boundaryPopup');
    stumpsVisual.classList.remove('stumps-hit', 'four-hit', 'six-hit'); boundaryPopup.className = "boundary-popup";

    if (isWicket) {
        wickets++; let outName = striker === 1 ? p1.name : p2.name; addCommentary(`Wicket! ${outName} is out!`);
        playSound('wicket'); stumpsVisual.classList.add('stumps-hit'); batterStat.out = true; partnershipRuns = 0; partnershipBalls = 0;
        let bowlerName = fieldingTeamRoster[currentBowlerIndex].name;
        let fielderIndices = fieldingTeamRoster.map((_, idx) => idx).filter(idx => idx !== currentBowlerIndex);
        let randomFielderIdx = fielderIndices[Math.floor(Math.random() * fielderIndices.length)];
        let fielderName = fieldingTeamRoster[randomFielderIdx].name;
        let wicketTypeRn = Math.random(); let dismissalTxt = "";
        if(wicketTypeRn < 0.3) { dismissalTxt = `b ${bowlerName}`; } else if (wicketTypeRn < 0.8) { dismissalTxt = `c ${fielderName} b ${bowlerName}`; } else { dismissalTxt = `lbw b ${bowlerName}`; } 
        batterStat.dismissalInfo = dismissalTxt;

        let userBattingNow = (currentInnings === 1) ? isUserBatting : !isUserBatting;
        let rosterSource = userBattingNow ? selectedIndices.map(i => teamsDB[userTeamCode][i]) : teamsDB[oppTeamCode].slice(0, 11);
        let newBatName = "All Out"; let newBatSkill = 0; let newIndex = -1;
        if (nextBatIndex < 11) { newBatName = rosterSource[nextBatIndex].name; newBatSkill = rosterSource[nextBatIndex].bat; newIndex = nextBatIndex; currentBattingLineup[newIndex].active = true; nextBatIndex++; } 
        if(striker === 1) { p1 = { index: newIndex, name: newBatName, runs: 0, balls: 0, skill: newBatSkill }; } else { p2 = { index: newIndex, name: newBatName, runs: 0, balls: 0, skill: newBatSkill }; }
    } else {
        if(!isWicket && !isLegBye) {
            if(runsScored > 0) playSound('hit');
            if (runsScored === 4) { addCommentary("Four Runs!"); playSound('cheer'); boundaryPopup.innerText = "4"; boundaryPopup.classList.add('pop-active', 'text-4'); stumpsVisual.classList.add('four-hit'); }
            else if (runsScored === 6) { addCommentary("Six Runs!"); playSound('cheer'); boundaryPopup.innerText = "6"; boundaryPopup.classList.add('pop-active', 'text-6'); stumpsVisual.classList.add('six-hit'); }
            else if (runsScored > 0) addCommentary(`${runsScored} runs.`); else addCommentary("Dot ball.");
        }
    }
    
    setTimeout(() => { boundaryPopup.classList.remove('pop-active'); stumpsVisual.classList.remove('stumps-hit', 'four-hit', 'six-hit'); }, 1500);
    checkGameStatus(); 
    let changeStrike = (runsScored % 2 !== 0); 
    if (ballsBowled % 6 === 0 && ballsBowled < maxBalls && wickets < 10) { addCommentary("Over Finished."); fieldingTeamRoster[currentBowlerIndex].oversBowled++; changeStrike = !changeStrike; if(currentInnings === 1 || (currentInnings === 2 && runs < target)) { handleOverEnd(); } }
    if(changeStrike && !isWicket) { let temp = striker; striker = (striker === 1) ? 2 : 1; }
    updateUI();
}

function getOutcome(intent) {
    let runsScored = 0; let wicket = false; let rnd = Math.random(); 
    let userBattingNow = (currentInnings === 1) ? isUserBatting : !isUserBatting;
    let diffMode = localStorage.getItem('gameDifficulty') || 'NORMAL'; 
    diffMode = diffMode.toUpperCase();

    if (!userBattingNow && currentInnings === 2 && target) {
        let runsNeeded = target - runs; let ballsLeft = maxBalls - ballsBowled;
        if (runsNeeded <= 35 && ballsLeft > 0) { 
            // SMART CHOKE: Instead of giving free wickets, we force Dot Balls & Singles under pressure
            rnd = Math.max(0.15, rnd * 0.6); 
        } 
        else if (runsNeeded > ballsLeft * 1.5 && ballsLeft < 40) { 
            rnd = rnd + 0.3; if(rnd > 0.99) rnd = 0.99; 
        }
    }

    if (userBattingNow) { 
        // Wicket chances heavily reduced for user
        if (diffMode === 'EASY') { 
            if (intent === 'defend') { if (rnd < 0.01) wicket = true; else if (rnd < 0.30) runsScored = 0; else if (rnd < 0.80) runsScored = 1; else runsScored = 2; } 
            else if (intent === 'rotate') { if (rnd < 0.02) wicket = true; else if (rnd < 0.15) runsScored = 0; else if (rnd < 0.70) runsScored = 1; else if (rnd < 0.95) runsScored = 2; else runsScored = 4; } 
            else { if (rnd < 0.04) wicket = true; else if (rnd < 0.25) runsScored = 0; else if (rnd < 0.50) runsScored = 1; else if (rnd < 0.70) runsScored = 2; else if (rnd < 0.90) runsScored = 4; else runsScored = 6; } 
        } 
        else if (diffMode === 'NORMAL') { 
            if (intent === 'defend') { if (rnd < 0.02) wicket = true; else if (rnd < 0.40) runsScored = 0; else runsScored = 1; } 
            else if (intent === 'rotate') { if (rnd < 0.03) wicket = true; else if (rnd < 0.20) runsScored = 0; else if (rnd < 0.75) runsScored = 1; else runsScored = 2; } 
            else { if (rnd < 0.06) wicket = true; else if (rnd < 0.30) runsScored = 0; else if (rnd < 0.55) runsScored = 1; else if (rnd < 0.75) runsScored = 2; else if (rnd < 0.92) runsScored = 4; else runsScored = 6; } 
        } 
        else { 
            if (intent === 'defend') { if (rnd < 0.03) wicket = true; else if (rnd < 0.45) runsScored = 0; else runsScored = 1; } 
            else if (intent === 'rotate') { if (rnd < 0.05) wicket = true; else if (rnd < 0.25) runsScored = 0; else if (rnd < 0.80) runsScored = 1; else runsScored = 2; } 
            else { if (rnd < 0.08) wicket = true; else if (rnd < 0.35) runsScored = 0; else if (rnd < 0.65) runsScored = 1; else if (rnd < 0.85) runsScored = 2; else if (rnd < 0.95) runsScored = 4; else runsScored = 6; } 
        }
    } else { 
        // Wicket chances heavily reduced for AI
        if (diffMode === 'EASY') { 
            if (intent === 'bowl_safe') { if (rnd < 0.04) wicket = true; else if (rnd < 0.45) runsScored = 0; else if (rnd < 0.85) runsScored = 1; else runsScored = 4; } 
            else if (intent === 'bowl_normal') { if (rnd < 0.06) wicket = true; else if (rnd < 0.35) runsScored = 0; else if (rnd < 0.80) runsScored = 1; else runsScored = 4; } 
            else { if (rnd < 0.08) wicket = true; else if (rnd < 0.30) runsScored = 0; else if (rnd < 0.60) runsScored = 1; else if (rnd < 0.85) runsScored = 4; else runsScored = 6; } 
        } 
        else if (diffMode === 'NORMAL') { 
            if (intent === 'bowl_safe') { if (rnd < 0.02) wicket = true; else if (rnd < 0.35) runsScored = 0; else if (rnd < 0.80) runsScored = 1; else runsScored = 4; } 
            else if (intent === 'bowl_normal') { if (rnd < 0.04) wicket = true; else if (rnd < 0.25) runsScored = 0; else if (rnd < 0.65) runsScored = 1; else if (rnd < 0.80) runsScored = 2; else if (rnd < 0.92) runsScored = 4; else runsScored = 6; } 
            else { if (rnd < 0.06) wicket = true; else if (rnd < 0.20) runsScored = 0; else if (rnd < 0.50) runsScored = 1; else if (rnd < 0.80) runsScored = 4; else runsScored = 6; } 
        } 
        else { 
            if (intent === 'bowl_safe') { if (rnd < 0.01) wicket = true; else if (rnd < 0.25) runsScored = 0; else if (rnd < 0.75) runsScored = 1; else runsScored = 4; } 
            else if (intent === 'bowl_normal') { if (rnd < 0.02) wicket = true; else if (rnd < 0.15) runsScored = 0; else if (rnd < 0.55) runsScored = 1; else if (rnd < 0.85) runsScored = 4; else runsScored = 6; } 
            else { if (rnd < 0.04) wicket = true; else if (rnd < 0.10) runsScored = 0; else if (rnd < 0.40) runsScored = 1; else if (rnd < 0.70) runsScored = 4; else runsScored = 6; } 
        } 
    }
    return { runs: runsScored, wicket: wicket };
}
function checkGameStatus() {
    if (currentInnings === 1) { 
        if (wickets >= 10 || ballsBowled >= maxBalls) { 
            saveStats(); target = runs + 1; addCommentary(`Innings Break. Target ${target}.`); 
            document.getElementById('batControls').classList.add('hidden'); document.getElementById('bowlControls').classList.add('hidden'); document.getElementById('nextBtnArea').classList.remove('hidden'); 
        } 
    } else {
        let gameOver = false; let userWon = false; let resultText = "";
        let userBattingNow = (currentInnings === 1) ? isUserBatting : !isUserBatting;
        if (runs >= target) { gameOver = true; if (userBattingNow) { userWon = true; resultText = `${userTeamCode} Won by ${10 - wickets} wickets`; } else { userWon = false; resultText = `${oppTeamCode} Won by ${10 - wickets} wickets`; } } 
        else if (wickets >= 10 || ballsBowled >= maxBalls) { gameOver = true; if (userBattingNow) { userWon = false; resultText = `${oppTeamCode} Won by ${target - runs - 1} runs`; } else { userWon = true; resultText = `${userTeamCode} Won by ${target - runs - 1} runs`; } }
        if (gameOver) { 
            saveStats(); globalUserWon = userWon; 
            document.getElementById('screen-match').classList.add('hidden'); document.getElementById('screen-result').classList.remove('hidden'); 
            const emoji = document.getElementById('resEmoji'); const title = document.getElementById('resTitle'); const msg = document.getElementById('resMsg'); const card = document.getElementById('resCard'); 
            if(userWon) { emoji.innerText = "🏆"; title.innerText = "VICTORY"; msg.innerText = resultText; card.className = "result-card win-theme"; playSound('cheer'); } 
            else { emoji.innerText = "💔"; title.innerText = "DEFEAT"; msg.innerText = resultText; card.className = "result-card lose-theme"; } 
        }
    }
}

// 🔥 NEW FAIL-PROOF EXPORT TO DASHBOARD 🔥
function returnToTournament() {
    let matchStats = {
        userWon: globalUserWon,
        isUserBattingFirst: isUserBatting,
        target: target,
        finalRuns: runs,
        finalWickets: wickets,
        finalBalls: ballsBowled,
        batStats1: batStats1,
        batStats2: batStats2,
        bowlStats1: bowlStats1,
        bowlStats2: bowlStats2,
        userTeamCode: userTeamCode,
        oppTeamCode: oppTeamCode
    };
    
    // We send everything clearly to the dashboard to process.
    localStorage.setItem('lastMatchDataIpl', JSON.stringify(matchStats));
    window.location.href = 'tournamentipl.html';
}

function nextPhase() { currentInnings = 2; document.getElementById('nextBtnArea').classList.add('hidden'); setupInnings(); }

function updateUI() {
    let overs = Math.floor(ballsBowled / 6); let balls = ballsBowled % 6; document.getElementById('scoreDisplay').innerText = `${runs} - ${wickets}`; document.getElementById('oversDisplay').innerText = `(${overs}.${balls})`;
    if(currentBowlerIndex !== -1) { let b = fieldingTeamRoster[currentBowlerIndex]; let bOvers = Math.floor(b.ballsBowled / 6); let bBalls = b.ballsBowled % 6; document.getElementById('bowlerName').innerText = b.name; document.getElementById('bowlerStats').innerText = `${b.wickets}-${b.runsGiven} (${bOvers}.${bBalls})`; }
    document.getElementById('p1Name').innerText = p1.name; document.getElementById('p2Name').innerText = p2.name; document.getElementById('ind-p1').classList.add('hidden'); document.getElementById('ind-p2').classList.add('hidden'); if(striker === 1) document.getElementById('ind-p1').classList.remove('hidden'); else document.getElementById('ind-p2').classList.remove('hidden'); 
    if(p1.index !== -1 && currentBattingLineup[p1.index]) { p1.runs = currentBattingLineup[p1.index].runs; p1.balls = currentBattingLineup[p1.index].balls; }
    if(p2.index !== -1 && currentBattingLineup[p2.index]) { p2.runs = currentBattingLineup[p2.index].runs; p2.balls = currentBattingLineup[p2.index].balls; }
    document.getElementById('score1').innerText = `${p1.runs}(${p1.balls})`; document.getElementById('score2').innerText = `${p2.runs}(${p2.balls})`; 
    let crr = (ballsBowled > 0) ? (runs / (ballsBowled/6)).toFixed(2) : "0.00"; document.getElementById('crrVal').innerText = crr;
    if(currentInnings === 2) { let runsNeed = target - runs; if(runsNeed < 0) runsNeed = 0; let ballsLeft = maxBalls - ballsBowled; let rrr = (ballsLeft > 0) ? (runsNeed / (ballsLeft/6)).toFixed(2) : "0.00"; document.getElementById('rrrSpan').classList.remove('hidden'); document.getElementById('rrrVal').innerText = rrr; document.getElementById('targetText').innerText = `Need ${runsNeed} runs off ${ballsLeft} balls`; } else { document.getElementById('targetText').innerText = "IPL T20 - 1st Innings"; document.getElementById('rrrSpan').classList.add('hidden'); }
}

function addCommentary(text, className = "") { const box = document.getElementById('commBox'); const newLine = document.createElement('div'); newLine.className = "comm-line " + className; newLine.innerHTML = text; box.prepend(newLine); speakCommentary(text); }
function viewScorecard() { document.getElementById('screen-scorecard-view').classList.remove('hidden'); renderScorecardTab(currentInnings); }
function closeScorecard() { document.getElementById('screen-scorecard-view').classList.add('hidden'); }
function switchTab(n) { document.getElementById('tab1').classList.remove('active'); document.getElementById('tab2').classList.remove('active'); document.getElementById(`tab${n}`).classList.add('active'); renderScorecardTab(n); }

function renderScorecardTab(inn) { const content = document.getElementById('sc-content-1'); let bData = [], oData = [], scoreTxt = ""; let isLive = (inn === currentInnings); let teamNameHeader = "";
    if(inn === 1) { if(currentInnings === 1) { bData = currentBattingLineup; oData = fieldingTeamRoster; scoreTxt = `${runs}-${wickets} (Live)`; teamNameHeader = isUserBatting ? userTeamCode : oppTeamCode; } else { bData = batStats1; oData = bowlStats1; scoreTxt = inn1Score; teamNameHeader = isUserBatting ? userTeamCode : oppTeamCode; } } 
    else { if(currentInnings === 2) { bData = currentBattingLineup; oData = fieldingTeamRoster; scoreTxt = `${runs}-${wickets} (Live)`; teamNameHeader = isUserBatting ? oppTeamCode : userTeamCode; } else { bData = batStats2; oData = bowlStats2; scoreTxt = inn2Score; teamNameHeader = isUserBatting ? oppTeamCode : userTeamCode; } }
    if(!bData || bData.length === 0) { content.innerHTML = "<p style='text-align:center;color:#aaa;margin-top:50px;'>Innings not yet started</p>"; return; }
    let html = ``; if(isLive && wickets < 10) { html += `<div class="partnership-box">Current Partnership: ${partnershipRuns} runs (${partnershipBalls} balls)</div>`; } html += `<h3 style='text-align:center; color:#2ecc71; margin-top:0;'>${teamNameHeader}: ${scoreTxt}</h3>`; html += `<table class="sc-table"><thead><tr><th>Batter</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead><tbody>`; 
    bData.forEach(p => { 
        if(p.active || p.balls > 0 || p.out) { 
            let sr = (p.balls>0) ? ((p.runs/p.balls)*100).toFixed(1) : "0.0"; let nameColor = p.out ? "white" : (p.active ? "#2ecc71" : "#c9d1d9"); let dismissalHtml = p.out ? `<div style="font-size:0.7rem; color:#ff7b72; margin-top:2px;">${p.dismissalInfo}</div>` : (p.active ? `<div style="font-size:0.7rem; color:#2ecc71; margin-top:2px;">not out</div>` : ``);
            html += `<tr><td style="text-align:left;"><div style="font-weight:bold; color:${nameColor}">${p.name}</div>${dismissalHtml}</td><td class="sc-highlight">${p.runs}</td><td>${p.balls}</td><td>${p.fours}</td><td>${p.sixes}</td><td>${sr}</td></tr>`; 
        } 
    }); 
    html += `<tr><td colspan="6" style="font-weight:bold; text-align:right; color:#f1c40f; border-top:1px solid #444;">Extras: ${extras}</td></tr>`; html += `</tbody></table>`; html += `<table class="sc-table"><thead><tr><th>Bowler</th><th>O</th><th>R</th><th>W</th><th>ECO</th></tr></thead><tbody>`; oData.forEach(p => { if(p.ballsBowled > 0) { let ov = Math.floor(p.ballsBowled/6) + "." + (p.ballsBowled%6); let eco = (p.ballsBowled>0) ? ((p.runsGiven/p.ballsBowled)*6).toFixed(1) : "0.0"; html += `<tr><td>${p.name}</td><td>${ov}</td><td>${p.runsGiven}</td><td class="sc-highlight">${p.wickets}</td><td>${eco}</td></tr>`; } }); html += `</tbody></table>`; content.innerHTML = html; 
}