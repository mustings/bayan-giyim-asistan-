export interface TrendEntry {
  id: string;
  country: string;
  season: string;
  title: string;
  description: string;
  colors: string[];
  keyPieces: string[];
}

export interface TrendFilters {
  countries: string[];
  seasons: string[];
}
