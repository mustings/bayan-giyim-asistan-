import { FASHION_TRENDS } from "../data/fashionTrends";
import type { Country, Season, TrendEntry } from "../types/trend";

export interface TrendFilter {
  country?: Country;
  season?: Season;
}

export function filterTrends(trends: TrendEntry[], filter: TrendFilter): TrendEntry[] {
  return trends.filter((trend) => {
    if (filter.country && trend.country !== filter.country) return false;
    if (filter.season && trend.season !== filter.season) return false;
    return true;
  });
}

export function getTrends(filter: TrendFilter): TrendEntry[] {
  return filterTrends(FASHION_TRENDS, filter);
}
