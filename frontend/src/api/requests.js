import { api } from "./client";

// Get all learning requests
export function getRequests() {
  return api("/requests");
}

// Create a learning request
export function createRequest(requestData) {
  return api("/requests", {
    method: "POST",
    body: requestData,
  });
}

// Update a learning request
export function updateRequest(id, requestData) {
  return api(`/requests/${id}`, {
    method: "PUT",
    body: requestData,
  });
}

// Delete a learning request
export function deleteRequest(id) {
  return api(`/requests/${id}`, {
    method: "DELETE",
  });
}
