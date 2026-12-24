import { api } from "./client";

// Get all available skills
export async function getSkills() {
  return api("/skills");
}

// Create a skill with an optional PDF
export async function createSkill(skillData, materialFile) {
  const formData = new FormData();

  Object.entries(skillData).forEach(([key, value]) => {
    formData.append(key, value);
  });

  if (materialFile) {
    formData.append("material", materialFile);
  }

  return api("/skills", {
    method: "POST",
    body: formData,
  });
}

// Update a skill and optionally replace its PDF
export async function updateSkill(id, skillData, materialFile) {
  const formData = new FormData();

  Object.entries(skillData).forEach(([key, value]) => {
    formData.append(key, value);
  });

  if (materialFile) {
    formData.append("material", materialFile);
  }

  return api(`/skills/${id}`, {
    method: "PUT",
    body: formData,
  });
}

// Delete a skill
export async function deleteSkill(id) {
  return api(`/skills/${id}`, {
    method: "DELETE",
  });
}

// Get the PDF download URL
export function getSkillMaterialUrl(id) {
  return `/api/skills/${id}/material`;
}
