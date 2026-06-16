import { db } from "./local-storage.js";
import {
  validateInput,
  namePattern,
  emailPattern,
  passPattern,
} from "./validations.js";
import { checkExternalPageGuard } from "./auth.js";

checkExternalPageGuard();

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  document
    .querySelectorAll(".error-msg")
    .forEach((span) => (span.textContent = ""));

  try {
    const userData = {
      username: document.getElementById("username").value.trim(),
      email: document.getElementById("email").value.trim(),
      firstName: document.getElementById("firstName").value.trim(),
      lastName: document.getElementById("lastName").value.trim(),
      password: document.getElementById("password").value.trim(),
      role: "User",
    };

    // Validaciones de formato
    if (userData.username.length < 3)
      throw { target: "usernameError", message: "Username too short." };
    if (!validateInput(userData.email, emailPattern))
      throw { target: "emailError", message: "Invalid email." };
    if (!validateInput(userData.firstName, namePattern))
      throw { target: "firstNameError", message: "Invalid name." };
    if (!validateInput(userData.lastName, namePattern))
      throw { target: "lastNameError", message: "Invalid last name." };
    if (!validateInput(userData.password, passPattern))
      throw {
        target: "passwordError",
        message: "Invalid password (3-20 chars).",
      };

    // Validación de unicidad
    if (db.users.find((u) => u.username === userData.username))
      throw { target: "usernameError", message: "Username already taken." };
    if (db.users.find((u) => u.email === userData.email))
      throw { target: "emailError", message: "Email already registered." };

    db.users.push(userData);
    db.save();

    alert("Your Account has been registered successfully !");
    window.location.href = "login.html";
  } catch (err) {
    if (err.target)
      document.getElementById(err.target).textContent = err.message;
  }
});
