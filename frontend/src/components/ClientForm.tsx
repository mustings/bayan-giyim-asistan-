import { useState } from "react";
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
import type { Client, ClientInput } from "../types/client";

interface ClientFormProps {
  initial?: Client;
  onSubmit: (input: ClientInput) => Promise<void>;
  onCancel: () => void;
}

const labelClass = "flex flex-col gap-1.5 text-sm text-muted";
const inputClass =
  "w-full bg-surface-2 border border-border rounded-md px-3 py-2.5 text-cream focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors";

export function ClientForm({ initial, onSubmit, onCancel }: ClientFormProps) {
  const [displayName, setDisplayName] = useState(initial?.displayName ?? "");
  const [heightCm, setHeightCm] = useState<string>(initial?.heightCm?.toString() ?? "");
  const [bodyType, setBodyType] = useState<BodyType | "">(initial?.bodyType ?? "");
  const [skinTone, setSkinTone] = useState<SkinTone | "">(initial?.skinTone ?? "");
  const [hairColor, setHairColor] = useState<HairColor | "">(initial?.hairColor ?? "");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({
        displayName,
        heightCm: heightCm ? Number(heightCm) : undefined,
        bodyType: bodyType || undefined,
        skinTone: skinTone || undefined,
        hairColor: hairColor || undefined,
        notes: notes || undefined,
      });
    } catch {
      setError("Kaydedilemedi, lütfen bilgileri kontrol edip tekrar deneyin.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm flex flex-col gap-4 bg-surface p-8 rounded-xl border border-border shadow-[0_0_50px_-20px_rgba(201,162,75,0.25)]"
    >
      <h2 className="font-display text-2xl text-cream">
        {initial ? "Müşteriyi Düzenle" : "Yeni Müşteri"}
      </h2>

      <label className={labelClass}>
        İsim
        <input
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          className={inputClass}
          required
        />
      </label>

      <label className={labelClass}>
        Boy (cm)
        <input
          type="number"
          min={100}
          max={230}
          value={heightCm}
          onChange={(e) => setHeightCm(e.target.value)}
          className={inputClass}
        />
      </label>

      <label className={labelClass}>
        Vücut Tipi
        <select value={bodyType} onChange={(e) => setBodyType(e.target.value as BodyType)} className={inputClass}>
          <option value="">Seçilmedi</option>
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
          <option value="">Seçilmedi</option>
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
          <option value="">Seçilmedi</option>
          {HAIR_COLORS.map((color) => (
            <option key={color} value={color}>
              {HAIR_COLOR_LABELS[color]}
            </option>
          ))}
        </select>
      </label>

      <label className={labelClass}>
        Notlar
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className={inputClass} rows={3} />
      </label>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 bg-gold text-ink font-medium rounded-md px-4 py-2.5 hover:bg-gold-soft transition-colors disabled:opacity-50"
        >
          {submitting ? "Kaydediliyor..." : "Kaydet"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-surface-2 border border-border text-muted rounded-md px-4 py-2.5 hover:text-cream transition-colors"
        >
          Vazgeç
        </button>
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}
    </form>
  );
}
