import { useEffect, useState } from "react";
import { checkBackendHealth } from "./services/api";
import { ProfilePage } from "./pages/ProfilePage";
import { RecommendationsPage } from "./pages/RecommendationsPage";
import { TrendsPage } from "./pages/TrendsPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { ChatPage } from "./pages/ChatPage";
import { BusinessPage } from "./pages/BusinessPage";

type BackendStatus = "checking" | "online" | "offline";
type Tab = "profil" | "oneriler" | "trendler" | "favoriler" | "sohbet" | "business";

const TABS: { id: Tab; label: string }[] = [
  { id: "profil", label: "Profilim" },
  { id: "oneriler", label: "Öneriler" },
  { id: "trendler", label: "Trendler" },
  { id: "favoriler", label: "Favoriler" },
  { id: "sohbet", label: "Sohbet" },
  { id: "business", label: "Business" },
];

function App() {
  const [status, setStatus] = useState<BackendStatus>("checking");
  const [tab, setTab] = useState<Tab>("profil");

  useEffect(() => {
    checkBackendHealth().then((ok) => setStatus(ok ? "online" : "offline"));
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center bg-ink text-cream py-12 px-4">
      <header className="flex flex-col items-center gap-3 mb-8">
        <p className="text-gold text-xs tracking-[0.35em] uppercase">Kişisel Stil Danışmanı</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-wide text-center">
          Bayan Giyim Asistanı
        </h1>
        <div className="h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <div className="flex items-center gap-2 text-xs text-muted mt-1">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              status === "online"
                ? "bg-emerald-400"
                : status === "offline"
                  ? "bg-red-400"
                  : "bg-gold animate-pulse"
            }`}
          />
          <span>
            {status === "checking"
              ? "bağlantı kontrol ediliyor..."
              : status === "online"
                ? "sunucuya bağlı"
                : "sunucuya bağlı değil"}
          </span>
        </div>
      </header>

      <nav className="flex flex-wrap justify-center gap-1 mb-10 border border-border rounded-full p-1 bg-surface">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
              tab === id
                ? "bg-gold text-ink font-medium"
                : "text-muted hover:text-cream"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      <main className="w-full flex flex-col items-center">
        {tab === "profil" && <ProfilePage />}
        {tab === "oneriler" && <RecommendationsPage />}
        {tab === "trendler" && <TrendsPage />}
        {tab === "favoriler" && <FavoritesPage />}
        {tab === "sohbet" && <ChatPage />}
        {tab === "business" && <BusinessPage />}
      </main>
    </div>
  );
}

export default App;
