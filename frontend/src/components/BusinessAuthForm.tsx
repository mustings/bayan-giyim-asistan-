import { useState } from "react";
import { login, register, BusinessAuthError } from "../services/businessApi";

type Mode = "login" | "register";

const labelClass = "flex flex-col gap-1.5 text-sm text-muted";
const inputClass =
  "w-full bg-surface-2 border border-border rounded-md px-3 py-2.5 text-cream focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors";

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
      className="w-full max-w-sm flex flex-col gap-5 bg-surface p-8 rounded-xl border border-border shadow-[0_0_50px_-20px_rgba(201,162,75,0.25)]"
    >
      <div>
        <p className="text-gold text-xs tracking-[0.3em] uppercase mb-1">Business</p>
        <h2 className="font-display text-2xl text-cream">
          {mode === "login" ? "Stilist Girişi" : "Stilist Kaydı"}
        </h2>
      </div>

      <label className={labelClass}>
        E-posta
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
          required
        />
      </label>

      <label className={labelClass}>
        Şifre
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          className={inputClass}
          required
        />
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="bg-gold text-ink font-medium rounded-md px-4 py-2.5 hover:bg-gold-soft transition-colors disabled:opacity-50"
      >
        {submitting ? "Bekleyin..." : mode === "login" ? "Giriş Yap" : "Kayıt Ol"}
      </button>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <button
        type="button"
        onClick={() => {
          setMode(mode === "login" ? "register" : "login");
          setError(null);
        }}
        className="text-sm text-muted hover:text-gold-soft underline transition-colors"
      >
        {mode === "login" ? "Hesabınız yok mu? Kayıt olun" : "Zaten hesabınız var mı? Giriş yapın"}
      </button>
    </form>
  );
}
