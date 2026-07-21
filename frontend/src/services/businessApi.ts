import type { Client, ClientInput } from "../types/client";
import type { Recommendation } from "../types/recommendation";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3001";
const TOKEN_KEY = "business_auth_token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export class BusinessAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BusinessAuthError";
  }
}

function authHeaders(): HeadersInit {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function register(email: string, password: string): Promise<string> {
  const res = await fetch(`${API_BASE_URL}/api/business/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (res.status === 409) throw new BusinessAuthError("Bu e-posta zaten kayıtlı.");
  if (!res.ok) throw new BusinessAuthError("Kayıt oluşturulamadı. Bilgileri kontrol edin.");
  const data = await res.json();
  setToken(data.token);
  return data.email;
}

export async function login(email: string, password: string): Promise<string> {
  const res = await fetch(`${API_BASE_URL}/api/business/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new BusinessAuthError("E-posta veya şifre hatalı.");
  const data = await res.json();
  setToken(data.token);
  return data.email;
}

export async function logout(): Promise<void> {
  await fetch(`${API_BASE_URL}/api/business/auth/logout`, {
    method: "POST",
    headers: authHeaders(),
  }).catch(() => undefined);
  clearToken();
}

export async function fetchCurrentEmail(): Promise<string | null> {
  if (!getToken()) return null;
  const res = await fetch(`${API_BASE_URL}/api/business/auth/me`, { headers: authHeaders() });
  if (!res.ok) {
    clearToken();
    return null;
  }
  const data = await res.json();
  return data.email;
}

export async function listClients(): Promise<Client[]> {
  const res = await fetch(`${API_BASE_URL}/api/business/clients`, { headers: authHeaders() });
  if (!res.ok) throw new Error("Müşteriler alınamadı");
  return res.json();
}

export async function createClient(input: ClientInput): Promise<Client> {
  const res = await fetch(`${API_BASE_URL}/api/business/clients`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Müşteri oluşturulamadı");
  return res.json();
}

export async function updateClient(id: number, input: ClientInput): Promise<Client> {
  const res = await fetch(`${API_BASE_URL}/api/business/clients/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Müşteri güncellenemedi");
  return res.json();
}

export async function deleteClient(id: number): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/business/clients/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error("Müşteri silinemedi");
}

export async function getClientRecommendations(id: number): Promise<Recommendation | null> {
  const res = await fetch(`${API_BASE_URL}/api/business/clients/${id}/recommendations`, {
    headers: authHeaders(),
  });
  if (res.status === 422) return null;
  if (!res.ok) throw new Error("Öneriler alınamadı");
  return res.json();
}
