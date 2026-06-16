class DatabaseManager {
  constructor() {
    this.users = JSON.parse(localStorage.getItem("users")) || [];
    // Si no hay usuarios en el sistema, creamos al admin por defecto
    if (this.users.length === 0) {
      this.createDefaultAdmin();
    }
  }

  createDefaultAdmin() {
    const adminUser = {
      username: "gozzo",
      password: "gozzo",
      firstName: "Luis",
      lastName: "Gozzo",
      email: "lgozzo1206@gmail.com",
      role: "ADMIN",
    };
    this.users.push(adminUser);
    this.save();
  }

  save() {
    localStorage.setItem("users", JSON.stringify(this.users));
  }

  findUser(email) {
    return this.users.find((u) => u.email === email);
  }

  getSessionUser() {
    return JSON.parse(localStorage.getItem("sessionUser"));
  }

  updateUserProfile(firstName, lastName, email) {
    const session = this.getSessionUser();
    const user = this.users.find((u) => u.email === session.email);

    if (!user) return false;

    user.firstName = firstName;
    user.lastName = lastName;
    user.email = email;

    this.save();
    localStorage.setItem("sessionUser", JSON.stringify(user));
    return true;
  }
}

export const db = new DatabaseManager();
export const getSessionUser = () => db.getSessionUser();
export const updateUserProfile = (f, l, e) => db.updateUserProfile(f, l, e);
