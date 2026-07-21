import { useEffect, useState } from "react";
import { checkBackendHealth } from "./services/api";

type BackendStatus = "checking" | "online" | "offline";

function App() {
  const [status, setStatus] = useState<BackendStatus>("checking");

  useEffect(() => {
    checkBackendHealth().then((ok) => setStatus(ok ? "online" : "offline"));
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-neutral-50 text-neutral-900">
      <h1 className="text-3xl font-semibold">Bayan Giyim Asistanı</h1>
      <p className="text-neutral-600">Frontend iskeleti çalışıyor.</p>
      <div className="flex items-center gap-2">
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
    </div>
  );
}

export default App;
