import { useEffect, useState } from "react";
import { getProfile, saveProfile, ProfileValidationError } from "../services/api";
import {
  BODY_TYPES,
  SKIN_TONES,
  HAIR_COLORS,
  BODY_TYPE_LABELS,
  SKIN_TONE_LABELS,
  HAIR_COLOR_LABELS,
  type BodyType,
  type SkinTone,
  type HairColor,
} from "../types/profile";

type SaveState = "idle" | "saving" | "saved" | "error";

export function ProfilePage() {
  const [loading, setLoading] = useState(true);
  const [heightCm, setHeightCm] = useState(165);
  const [bodyType, setBodyType] = useState<BodyType>(BODY_TYPES[0]);
  const [skinTone, setSkinTone] = useState<SkinTone>(SKIN_TONES[0]);
  const [hairColor, setHairColor] = useState<HairColor>(HAIR_COLORS[0]);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    getProfile()
      .then((profile) => {
        if (profile) {
          setHeightCm(profile.heightCm);
          setBodyType(profile.bodyType);
          setSkinTone(profile.skinTone);
          setHairColor(profile.hairColor);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaveState("saving");
    setErrorMessage(null);
    try {
      await saveProfile({ heightCm, bodyType, skinTone, hairColor });
      setSaveState("saved");
    } catch (err) {
      setSaveState("error");
      setErrorMessage(
        err instanceof ProfileValidationError ? err.message : "Bir hata oluştu, lütfen tekrar deneyin."
      );
    }
  }

  if (loading) {
    return <p className="text-neutral-500">Profil yükleniyor...</p>;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm flex flex-col gap-4 bg-white p-6 rounded-lg shadow-sm border border-neutral-200"
    >
      <h2 className="text-xl font-semibold text-neutral-900">Profilim</h2>

      <label className="flex flex-col gap-1 text-sm text-neutral-700">
        Boy (cm)
        <input
          type="number"
          min={100}
          max={230}
          value={heightCm}
          onChange={(e) => setHeightCm(Number(e.target.value))}
          className="border border-neutral-300 rounded px-3 py-2"
          required
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-neutral-700">
        Vücut Tipi
        <select
          value={bodyType}
          onChange={(e) => setBodyType(e.target.value as BodyType)}
          className="border border-neutral-300 rounded px-3 py-2"
        >
          {BODY_TYPES.map((type) => (
            <option key={type} value={type}>
              {BODY_TYPE_LABELS[type]}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 text-sm text-neutral-700">
        Cilt Tonu
        <select
          value={skinTone}
          onChange={(e) => setSkinTone(e.target.value as SkinTone)}
          className="border border-neutral-300 rounded px-3 py-2"
        >
          {SKIN_TONES.map((tone) => (
            <option key={tone} value={tone}>
              {SKIN_TONE_LABELS[tone]}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 text-sm text-neutral-700">
        Saç Rengi
        <select
          value={hairColor}
          onChange={(e) => setHairColor(e.target.value as HairColor)}
          className="border border-neutral-300 rounded px-3 py-2"
        >
          {HAIR_COLORS.map((color) => (
            <option key={color} value={color}>
              {HAIR_COLOR_LABELS[color]}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        disabled={saveState === "saving"}
        className="bg-neutral-900 text-white rounded px-4 py-2 disabled:opacity-50"
      >
        {saveState === "saving" ? "Kaydediliyor..." : "Kaydet"}
      </button>

      {saveState === "saved" && (
        <p className="text-green-600 text-sm">Profil kaydedildi.</p>
      )}
      {saveState === "error" && (
        <p className="text-red-600 text-sm">{errorMessage}</p>
      )}
    </form>
  );
}
