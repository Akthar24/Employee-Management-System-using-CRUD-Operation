const API_URL = "http://localhost:3000/api/users";

/* LOAD ALL EMPLOYEES */
async function loadEmployees() {
  const res = await fetch(`${API_URL}/get`);
  const data = await res.json();

  const table = document.getElementById("employeeTable");
  table.innerHTML = "";

  data.forEach(emp => {
    table.innerHTML += `
      <tr>
        <td>${emp._id}</td>
        <td>${emp.name || ""}</td>
        <td>${emp.email || ""}</td>
        <td>${emp.designation || ""}</td>
        <td>${emp.salary || ""}</td>
        <td>
          <button onclick="editEmployee('${emp._id}','${emp.name}','${emp.email}','${emp.designation}','${emp.salary}')">Edit</button>
          <button onclick="deleteEmployee('${emp._id}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

/* CREATE OR UPDATE */
async function saveEmployee() {
  const id = document.getElementById("empId").value;

  const employee = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    designation: document.getElementById("designation").value,
    salary: document.getElementById("salary").value
  };

  if (!employee.name || !employee.email) {
    alert("Name & Email required");
    return;
  }

  if (id) {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employee)
    });
    alert("Employee Updated");
  } else {
    await fetch(`${API_URL}/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employee)
    });
    alert("Employee Created");
  }

  resetForm();
  loadEmployees();
}

/* EDIT */
function editEmployee(id, name, email, designation, salary) {
  document.getElementById("empId").value = id;
  document.getElementById("name").value = name;
  document.getElementById("email").value = email;
  document.getElementById("designation").value = designation;
  document.getElementById("salary").value = salary;

  document.getElementById("formTitle").innerText = "Edit Employee";
  document.getElementById("saveBtn").innerText = "Update";
  document.getElementById("cancelBtn").style.display = "inline";
}

/* DELETE */
async function deleteEmployee(id) {
  if (!confirm("Delete employee?")) return;

  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadEmployees();
}

/* RESET */
function resetForm() {
  document.getElementById("empId").value = "";
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("designation").value = "";
  document.getElementById("salary").value = "";

  document.getElementById("formTitle").innerText = "Add Employee";
  document.getElementById("saveBtn").innerText = "Save";
  document.getElementById("cancelBtn").style.display = "none";
}

loadEmployees();
