let users = JSON.parse(localStorage.getItem("users")) || [];
let editIndex = -1;

const inputs = {
  name: document.getElementById("name"),
  age: document.getElementById("age"),
  email: document.getElementById("email"),
};
const btnSubmit = document.getElementById("btnSubmit");

function render() {
  const table = document.getElementById("userTable");
  table.innerHTML = users
    .map(
      (u, i) => `
                <tr class="border-b border-gray-800">
                    <td class="p-4">${i + 1}</td>
                    <td class="p-4">${u.name}</td>
                    <td class="p-4">${u.email}</td>
                    <td class="p-4">${u.age}</td>
                    <td class="p-4">
                        <button onclick="edit(${i})" class="text-amber-500 hover:text-amber-400 mr-3 border p-1  ">Edit</button>
                        <button onclick="del(${i})" class="text-rose-500 hover:text-rose-400 border p-1  ">Delete</button>
                    </td>
                </tr>
            `,
    )
    .join("");
}

btnSubmit.addEventListener("click", () => {
  document
    .querySelectorAll('p[id$="Error"], p[id$="Empty"]')
    .forEach((p) => p.classList.add("hidden"));
  document
    .querySelectorAll("input")
    .forEach((input) => input.classList.remove("error-input"));
  let isValid = true;
  if (inputs.name.value.trim() === "") {
    document.getElementById("nameEmpty").classList.remove("hidden");
    inputs.name.classList.add("error-input");
    isValid = false;
  } else if (inputs.name.value.length < 3) {
    document.getElementById("nameError").classList.remove("hidden");
    inputs.name.classList.add("error-input");
    isValid = false;
  }
  if (inputs.age.value.trim() === "") {
    document.getElementById("ageEmpty").classList.remove("hidden");
    inputs.age.classList.add("error-input");
    isValid = false;
  } else if (inputs.age.value < 1 || inputs.age.value > 120) {
    document.getElementById("ageError").classList.remove("hidden");
    inputs.age.classList.add("error-input");
    isValid = false;
  }

  const emailValue = inputs.email.value;
  if (emailValue === "") {
    document.getElementById("emailEmpty").textContent = "Email is required.";
    document.getElementById("emailEmpty").classList.remove("hidden");
    isValid = false;
  } else if (!emailValue.includes("@") || !emailValue.includes(".com")) {
    document.getElementById("emailError").textContent =
      "Invalid format: Missing @ or .com";
    document.getElementById("emailError").classList.remove("hidden");
    isValid = false;
  }

  if (!isValid) return;

  const userData = {
    name: inputs.name.value,
    age: inputs.age.value,
    email: inputs.email.value,
  };

  if (editIndex === -1) {
    users.push(userData);
    showToast("User created successfully!", "bg-emerald-700");
  } else {
    users[editIndex] = userData;
    showToast("User Update successfully!", "bg-amber-600");

    btnSubmit.textContent = "Create User";
    btnSubmit.classList.replace("bg-amber-500", "bg-cyan-500");
    editIndex = -1;
  }

  localStorage.setItem("users", JSON.stringify(users));
  render();

  Object.values(inputs).forEach((i) => {
    i.value = "";
  });
});
function showToast(message, colorClass) {
  const t = document.getElementById("toast");
  t.textContent = message;
  t.className = `fixed top-5 right-5 text-white px-6 py-3 rounded-lg shadow-lg ${colorClass}`;
  t.classList.remove("hidden");
  setTimeout(() => t.classList.add("hidden"), 2000);
}

function del(i) {
  const isConfirmed = confirm("Are you sure you want to delete this user?");

  if (isConfirmed) {
    users.splice(i, 1);
    localStorage.setItem("users", JSON.stringify(users));
    render();
    showToast("User delete successfully!", "bg-rose-600 ");
  }
}

function edit(i) {
  editIndex = i;
  inputs.name.value = users[i].name;
  inputs.age.value = users[i].age;
  inputs.email.value = users[i].email;
  btnSubmit.textContent = "Update User";
  btnSubmit.classList.replace("bg-cyan-500", "bg-amber-500");
}

render();
