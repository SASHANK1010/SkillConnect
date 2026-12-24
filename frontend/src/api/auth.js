
import { api } from "./client";

export function registerUser(userData) {
  const formData = new FormData();

  formData.append("name", userData.name);
  formData.append("email", userData.email);
  formData.append("password", userData.password);
  formData.append("role", userData.role);

  if (userData.avatar) {
    formData.append("avatar", userData.avatar);
  }

  return api("/auth/register", {
    method: "POST",
    body: formData,
  });
}

export function loginUser(credentials) {
  return api("/auth/login", { method: "POST", body: credentials });
}

export function logoutUser() {
  return api("/auth/logout", { method: "POST" });
}

export function getCurrentUser() {
  return api("/auth/me");
}
