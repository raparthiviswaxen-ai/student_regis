// Load Students from Local Storage

let students =
    JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

const form =
    document.getElementById("studentForm");

const tbody =
    document.getElementById("studentTableBody");


// Display Records

function displayStudents() {

    tbody.innerHTML = "";

    students.forEach((student, index) => {

        let row = `
        <tr>
            <td>${student.name}</td>
            <td>${student.studentId}</td>
            <td>${student.email}</td>
            <td>${student.contact}</td>

            <td>
                <button
                    class="edit-btn"
                    onclick="editStudent(${index})">
                    Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;

        tbody.innerHTML += row;
    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}


// Add Student

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let name =
        document.getElementById("name").value.trim();

    let studentId =
        document.getElementById("studentId").value.trim();

    let email =
        document.getElementById("email").value.trim();

    let contact =
        document.getElementById("contact").value.trim();


    // Empty Validation

    if (
        !name ||
        !studentId ||
        !email ||
        !contact
    ) {
        alert("All fields are required.");
        return;
    }


    // Name Validation

    let nameRegex = /^[A-Za-z ]+$/;

    if (!nameRegex.test(name)) {
        alert("Name should contain only letters.");
        return;
    }


    // Student ID Validation

    if (isNaN(studentId)) {
        alert("Student ID must contain only numbers.");
        return;
    }


    // Contact Validation

    if (isNaN(contact) || contact.length < 10) {
        alert(
            "Contact number must contain at least 10 digits."
        );
        return;
    }


    // Email Validation

    let emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        alert("Invalid Email.");
        return;
    }


    let student = {
        name,
        studentId,
        email,
        contact
    };


    if (editIndex === -1) {

        students.push(student);

    } else {

        students[editIndex] = student;

        editIndex = -1;

        document.getElementById("submitBtn")
            .textContent = "Add Student";
    }

    displayStudents();

    form.reset();
});


// Edit Student

function editStudent(index) {

    let student = students[index];

    document.getElementById("name").value =
        student.name;

    document.getElementById("studentId").value =
        student.studentId;

    document.getElementById("email").value =
        student.email;

    document.getElementById("contact").value =
        student.contact;

    editIndex = index;

    document.getElementById("submitBtn")
        .textContent = "Update Student";
}


// Delete Student

function deleteStudent(index) {

    if (confirm("Delete this record?")) {

        students.splice(index, 1);

        displayStudents();
    }
}


// Initial Load

displayStudents();