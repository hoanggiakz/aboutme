"use client";

export function valuesToFormData(values: Record<string, unknown>) {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined || value === null) continue;
    formData.append(key, String(value));
  }
  return formData;
}
