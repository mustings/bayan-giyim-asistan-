import { useState } from "react";
import { login, register, BusinessAuthError } from "../services/businessApi";

type Mode = "login" | "register";

export function BusinessAuthForm({ onAuthenticated }: { onAuthenticated: (email: string) => void }) {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const authedEmail = mode === "login" ? await login(email, password) : await register(email, password);
      onAuthenticated(authedEmail);
    } catch (err) {
      setError(err instanceof BusinessAuthError ? err.message : "Bir hata oluştu, lütfen tekrar deneyin.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm flex flex-col gap-4 bg-white p-6 rounded-lg shadow-sm border border-neutral-200"
    >
      <h2 className="text-xl font-semibold text-neutral-900">
        {mode === "login" ? "Stilist Girişi" : "Stilist Kaydı"}
      </h2>

      <label className="flex flex-col gap-1 text-sm text-neutral-700">
        E-posta
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-neutral-300 rounded px-3 py-2"
          required
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-neutral-700">
        Şifre
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          className="border border-neutral-300 rounded px-3 py-2"
          required
        />
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="bg-neutral-900 text-white rounded px-4 py-2 disabled:opacity-50"
      >
        {submitting ? "Bekleyin..." : mode === "login" ? "Giriş Yap" : "Kayıt Ol"}
      </button>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <button
        type="button"
        onClick={() => {
          setMode(mode === "login" ? "register" : "login");
          setError(null);
        }}
        className="text-sm text-neutral-500 underline"
      >
        {mode === "login" ? "Hesabınız yok mu? Kayıt olun" : "Zaten hesabınız var mı? Giriş yapın"}
      </button>
    </form>
  );
}
