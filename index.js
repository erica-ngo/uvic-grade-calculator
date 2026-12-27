const mainPage = document.getElementById('mainPage');
const resultsPage = document.getElementById('resultsPage');
const calculateBtn = document.getElementById('calculateBtn');
const returnBtn = document.getElementById('returnBtn');

calculateBtn.addEventListener('click', () => {
    mainPage.classList.add('hidden');
    resultsPage.classList.remove('hidden');
});
// make sure this can catch error where everything is empty

returnBtn.addEventListener('click', () => {
    resultsPage.classList.add('hidden');
    mainPage.classList.remove('hidden');
});