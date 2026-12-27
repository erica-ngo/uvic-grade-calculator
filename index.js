const mainPage = document.getElementById('mainPage');
const resultsPage = document.getElementById('resultsPage');
const addRowBtn = document.getElementById('addRowBtn');
const tableBody = document.querySelector('#mainPage tbody');
const calculateBtn = document.getElementById('calculateBtn');
const returnBtn = document.getElementById('returnBtn');

addRowBtn.addEventListener('click', () => {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td><input type="text"></td>
        <td><input type="text"></td>
        <td><input type="number"></td>
    `;
    tableBody.appendChild(row);
});

calculateBtn.addEventListener('click', () => {
    mainPage.classList.add('hidden');
    resultsPage.classList.remove('hidden');
});
// make sure this can catch error where everything is empty

returnBtn.addEventListener('click', () => {
    resultsPage.classList.add('hidden');
    mainPage.classList.remove('hidden');
});