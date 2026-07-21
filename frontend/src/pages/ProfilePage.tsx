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

const labelClass = "flex flex-col gap-1.5 text-sm text-muted";
const inputClass =
  "w-full bg-surface-2 border border-border rounded-md px-3 py-2.5 text-cream focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors";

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
    return <p className="text-muted">Profil yükleniyor...</p>;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm flex flex-col gap-5 bg-surface p-8 rounded-xl border border-border shadow-[0_0_50px_-20px_rgba(201,162,75,0.25)]"
    >
      <div>
        <h2 className="font-display text-2xl text-cream">Profilim</h2>
        <p className="text-xs text-muted mt-1">Size özel önerilerin temeli olacak bilgiler.</p>
      </div>

      <label className={labelClass}>
        Boy (cm)
        <input
          type="number"
          min={100}
          max={230}
          value={heightCm}
          onChange={(e) => setHeightCm(Number(e.target.value))}
          className={inputClass}
          required
        />
      </label>

      <label className={labelClass}>
        Vücut Tipi
        <select value={bodyType} onChange={(e) => setBodyType(e.target.value as BodyType)} className={inputClass}>
          {BODY_TYPES.map((type) => (
            <option key={type} value={type}>
              {BODY_TYPE_LABELS[type]}
            </option>
          ))}
        </select>
      </label>

      <label className={labelClass}>
        Cilt Tonu
        <select value={skinTone} onChange={(e) => setSkinTone(e.target.value as SkinTone)} className={inputClass}>
          {SKIN_TONES.map((tone) => (
            <option key={tone} value={tone}>
              {SKIN_TONE_LABELS[tone]}
            </option>
          ))}
        </select>
      </label>

      <label className={labelClass}>
        Saç Rengi
        <select
          value={hairColor}
          onChange={(e) => setHairColor(e.target.value as HairColor)}
          className={inputClass}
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
        className="bg-gold text-ink font-medium rounded-md px-4 py-2.5 hover:bg-gold-soft transition-colors disabled:opacity-50"
      >
        {saveState === "saving" ? "Kaydediliyor..." : "Kaydet"}
      </button>

      {saveState === "saved" && <p className="text-emerald-400 text-sm">Profil kaydedildi.</p>}
      {saveState === "error" && <p className="text-red-400 text-sm">{errorMessage}</p>}
    </form>
  );
}
