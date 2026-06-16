import { db } from "./local-storage.js";
import { checkUserAuthGuard, logout } from "./auth.js";
import {
  validateInput,
  namePattern,
  emailPattern,
  passPattern,
} from "./validations.js";

checkUserAuthGuard();

export class CrudManager {
  constructor() {
    this.form = document.getElementById("adminCrudForm");
    this.tbody = document.getElementById("usersTableBody");
    this.submitBtn = document.getElementById("submitCrudBtn");
    this.isEditing = null;
    this.init();
  }

  init() {
    this.renderTable();
    this.form.addEventListener("submit", (e) => this.handleSubmit(e));
    document.getElementById("logoutBtn").addEventListener("click", logout);
    document
      .getElementById("cancelEditBtn")
      .addEventListener("click", () => this.cancelEdit());
  }

  renderTable() {
    this.tbody.innerHTML = db.users
      .map(
        (u) => `
            <tr>
                <td>${u.username}</td>
                <td>${u.email}</td>
                <td>${u.firstName} ${u.lastName}</td>
                <td>${u.role}</td>
                <td>
                    <button onclick="window.crudInstance.editUser('${u.email}')" class="btn btn-warning btn-sm">Update</button>
                    <button onclick="window.deleteUser('${u.email}')" class="btn btn-danger btn-sm">Delete</button>
                </td>
            </tr>
        `,
      )
      .join("");
  }

  editUser(email) {
    const user = db.users.find((u) => u.email === email);
    if (!user) return;

    const currentUser = JSON.parse(localStorage.getItem("sessionUser"));

    // --- PROTECCIÓN EDIT ---
    if (user.username === "gozzo" && currentUser.username !== "gozzo") {
      alert("You can't update THE CREATOR.");
      return;
    }

    document.getElementById("crudUsername").value = user.username;
    document.getElementById("crudEmail").value = user.email;
    document.getElementById("crudFirstName").value = user.firstName;
    document.getElementById("crudLastName").value = user.lastName;
    document.getElementById("crudPassword").placeholder =
      "(Leave blank to keep current)";
    document.getElementById("crudRole").value = user.role;
    document.getElementById("crudPassword").value = "";

    this.isEditing = email;
    this.submitBtn.textContent = "UPDATE USER";
    document.getElementById("cancelEditBtn").style.display = "inline-block";
  }

  cancelEdit() {
    this.isEditing = null;
    this.form.reset();
    this.submitBtn.textContent = "CREATE USER";
    document.getElementById("cancelEditBtn").style.display = "none";
  }

  handleSubmit(e) {
    e.preventDefault();
    try {
      const emailVal = document.getElementById("crudEmail").value.trim();
      const passVal = document.getElementById("crudPassword").value.trim();

      const userData = {
        username: document.getElementById("crudUsername").value.trim(),
        email: emailVal,
        firstName: document.getElementById("crudFirstName").value.trim(),
        lastName: document.getElementById("crudLastName").value.trim(),
        role: document.getElementById("crudRole").value,
      };

      if (!validateInput(userData.firstName, namePattern))
        throw new Error("Invalid First Name.");
      if (!validateInput(userData.email, emailPattern))
        throw new Error("Invalid Email.");

      if (this.isEditing) {
        const index = db.users.findIndex((u) => u.email === this.isEditing);
        if (
          userData.email !== this.isEditing &&
          db.users.find((u) => u.email === userData.email)
        )
          throw new Error("Nice try. Email already taken.");

        if (passVal !== "") {
          if (!validateInput(passVal, passPattern))
            throw new Error("Invalid Password.");
          userData.password = passVal;
        } else {
          userData.password = db.users[index].password;
        }

        db.users[index] = { ...db.users[index], ...userData };
        this.cancelEdit();
      } else {
        if (passVal === "") throw new Error("Password is needed.");
        if (!validateInput(passVal, passPattern))
          throw new Error("Invalid Password.");
        if (db.users.find((u) => u.email === emailVal))
          throw new Error("Email already registered.");
        userData.password = passVal;
        db.users.push(userData);
      }

      db.save();
      this.renderTable();
      alert("Success!");
    } catch (error) {
      alert(error.message);
    }
  }
}

window.crudInstance = new CrudManager();

// --- PROTECCIÓN DELETE ---
window.deleteUser = (email) => {
  const user = db.users.find((u) => u.email === email);
  if (!user) return;

  if (user.username === "gozzo") {
    alert("You can't delete THE CREATOR.");
    return;
  }

  if (user.role === "ADMIN") {
    alert("You can't delete an ADMIN.");
    return;
  }

  if (confirm(`Are you sure you want to delete ${user.username}?`)) {
    if (confirm("Final Answer?")) {
      const index = db.users.findIndex((u) => u.email === email);
      db.users.splice(index, 1);
      db.save();
      location.reload();
    }
  }
};
