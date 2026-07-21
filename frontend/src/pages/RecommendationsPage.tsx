import { useEffect, useState } from "react";
import { getRecommendations } from "../services/api";
import type { Recommendation } from "../types/recommendation";
import { RecommendationCards } from "../components/RecommendationCards";

type LoadState = "loading" | "no-profile" | "error" | "ready";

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

  return <RecommendationCards data={data} />;
}
