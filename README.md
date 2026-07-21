# Bayan Giyim Asistanı

Kadın kullanıcılar için kişiselleştirilmiş stil danışmanlığı sunan, yapay zeka destekli web uygulaması.

## Amaç

Kullanıcının boy, vücut tipi, cilt tonu ve saç rengine göre; kıyafet, aksesuar (kolye, küpe,
çanta, ayakkabı, yüzük, gözlük, şapka), makyaj (ruj, oje, rimel) ve saç stili önerileri sunar.
Ülke ve mevsim bazlı moda haftası trendlerini takip eder. Bireysel kullanım yanında, stilist/
butik sahiplerinin çoklu müşteri profili yönetebildiği bir business modu da bulunur.

## Teknoloji

- Frontend: React + TypeScript + Vite + Tailwind CSS
- Backend: Node.js (Express) + TypeScript
- Veritabanı: SQLite (Node.js'in yerleşik `node:sqlite` modülü — native derleme bağımlılığı yok)
- AI: Google Gemini API (sohbet asistanı)

## Çalıştırma

### Backend

```
cd backend
npm install
cp .env.example .env   # GEMINI_API_KEY degerini girin
npm run dev             # http://localhost:3001
```

Gerekli ortam değişkenleri (`backend/.env.example` içinde açıklamalı):

| Değişken | Zorunlu | Açıklama |
|---|---|---|
| `GEMINI_API_KEY` | Sohbet özelliği için evet | Google AI Studio'dan alınan API anahtarı |
| `GEMINI_MODEL` | Hayır | Varsayılan: `gemini-2.5-flash` |
| `CORS_ORIGIN` | Hayır | Boşsa tüm originlere izin verilir. Production'da frontend adresini girin |
| `PORT` | Hayır | Varsayılan: `3001` |

### Frontend

```
cd frontend
npm install
npm run dev              # http://localhost:5173
```

Backend farklı bir adreste çalışıyorsa `VITE_API_BASE_URL` ortam değişkenini ayarlayın.

### Testler

```
cd backend
npm test
```

## Bilinen Sınırlamalar

- **Bireysel mod kimlik doğrulaması yok**: profil/favoriler tek bir örtük "yerel kullanıcı"ya bağlıdır (tek makine/tek kullanıcı kullanımı için uygundur). Business modunda gerçek e-posta/şifre girişi vardır.
- **Session süresi**: business modu oturum token'ları 7 gün geçerlidir, süre uzatma/manuel iptal (diğer cihazlardan çıkış) arayüzü yoktur.
- **Moda haftası verisi**: curated/statik örnek veri setidir, gerçek zamanlı/doğrulanmış kaynak değildir.
- **CI/CD yok**: proje yerel geliştirme için yapılandırılmıştır; dağıtım (deployment) hedefi netleşince ayrıca ele alınmalıdır.

## Geliştirme Fazları (tamamlandı)

0. Temel altyapı · 1. Backend iskeleti · 2. Frontend iskeleti · 3. Kullanıcı profili ·
4. Kural tabanlı öneri motoru · 5. AI sohbet entegrasyonu · 6. Moda haftaları/trend ekranı ·
7. Favoriler · 8. Business modu (auth, müşteri CRUD, izolasyon, öneri, arayüz) ·
9. Arayüz yenileme + production sertleştirme (hata yönetimi, loglama, rate limiting, deployment hazırlığı)
