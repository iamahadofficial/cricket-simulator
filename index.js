// HTML elements ko select karna
const btnQuickMatch = document.getElementById('btnQuickMatch');
const btnT20 = document.getElementById('btnT20');
const btnODI = document.getElementById('btnODI');
const btnIPL = document.getElementById('btnIPL');
const btnStats = document.getElementById('btnStats');

// Click events lagana
btnQuickMatch.addEventListener('click', () => {
    // Ye tumhare format.html page par le jayega
    window.location.href = 'format.html';
});

btnStats.addEventListener('click', () => {
    alert("Stats page jald hi aayega!");
});