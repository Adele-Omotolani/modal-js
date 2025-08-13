// Departments array
let departments = [];

// Pages
const boxPage = document.getElementById("boxPage");
const modalPage = document.getElementById("modalPage");

// Buttons
const createBtn = document.getElementById("createBtn");
const cancelBtn = document.getElementById("cancelBtn");
const departmentForm = document.getElementById("departmentForm");

// Departments container
const departmentsContainer = document.getElementById("departmentsContainer");

// Show modal page
createBtn.addEventListener("click", () => {
  boxPage.classList.add("hidden");
  modalPage.classList.remove("hidden");
});

// Cancel button
cancelBtn.addEventListener("click", () => {
  modalPage.classList.add("hidden");
  boxPage.classList.remove("hidden");
});

// Handle form submit
departmentForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const code = document.getElementById("code").value.trim();
  const description = document.getElementById("description").value.trim();

  if (!name || !code || !description) {
    alert("Please fill in all fields!");
    return;
  }

  // Add department
  departments.push({ name, code, description });

  // Reset form
  departmentForm.reset();

  // Show Box page
  modalPage.classList.add("hidden");
  boxPage.classList.remove("hidden");

  // Render departments
  renderDepartments();
});

function renderDepartments() {
  departmentsContainer.innerHTML = "";

  if (departments.length === 0) {
    departmentsContainer.innerHTML = `<p class="empty-msg-text">No departments yet.</p>`;
    return;
  }

  departments.forEach((dept) => {
    const div = document.createElement("div");
    div.classList.add("department-card");
    div.innerHTML = `
      <p><strong>Name:</strong> ${dept.name}</p>
      <p><strong>Code:</strong> ${dept.code}</p>
      <p><strong>Description:</strong> ${dept.description}</p>
    `;
    departmentsContainer.appendChild(div);
  });
}

// Initial render
renderDepartments();
