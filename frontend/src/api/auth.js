import { api } from "./client";

export function registerUser(userData) {
  return api("/auth/register", { method: "POST", body: userData });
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
