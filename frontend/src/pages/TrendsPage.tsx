import { useEffect, useState } from "react";
import { getTrendFilters, getTrends, getFavorites, addFavorite, removeFavorite } from "../services/api";
import type { TrendEntry } from "../types/trend";
import { TrendCard } from "../components/TrendCard";

export function TrendsPage() {
  const [countries, setCountries] = useState<string[]>([]);
  const [seasons, setSeasons] = useState<string[]>([]);
  const [country, setCountry] = useState<string>("");
  const [season, setSeason] = useState<string>("");
  const [trends, setTrends] = useState<TrendEntry[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTrendFilters().then((filters) => {
      setCountries(filters.countries);
      setSeasons(filters.seasons);
    });
    getFavorites().then((favorites) => setFavoriteIds(new Set(favorites.map((f) => f.id))));
  }, []);

  useEffect(() => {
    setLoading(true);
    getTrends({ country: country || undefined, season: season || undefined })
      .then(setTrends)
      .finally(() => setLoading(false));
  }, [country, season]);

  async function handleToggleFavorite(trendId: string) {
    const isFavorite = favoriteIds.has(trendId);
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (isFavorite) next.delete(trendId);
      else next.add(trendId);
      return next;
    });
    try {
      if (isFavorite) await removeFavorite(trendId);
      else await addFavorite(trendId);
    } catch {
      setFavoriteIds((prev) => {
        const next = new Set(prev);
        if (isFavorite) next.add(trendId);
        else next.delete(trendId);
        return next;
      });
    }
  }

  return (
    <div className="w-full max-w-2xl flex flex-col gap-4">
      <div className="flex gap-3">
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="bg-surface border border-border rounded-md px-3 py-2 text-sm text-cream focus:outline-none focus:border-gold"
        >
          <option value="">Tüm Ülkeler</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={season}
          onChange={(e) => setSeason(e.target.value)}
          className="bg-surface border border-border rounded-md px-3 py-2 text-sm text-cream focus:outline-none focus:border-gold"
        >
          <option value="">Tüm Sezonlar</option>
          {seasons.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="text-muted">Yükleniyor...</p>
      ) : trends.length === 0 ? (
        <p className="text-muted text-sm">Bu filtreyle eşleşen trend bulunamadı.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {trends.map((trend) => (
            <TrendCard
              key={trend.id}
              trend={trend}
              isFavorite={favoriteIds.has(trend.id)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
