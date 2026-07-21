import { useEffect, useState } from "react";
import { getRecommendations } from "../services/api";
import type { Recommendation } from "../types/recommendation";

type LoadState = "loading" | "no-profile" | "error" | "ready";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-neutral-200 rounded-lg p-4 bg-white">
      <h3 className="font-semibold text-neutral-900 mb-2">{title}</h3>
      {children}
    </div>
  );
}

export function RecommendationsPage() {
  const [state, setState] = useState<LoadState>("loading");
  const [data, setData] = useState<Recommendation | null>(null);

  useEffect(() => {
    getRecommendations()
      .then((result) => {
        if (result) {
          setData(result);
          setState("ready");
        } else {
          setState("no-profile");
        }
      })
      .catch(() => setState("error"));
  }, []);

  if (state === "loading") {
    return <p className="text-neutral-500">Öneriler yükleniyor...</p>;
  }

  if (state === "no-profile") {
    return (
      <p className="text-neutral-600 text-sm max-w-sm text-center">
        Öneri görebilmek için önce "Profilim" sekmesinden profilinizi oluşturun.
      </p>
    );
  }

  if (state === "error" || !data) {
    return <p className="text-red-600 text-sm">Öneriler alınamadı, lütfen tekrar deneyin.</p>;
  }

  return (
    <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Card title={`Giyim — ${data.giyim.title}`}>
        <ul className="list-disc list-inside text-sm text-neutral-700 space-y-1">
          {data.giyim.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </Card>

      <Card title={`Renk Paleti — ${data.renkPaleti.title}`}>
        <div className="flex flex-wrap gap-2">
          {data.renkPaleti.colors.map((color) => (
            <span
              key={color}
              className="text-xs px-2 py-1 rounded-full bg-neutral-100 text-neutral-700"
            >
              {color}
            </span>
          ))}
        </div>
      </Card>

      <Card title="Aksesuar">
        <ul className="text-sm text-neutral-700 space-y-1">
          <li>
            <strong>Kolye:</strong> {data.aksesuar.kolye}
          </li>
          <li>
            <strong>Küpe:</strong> {data.aksesuar.kupe}
          </li>
          <li>
            <strong>Yüzük:</strong> {data.aksesuar.yuzuk}
          </li>
          <li>
            <strong>Çanta:</strong> {data.aksesuar.canta}
          </li>
          <li>
            <strong>Ayakkabı:</strong> {data.aksesuar.ayakkabi}
          </li>
          <li>
            <strong>Gözlük:</strong> {data.aksesuar.gozluk}
          </li>
          <li>
            <strong>Şapka:</strong> {data.aksesuar.sapka}
          </li>
        </ul>
      </Card>

      <Card title="Makyaj">
        <ul className="text-sm text-neutral-700 space-y-1">
          <li>
            <strong>Ruj:</strong> {data.makyaj.ruj}
          </li>
          <li>
            <strong>Oje:</strong> {data.makyaj.oje}
          </li>
          <li>
            <strong>Rimel:</strong> {data.makyaj.rimel}
          </li>
        </ul>
      </Card>
    </div>
  );
}
