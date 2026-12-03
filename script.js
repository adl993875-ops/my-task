
let students = [];

const studentForm = document.getElementById("studentForm");
const studentsTable = document.getElementById("studentsTable");
const results = document.getElementById("results");

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("studentId").value.trim();
    const name = document.getElementById("studentName").value.trim();
    const average = Number(document.getElementById("average").value);

    // Check student data
    if (id === "" || name === "" ||
        average < 0 || average > 100) {

        alert("Please enter valid student data!");
        return;
    }

    // Check duplicate ID
    const exists = students.some(student => student.id === id);

    if (exists) {
        alert("This student ID already exists!");
        return;
    }

    // Check struggling students
    const isStruggling = average >= 40 && average <= 49;

    // Add 5 grace marks without exceeding 50
    let newAverage = average;

    if (isStruggling) {
        newAverage = Math.min(average + 5, 50);
    }

    const student = {
        id: id,
        name: name,
        average: average,
        isStruggling: isStruggling,
        newAverage: newAverage
    };

    students.push(student);

    displayStudents();
    displayResults();

    studentForm.reset();
});


// Display all students
function displayStudents() {

    studentsTable.innerHTML = "";

    students.forEach(student => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.average}</td>
            <td class="${student.isStruggling ? 'status-fail' : 'status-success'}">
                ${student.isStruggling ? 'متعثر' : 'غير متعثر'}
            </td>
            <td>${student.isStruggling ? student.newAverage : '-'}</td>
        `;

        studentsTable.appendChild(row);
    });
}


// Display struggling students
function displayResults() {

    results.innerHTML = "";

    const strugglingStudents = students.filter(student =>
        student.average >= 40 && student.average <= 49
    );

    if (strugglingStudents.length === 0) {
        results.innerHTML =
            '<p class="empty">لا يوجد طلاب متعثرون حتى الآن</p>';
        return;
    }

    strugglingStudents.forEach(student => {

        results.innerHTML += `
            <div class="result-card">
                <strong>رقم الطالب:</strong> ${student.id}<br>
                <strong>اسم الطالب:</strong> ${student.name}<br>
                <strong>المتوسط الأصلي:</strong> ${student.average}<br>
                <strong>درجات الرأفة:</strong> 5<br>
                <strong>المتوسط الجديد:</strong> ${student.newAverage}
            </div>
        `;
    });
}
