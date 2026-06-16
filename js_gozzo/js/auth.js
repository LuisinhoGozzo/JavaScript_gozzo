import { getSessionUser } from "./local-storage.js";

export function checkUserAuthGuard() {
  const user = getSessionUser();

  // Si no está logueado, redirigir al login
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  // Si intenta entrar al admin pero no es ADMIN ni gozzo, redirigir al perfil
  if (window.location.pathname.includes("admin.html")) {
    if (user.role !== "ADMIN" && user.username !== "gozzo") {
      window.location.href = "user.html";
    }
  }
}

export function checkExternalPageGuard() {
  const user = getSessionUser();
  const path = window.location.pathname;

  // Solo redirigir si ya tiene sesión y está en páginas de Login o Registro
  if (user && (path.includes("login.html") || path.includes("register.html"))) {
    if (user.role === "ADMIN" || user.username === "gozzo") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "user.html";
    }
  }
}

export function logout() {
  localStorage.removeItem("sessionUser");
  window.location.href = "login.html";
}
