import { useEffect, useState } from "react";
import { checkBackendHealth } from "./services/api";
import { ProfilePage } from "./pages/ProfilePage";

type BackendStatus = "checking" | "online" | "offline";

function App() {
  const [status, setStatus] = useState<BackendStatus>("checking");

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

      <ProfilePage />
    </div>
  );
}

export default App;
