const API_URL = "http://localhost:5000/students";
let editId = null;

async function fetchStudents() {
  const res = await fetch(API_URL);
  const students = await res.json();
  const tbody = document.querySelector("#studentTable tbody");
  tbody.innerHTML = "";

  students.forEach(student => {
    tbody.innerHTML += `
      <tr>
        <td>${student.studentId}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.year}</td>
        <td>
          <button onclick="editStudent('${student._id}', '${student.studentId}', '${student.name}', '${student.email}', '${student.year}')">✏️</button>
          <button onclick="deleteStudent('${student._id}')">🗑️</button>
        </td>
      </tr>
    `;
  });
}

async function addOrUpdateStudent() {
  const student = {
    studentId: document.getElementById("studentId").value,
    name: document.getElementById("studentName").value,
    email: document.getElementById("studentEmail").value,
    year: document.getElementById("studentYear").value
  };

  if (!student.studentId || !student.name || !student.email || !student.year) {
    alert("All fields are required!");
    return;
  }

  if (editId) {
    await fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student)
    });
    editId = null;
  } else {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(student)
    });
  }

  clearForm();
  fetchStudents();
}

function editStudent(id, sid, name, email, year) {
  document.getElementById("studentId").value = sid;
  document.getElementById("studentName").value = name;
  document.getElementById("studentEmail").value = email;
  document.getElementById("studentYear").value = year;
  editId = id;
}

async function deleteStudent(id) {
  if (confirm("Are you sure you want to delete this student?")) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchStudents();
  }
}

function clearForm() {
  document.getElementById("studentId").value = "";
  document.getElementById("studentName").value = "";
  document.getElementById("studentEmail").value = "";
  document.getElementById("studentYear").value = "";
}

fetchStudents();
