import { db } from "./local-storage.js";
import { validateInput, emailPattern } from "./validations.js";
import { checkExternalPageGuard } from "./auth.js";

checkExternalPageGuard();

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const userOrEmail = document.getElementById("usernameOrEmail").value.trim();
  const password = document.getElementById("password").value.trim();

  document.getElementById("loginUserError").textContent = "";
  document.getElementById("loginPassError").textContent = "";

  try {
    const isEmail = validateInput(userOrEmail, emailPattern);

    const user = db.users.find((u) =>
      isEmail ? u.email === userOrEmail : u.username === userOrEmail,
    );

    if (!user) throw { target: "loginUserError", message: "User not found." };
    if (user.password !== password)
      throw { target: "loginPassError", message: "Incorrect password." };

    localStorage.setItem("sessionUser", JSON.stringify(user));

    // Redirección inteligente: Admin o gozzo van a admin.html
    if (user.role === "ADMIN" || user.username === "gozzo") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "user.html";
    }
  } catch (err) {
    if (err.target) {
      document.getElementById(err.target).textContent = err.message;
    }
  }
});
