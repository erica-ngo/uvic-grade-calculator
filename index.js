// TODO: Separate into different js files?

// TODO: Rearrange constants
const mainPage = document.getElementById('mainPage');
const resultsPage = document.getElementById('resultsPage');
const addRowBtn = document.getElementById('addRowBtn');
const tableBody = document.querySelector('#mainPage tbody');
const calculateBtn = document.getElementById('calculateBtn');
const returnBtn = document.getElementById('returnBtn');
const remainingWeight = document.getElementById('remainingWeight');
const gradeGoalBtns = document.querySelectorAll('#gradeGoalBtn');
const curGradeText = document.getElementById('curGrade');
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

function updateRemainingWeight() {
    const inputs = document.querySelectorAll('.weight-input');
    let total = 0;
    let remaining = 0;

    inputs.forEach(input => {
        total += parseFloat(input.value) || 0;
    });
    
    if (total >= 0 && total <= 100) {
        remainingWeight.textContent = 100 - Number(total.toFixed(2));
    }
    else {
        alert("Total weight exceeds 100.\nPlease recheck inputted weight values.");
        remainingWeight.textContent = "ERROR";
        // TODO: Fix the formatting on error message
    }
}

function parseGrade(textGrade) {
    if (textGrade === "") return null;

    const number = Number(textGrade);
    if (!Number.isNaN(number)) return number;
    
    const letter = textGrade.toUpperCase();
    return letter in letterGrades ? letterGrades[letter] : null;
}

function parseWeight(textWeight) {
    if (textWeight === "") return null;

    const number = Number(textWeight);
    if (!Number.isNaN(number)) return number;
    
    return null;
}

function calculateGrade() {
    const inputs = document.querySelectorAll('.grade-input');
    const grades = [];
    const weights = [];
    let totalWeight = 0;

    for (const [i, gradeInput] of inputs.entries()) {
        const row = gradeInput.closest('tr');
        const item = row.querySelector('input').value.trim();
        const textGrade = gradeInput.value.trim();
        const textWeight = row.querySelector('.weight-input').value.trim();

        if (textGrade === "" && item === "" && textWeight === "") continue; // Empty rows are ok
        
        const grade = parseGrade(textGrade);
        const weight = parseWeight(textWeight);

        // Alerts are only displayed for the first problematic row.

        // If item is null, alert but don't throw an error.
        if (item === "") alert(`Item name is not specified in row ${i+1}.`);

        if (grade == null || grade < 0) {
            alert(`Please provide a valid grade for row ${i+1}.\nValid letter grades are A+, A, A-, B+, B, B-, C+, C, D, F.`);
            return null;
        }

        // If grade > 100, alert but don't throw an error.
        if (grade > 100) alert(`Row ${i+1} has a grade that exceeds 100.`);

        if (weight == null || weight < 0) {
            alert(`Please provide a valid weight for row ${i+1}.`);
            return null;
        }

        grades.push(grade);
        weights.push(weight);
        totalWeight += weight;
    }

    if (grades.length === 0) {
        alert("Please input values into the table.");
        return null;
    }

    let sum = 0;

    for (let i = 0; i < grades.length; i++) {
        sum += grades[i] * weights[i];
    }

    if (totalWeight > 0) {
        curGradeText.textContent = (sum / totalWeight).toFixed(1) + "%";
    }

    return grades;
}

// Automatically update whenever any .weight-input changes
document.addEventListener('input', event => {
    if (event.target.matches('.weight-input')) {
        updateRemainingWeight();
    }
});

// Calculate remaining weight when page loads
updateRemainingWeight();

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
    const grades = calculateGrade();
    if (grades === null) return;

    mainPage.classList.add('hidden');
    resultsPage.classList.remove('hidden');
    allGrades.textContent = grades.join(", ");
});

returnBtn.addEventListener('click', () => {
    resultsPage.classList.add('hidden');
    mainPage.classList.remove('hidden');
});

gradeGoalBtns.forEach(button => {
    button.addEventListener('click', () => {
        gradeGoalBtns.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
    });
});