import type { BodyType, SkinTone, HairColor } from "./profile";

export interface Client {
  id: number;
  displayName: string;
  heightCm: number | null;
  bodyType: BodyType | null;
  skinTone: SkinTone | null;
  hairColor: HairColor | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ClientInput {
  displayName: string;
  heightCm?: number;
  bodyType?: BodyType;
  skinTone?: SkinTone;
  hairColor?: HairColor;
  notes?: string;
}
