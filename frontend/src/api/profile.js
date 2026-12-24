import { api } from "./client";

export async function uploadProfileAvatar(file) {
  const formData = new FormData();
  formData.append("avatar", file);

  return api("/profile/avatar", {
    method: "PUT",
    body: formData,
  });
}

export async function deleteProfileAvatar() {
  return api("/profile/avatar", {
    method: "DELETE",
  });
}
