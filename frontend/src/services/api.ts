import type { Profile, ProfileInput } from "../types/profile";
import type { Recommendation } from "../types/recommendation";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3001";

export async function checkBackendHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/health`);
    if (!res.ok) return false;
    const data = await res.json();
    return data.status === "ok";
  } catch {
    return false;
  }
}

export async function getProfile(): Promise<Profile | null> {
  const res = await fetch(`${API_BASE_URL}/api/profile`);
  if (!res.ok) throw new Error("Profil alinamadi");
  return res.json();
}

export class ProfileValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ProfileValidationError";
  }
}

export async function saveProfile(input: ProfileInput): Promise<Profile> {
  const res = await fetch(`${API_BASE_URL}/api/profile`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) {
    if (res.status === 400) {
      throw new ProfileValidationError("Girdiğiniz bilgiler geçersiz. Lütfen kontrol edin.");
    }
    throw new Error("Profil kaydedilemedi");
  }
  return res.json();
}

export async function getRecommendations(): Promise<Recommendation | null> {
  const res = await fetch(`${API_BASE_URL}/api/recommendations`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Oneriler alinamadi");
  return res.json();
}
