import { useEffect, useState } from "react";
import { getFavorites, removeFavorite } from "../services/api";
import type { TrendEntry } from "../types/trend";
import { TrendCard } from "../components/TrendCard";

export function FavoritesPage() {
  const [favorites, setFavorites] = useState<TrendEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFavorites()
      .then(setFavorites)
      .finally(() => setLoading(false));
  }, []);

  async function handleToggleFavorite(trendId: string) {
    setFavorites((prev) => prev.filter((f) => f.id !== trendId));
    try {
      await removeFavorite(trendId);
    } catch {
      getFavorites().then(setFavorites);
    }
  }

  if (loading) {
    return <p className="text-neutral-500">Yükleniyor...</p>;
  }

  if (favorites.length === 0) {
    return (
      <p className="text-neutral-600 text-sm max-w-sm text-center">
        Henüz favori trend eklemediniz. "Trendler" sekmesinden kalp ikonuna tıklayarak
        ekleyebilirsiniz.
      </p>
    );
  }

  return (
    <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">
      {favorites.map((trend) => (
        <TrendCard key={trend.id} trend={trend} isFavorite onToggleFavorite={handleToggleFavorite} />
      ))}
    </div>
  );
}
