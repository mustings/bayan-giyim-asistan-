import type { TrendEntry } from "../types/trend";

interface TrendCardProps {
  trend: TrendEntry;
  isFavorite: boolean;
  onToggleFavorite: (trendId: string) => void;
}

export function TrendCard({ trend, isFavorite, onToggleFavorite }: TrendCardProps) {
  return (
    <div className="border border-neutral-200 rounded-lg p-4 bg-white relative">
      <button
        type="button"
        onClick={() => onToggleFavorite(trend.id)}
        aria-label={isFavorite ? "Favorilerden çıkar" : "Favorilere ekle"}
        className={`absolute top-3 right-3 text-lg ${
          isFavorite ? "text-red-500" : "text-neutral-300 hover:text-neutral-400"
        }`}
      >
        {isFavorite ? "♥" : "♡"}
      </button>
      <p className="text-xs text-neutral-500 mb-1">
        {trend.country} · {trend.season}
      </p>
      <h3 className="font-semibold text-neutral-900 mb-1 pr-6">{trend.title}</h3>
      <p className="text-sm text-neutral-600 mb-2">{trend.description}</p>
      <div className="flex flex-wrap gap-1 mb-2">
        {trend.colors.map((color) => (
          <span key={color} className="text-xs px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
            {color}
          </span>
        ))}
      </div>
      <p className="text-xs text-neutral-500">{trend.keyPieces.join(", ")}</p>
    </div>
  );
}
