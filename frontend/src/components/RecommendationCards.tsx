import type { Recommendation } from "../types/recommendation";

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-border rounded-xl p-5 bg-surface">
      <h3 className="font-display text-lg text-gold-soft mb-3">{title}</h3>
      {children}
    </div>
  );
}

export function RecommendationCards({ data }: { data: Recommendation }) {
  return (
    <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Card title={`Giyim — ${data.giyim.title}`}>
        <ul className="text-sm text-cream/90 space-y-2">
          {data.giyim.tips.map((tip) => (
            <li key={tip} className="flex gap-2">
              <span className="text-gold">·</span>
              {tip}
            </li>
          ))}
        </ul>
      </Card>

      <Card title={`Renk Paleti — ${data.renkPaleti.title}`}>
        <div className="flex flex-wrap gap-2">
          {data.renkPaleti.colors.map((color) => (
            <span
              key={color}
              className="text-xs px-3 py-1 rounded-full bg-surface-2 border border-border text-cream/90"
            >
              {color}
            </span>
          ))}
        </div>
      </Card>

      <Card title="Aksesuar">
        <ul className="text-sm text-cream/90 space-y-2">
          <li>
            <span className="text-gold-soft">Kolye:</span> {data.aksesuar.kolye}
          </li>
          <li>
            <span className="text-gold-soft">Küpe:</span> {data.aksesuar.kupe}
          </li>
          <li>
            <span className="text-gold-soft">Yüzük:</span> {data.aksesuar.yuzuk}
          </li>
          <li>
            <span className="text-gold-soft">Çanta:</span> {data.aksesuar.canta}
          </li>
          <li>
            <span className="text-gold-soft">Ayakkabı:</span> {data.aksesuar.ayakkabi}
          </li>
          <li>
            <span className="text-gold-soft">Gözlük:</span> {data.aksesuar.gozluk}
          </li>
          <li>
            <span className="text-gold-soft">Şapka:</span> {data.aksesuar.sapka}
          </li>
        </ul>
      </Card>

      <Card title="Makyaj">
        <ul className="text-sm text-cream/90 space-y-2">
          <li>
            <span className="text-gold-soft">Ruj:</span> {data.makyaj.ruj}
          </li>
          <li>
            <span className="text-gold-soft">Oje:</span> {data.makyaj.oje}
          </li>
          <li>
            <span className="text-gold-soft">Rimel:</span> {data.makyaj.rimel}
          </li>
        </ul>
      </Card>
    </div>
  );
}
