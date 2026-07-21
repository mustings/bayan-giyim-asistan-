import { useEffect, useState } from "react";
import { getTrendFilters, getTrends } from "../services/api";
import type { TrendEntry } from "../types/trend";

export function TrendsPage() {
  const [countries, setCountries] = useState<string[]>([]);
  const [seasons, setSeasons] = useState<string[]>([]);
  const [country, setCountry] = useState<string>("");
  const [season, setSeason] = useState<string>("");
  const [trends, setTrends] = useState<TrendEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTrendFilters().then((filters) => {
      setCountries(filters.countries);
      setSeasons(filters.seasons);
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    getTrends({ country: country || undefined, season: season || undefined })
      .then(setTrends)
      .finally(() => setLoading(false));
  }, [country, season]);

  return (
    <div className="w-full max-w-2xl flex flex-col gap-4">
      <div className="flex gap-3">
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="border border-neutral-300 rounded px-3 py-2 text-sm"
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
          className="border border-neutral-300 rounded px-3 py-2 text-sm"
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
        <p className="text-neutral-500">Yükleniyor...</p>
      ) : trends.length === 0 ? (
        <p className="text-neutral-500 text-sm">Bu filtreyle eşleşen trend bulunamadı.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {trends.map((trend) => (
            <div key={trend.id} className="border border-neutral-200 rounded-lg p-4 bg-white">
              <p className="text-xs text-neutral-500 mb-1">
                {trend.country} · {trend.season}
              </p>
              <h3 className="font-semibold text-neutral-900 mb-1">{trend.title}</h3>
              <p className="text-sm text-neutral-600 mb-2">{trend.description}</p>
              <div className="flex flex-wrap gap-1 mb-2">
                {trend.colors.map((color) => (
                  <span
                    key={color}
                    className="text-xs px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700"
                  >
                    {color}
                  </span>
                ))}
              </div>
              <p className="text-xs text-neutral-500">{trend.keyPieces.join(", ")}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
