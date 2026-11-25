// Error 1 (grade.html, Line 9): Missing 'return' in onsubmit="checkMark()" caused the page to reload and wipe the result.
// Error 2 (grade.html, Line 17): Typo in onclick="showtable()"; renamed to "showTable()" to match the function name.
// Error 3 (grade.html, Line 19): Wrong script filename "grades.js"; fixed to "grade.js".
// Error 4 (grade.js, Line 5): Used assignment '=' instead of comparison '===' in if (name = "").
// Error 5 (grade.js, Line 9): Typo 'isNan(mark)'; fixed capitalization to 'isNaN(mark)'.
// Error 6 (grade.js, Line 14): Used logical AND '&&' instead of logical OR '||' in if (mark < 0 && mark > 100).
// Error 7 (grade.js, Line 28): Typo 'getElementByID'; fixed to 'getElementById'.
// Error 8 (grade.js, Line 30): Typo 'getElementByID' and British spelling '.colour'; fixed to 'getElementById' and '.color'.
// Error 9 (grade.js, Line 31): Returning 'true' submitted the form and refreshed the page; changed to 'return false;' so the result stays visible.
// Error 10 (grade.js, Line 38): Loop started at 'i = 1' instead of 'i = 0', causing the first row (Grade A) to be missing.
// Error 11 (grade.js, Line 42): Typo 'getElementByID'; fixed to 'getElementById'.

// Validate inputs, determine grade, style result color, and display timestamp
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let markInput = document.forms["gradeForm"]["mark"].value.trim();

    // Check for empty name
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Check for empty mark (Part 2 requirement)
    if (markInput === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Check if mark is a valid number
    if (isNaN(markInput)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    let mark = parseInt(markInput);

    // Check if mark is within 0 to 100
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine grade and set text color based on grade
    let grade;
    let color;
    if (mark >= 80) {
        grade = "A";
        color = "green";
    } else if (mark >= 65) {
        grade = "B";
        color = "green";
    } else if (mark >= 50) {
        grade = "C";
        color = "orange";
    } else {
        grade = "F";
        color = "red";
    }

    // Display result with appropriate color
    const resultEl = document.getElementById("result");
    resultEl.innerHTML = name + " got grade " + grade;
    resultEl.style.color = color;

    // Display date and time the grade was checked
    const timeEl = document.getElementById("checkedTime");
    timeEl.innerHTML = "Checked on: " + Date();
    timeEl.style.color = color;

    // Prevent form submission reload so result stays on page
    return false;
}

// Generate a random whole number between 0 and 100 and put it in the mark field
function randomMark() {
    const randomValue = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = randomValue;
}

// Display the complete grade table including header and all 4 rows
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];
    let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";

    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}