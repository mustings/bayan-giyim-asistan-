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
    <div className="min-h-screen flex flex-col items-center gap-6 bg-neutral-50 text-neutral-900 py-10 px-4">
      <h1 className="text-3xl font-semibold">Bayan Giyim Asistanı</h1>
      <div className="flex items-center gap-2 text-sm">
        <span
          className={`h-2.5 w-2.5 rounded-full ${
            status === "online"
              ? "bg-green-500"
              : status === "offline"
                ? "bg-red-500"
                : "bg-yellow-500"
          }`}
        />
        <span>
          Backend durumu:{" "}
          {status === "checking"
            ? "kontrol ediliyor..."
            : status === "online"
              ? "bağlı"
              : "bağlı değil"}
        </span>
      </div>

      <nav className="flex gap-2">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-4 py-2 rounded text-sm ${
              tab === id ? "bg-neutral-900 text-white" : "bg-neutral-200 text-neutral-700"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      {tab === "profil" && <ProfilePage />}
      {tab === "oneriler" && <RecommendationsPage />}
      {tab === "trendler" && <TrendsPage />}
      {tab === "favoriler" && <FavoritesPage />}
      {tab === "sohbet" && <ChatPage />}
      {tab === "business" && <BusinessPage />}
    </div>
  );
}

export default App;
