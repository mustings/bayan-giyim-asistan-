import { useEffect, useState } from "react";
import { checkBackendHealth } from "./services/api";
import { ProfilePage } from "./pages/ProfilePage";
import { RecommendationsPage } from "./pages/RecommendationsPage";

type BackendStatus = "checking" | "online" | "offline";
type Tab = "profil" | "oneriler";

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
        <button
          type="button"
          onClick={() => setTab("profil")}
          className={`px-4 py-2 rounded text-sm ${
            tab === "profil" ? "bg-neutral-900 text-white" : "bg-neutral-200 text-neutral-700"
          }`}
        >
          Profilim
        </button>
        <button
          type="button"
          onClick={() => setTab("oneriler")}
          className={`px-4 py-2 rounded text-sm ${
            tab === "oneriler" ? "bg-neutral-900 text-white" : "bg-neutral-200 text-neutral-700"
          }`}
        >
          Öneriler
        </button>
      </nav>

      {tab === "profil" ? <ProfilePage /> : <RecommendationsPage />}
    </div>
  );
}

export default App;
