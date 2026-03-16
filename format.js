let selectedFormat = 'T20'; // Default Format
let selectedDifficulty = 'NORMAL'; // Default Difficulty

function selectFormat(format) {
    selectedFormat = format;
    
    // Remove active class from both
    document.getElementById('btn-t20').classList.remove('active');
    document.getElementById('btn-odi').classList.remove('active');
    
    // Add active class to clicked button
    if(format === 'T20') {
        document.getElementById('btn-t20').classList.add('active');
    } else {
        document.getElementById('btn-odi').classList.add('active');
    }
}

function selectDifficulty(diff) {
    selectedDifficulty = diff;
    
    // Remove active class from all difficulty buttons
    document.getElementById('btn-easy').classList.remove('active');
    document.getElementById('btn-normal').classList.remove('active');
    document.getElementById('btn-hard').classList.remove('active');
    
    // Add active class to clicked button
    if(diff === 'EASY') {
        document.getElementById('btn-easy').classList.add('active');
    } else if(diff === 'NORMAL') {
        document.getElementById('btn-normal').classList.add('active');
    } else if(diff === 'HARD') {
        document.getElementById('btn-hard').classList.add('active');
    }
}

function proceedToNextPage() {
    localStorage.setItem('gameFormat', selectedFormat);
    localStorage.setItem('gameDifficulty', selectedDifficulty);
    
    // Format ke hisaab se sahi page open hoga
    if (selectedFormat === 'T20') {
        window.location.href = 'match20.html';
    } else if (selectedFormat === 'ODI') {
        window.location.href = 'matchodi.html';
    }
}