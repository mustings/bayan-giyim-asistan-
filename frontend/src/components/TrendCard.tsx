import type { TrendEntry } from "../types/trend";

interface TrendCardProps {
  trend: TrendEntry;
  isFavorite: boolean;
  onToggleFavorite: (trendId: string) => void;
}

export function TrendCard({ trend, isFavorite, onToggleFavorite }: TrendCardProps) {
  return (
    <div className="border border-border rounded-xl p-5 bg-surface relative hover:border-gold/50 transition-colors">
      <button
        type="button"
        onClick={() => onToggleFavorite(trend.id)}
        aria-label={isFavorite ? "Favorilerden çıkar" : "Favorilere ekle"}
        className={`absolute top-4 right-4 text-lg ${
          isFavorite ? "text-gold" : "text-muted/40 hover:text-gold/70"
        }`}
      >
        {isFavorite ? "♥" : "♡"}
      </button>
      <p className="text-xs text-gold tracking-wide uppercase mb-1">
        {trend.country} · {trend.season}
      </p>
      <h3 className="font-display text-lg text-cream mb-1 pr-6">{trend.title}</h3>
      <p className="text-sm text-muted mb-3">{trend.description}</p>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {trend.colors.map((color) => (
          <span key={color} className="text-xs px-2.5 py-0.5 rounded-full bg-surface-2 border border-border text-cream/80">
            {color}
          </span>
        ))}
      </div>
      <p className="text-xs text-muted/80 italic">{trend.keyPieces.join(", ")}</p>
    </div>
  );
}
