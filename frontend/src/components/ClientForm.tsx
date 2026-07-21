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
      className="w-full max-w-sm flex flex-col gap-4 bg-white p-6 rounded-lg shadow-sm border border-neutral-200"
    >
      <h2 className="text-xl font-semibold text-neutral-900">
        {initial ? "Müşteriyi Düzenle" : "Yeni Müşteri"}
      </h2>

      <label className="flex flex-col gap-1 text-sm text-neutral-700">
        İsim
        <input
          type="text"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          className="border border-neutral-300 rounded px-3 py-2"
          required
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-neutral-700">
        Boy (cm)
        <input
          type="number"
          min={100}
          max={230}
          value={heightCm}
          onChange={(e) => setHeightCm(e.target.value)}
          className="border border-neutral-300 rounded px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm text-neutral-700">
        Vücut Tipi
        <select
          value={bodyType}
          onChange={(e) => setBodyType(e.target.value as BodyType)}
          className="border border-neutral-300 rounded px-3 py-2"
        >
          <option value="">Seçilmedi</option>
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
          <option value="">Seçilmedi</option>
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
          <option value="">Seçilmedi</option>
          {HAIR_COLORS.map((color) => (
            <option key={color} value={color}>
              {HAIR_COLOR_LABELS[color]}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1 text-sm text-neutral-700">
        Notlar
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="border border-neutral-300 rounded px-3 py-2"
          rows={3}
        />
      </label>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 bg-neutral-900 text-white rounded px-4 py-2 disabled:opacity-50"
        >
          {submitting ? "Kaydediliyor..." : "Kaydet"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-neutral-200 text-neutral-700 rounded px-4 py-2"
        >
          Vazgeç
        </button>
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}
    </form>
  );
}
