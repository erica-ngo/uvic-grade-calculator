const mainPage = document.getElementById('mainPage');
const resultsPage = document.getElementById('resultsPage');
const addRowBtn = document.getElementById('addRowBtn');
const tableBody = document.querySelector('#mainPage tbody');
const calculateBtn = document.getElementById('calculateBtn');
const returnBtn = document.getElementById('returnBtn');
const totalWeight = document.getElementById('totalWeight'); // rearrange?

function updateTotalWeight() {
    const inputs = document.querySelectorAll('.weight-input');
    let total = 0;

    inputs.forEach(input => {
        total += parseFloat(input.value) || 0;
    });
    
    if (total >= 0 && total <= 100) {
        totalWeight.textContent = Number(total.toFixed(2));
    }
    else {
        totalWeight.textContent = "Error: total weight exceeds 100";
    }
}

// Automatically update whenever any .weight-input changes
document.addEventListener('input', event => {
    if (event.target.matches('.weight-input')) {
        updateTotalWeight();
    }
});

// Calculate total weight when page loads
updateTotalWeight();

addRowBtn.addEventListener('click', () => {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td><input type="text"></td>
        <td><input type="text"></td>
        <td><input type="number" step="any" class="weight-input"></td>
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