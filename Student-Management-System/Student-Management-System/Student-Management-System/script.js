
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

function displayStudents(data = students) {

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    data.forEach(student => {

        let index = students.indexOf(student);

        list.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.department}</td>
                <td>
                    <button class="delete"
                    onclick="deleteStudent(${index})">
                    Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

document.getElementById("studentForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    let student = {
        name: document.getElementById("name").value,
        roll: document.getElementById("roll").value,
        department: document.getElementById("department").value
    };

    if (students.some(s => s.roll.toLowerCase() === student.roll.toLowerCase())) {
        alert("Roll number already exists!");
        return;
    }

    students.push(student);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();

    this.reset();
});

document.getElementById("search")
.addEventListener("input", function() {

    let value = this.value.toLowerCase();

    let filtered = students.filter(student =>
        student.name.toLowerCase().includes(value) ||
        student.roll.toLowerCase().includes(value)
    );

    displayStudents(filtered);
});

function deleteStudent(index) {

    students.splice(index, 1);

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    displayStudents();
}

displayStudents();
