// TODO: Separate into different js files?

// TODO: Rearrange constants
const mainPage = document.getElementById('mainPage');
const resultsPage = document.getElementById('resultsPage');
const addRowBtn = document.getElementById('addRowBtn');
const tableBody = document.querySelector('#mainPage tbody');
const calculateBtn = document.getElementById('calculateBtn');
const returnBtn = document.getElementById('returnBtn');
const totalWeight = document.getElementById('totalWeight');

const letterGrades = {
    "A+": 100,
    "A": 89,
    "A-": 84,
    "B+": 79,
    "B": 76,
    "B-": 72,
    "C+": 69,
    "C": 64,
    "D": 59,
    "F": 0
};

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

function parseGrade(text) {
    if (text === "") return null;

    const number = Number(text);
    if (!Number.isNaN(number)) return number;
    
    const letter = text.toUpperCase();
    return letter in letterGrades ? letterGrades[letter] : null;
}

function calculateGrade() {
    const inputs = document.querySelectorAll('.grade-input');
    const grades = [];

    for (const [i, gradeInput] of inputs.entries()) {
        const text = gradeInput.value.trim();
        
        const row = gradeInput.closest('tr');
        const item = row.querySelector('input').value.trim(); 
        const weight = row.querySelector('.weight-input').value;

        if (text === "" && item === "" && weight === "") continue; // Empty rows are ok
        
        const grade = parseGrade(text);

        if (grade == null) {
            alert(`Please provide a valid grade for row ${i+1}.\nValid letter grades are A+, A, A-, B+, B, B-, C+, C, D, F.`);
            // TODO: Make it display the alerts for each problematic row.
            // TODO: Don't let it go to the next page.
        }
        else {
            grades.push(grade);
        }
    }
    return grades;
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
    const grades = calculateGrade();
    allGrades.textContent = grades.join(", ");
});

// TODO: make sure this can catch error where everything is empty

returnBtn.addEventListener('click', () => {
    resultsPage.classList.add('hidden');
    mainPage.classList.remove('hidden');
});