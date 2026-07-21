import type { Profile, ProfileInput } from "../types/profile";
import type { Recommendation } from "../types/recommendation";
import type { TrendEntry, TrendFilters } from "../types/trend";
import type { ChatTurn } from "../types/chat";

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

export async function getTrendFilters(): Promise<TrendFilters> {
  const res = await fetch(`${API_BASE_URL}/api/trends/filters`);
  if (!res.ok) throw new Error("Filtre secenekleri alinamadi");
  return res.json();
}

export async function getTrends(filter: { country?: string; season?: string }): Promise<TrendEntry[]> {
  const params = new URLSearchParams();
  if (filter.country) params.set("country", filter.country);
  if (filter.season) params.set("season", filter.season);

  const res = await fetch(`${API_BASE_URL}/api/trends?${params.toString()}`);
  if (!res.ok) throw new Error("Trendler alinamadi");
  return res.json();
}

export async function getFavorites(): Promise<TrendEntry[]> {
  const res = await fetch(`${API_BASE_URL}/api/favorites`);
  if (!res.ok) throw new Error("Favoriler alinamadi");
  return res.json();
}

export async function addFavorite(trendId: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/favorites`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ trendId }),
  });
  if (!res.ok) throw new Error("Favoriye eklenemedi");
}

export async function removeFavorite(trendId: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/favorites/${encodeURIComponent(trendId)}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Favoriden cikarilamadi");
}

export class ChatUnavailableError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ChatUnavailableError";
  }
}

export async function sendChatMessage(message: string, history: ChatTurn[]): Promise<string> {
  const res = await fetch(`${API_BASE_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history }),
  });
  if (!res.ok) {
    if (res.status === 503) {
      throw new ChatUnavailableError("AI asistanı şu anda kullanılamıyor.");
    }
    throw new Error("Mesaj gönderilemedi, lütfen tekrar deneyin.");
  }
  const data = await res.json();
  return data.reply;
}
