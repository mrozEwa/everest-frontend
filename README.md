# Fundacja Everest

> Strona fundacji charytatywnej wspierającej dzieci z niepełnosprawnościami i ich
> rodziny. Poza częścią prezentacyjną serce projektu to **system darowizn**: wpłaty
> jednorazowe i miesięczne przez Stripe, z atrybucją na konkretnego podopiecznego,
> webhookiem potwierdzającym płatność i automatycznym podziękowaniem mailem. Treść
> (podopieczni, aktualności, turnusy) redakcja edytuje samodzielnie w headless CMS.

Zbudowana na **Next.js 16 (App Router / RSC) · React 19 · TypeScript · Tailwind v4**,
z płatnościami w **Stripe**, treścią w **Contentful** i mailami przez **Resend**.

**🔗 Demo na żywo: [everest-2026.vercel.app](https://everest-2026.vercel.app/)**

---

## Najważniejsze funkcje

- **System darowizn (Stripe Checkout)** — wpłaty **jednorazowe i miesięczne**
  (subskrypcja), kwoty predefiniowane lub własne, walidacja zakresu (5–50 000 zł) po
  stronie serwera.
- **Atrybucja na podopiecznego** — darczyńca może wskazać konkretne dziecko albo
  wesprzeć fundację ogólnie; wybór jedzie w metadanych sesji do webhooka i raportów
  Stripe.
- **Webhook z weryfikacją podpisu** — `checkout.session.completed` jest źródłem prawdy
  o wpłacie (podpis Stripe weryfikowany na surowym body), a po potwierdzeniu leci
  **automatyczne podziękowanie mailem** (Resend).
- **Treść w headless CMS (Contentful)** — podopieczni, aktualności i turnusy
  wytchnieniowe; redakcja edytuje je bez dotykania kodu i deployu, obrazy serwowane
  jako zoptymalizowany WebP.
- **Formularz kontaktowy** z wysyłką maila (Resend) oraz strony informacyjne
  (o fundacji, polityka prywatności, strona podziękowania po wpłacie).

## Stack technologiczny

| Warstwa | Wybór |
|---|---|
| Framework | Next.js 16 (App Router, React Server Components) |
| UI | React 19, Tailwind CSS v4, Radix UI, lucide-react |
| Płatności | Stripe (Checkout + webhook) |
| CMS | Contentful (Content Delivery API, rich text) |
| E-mail | Resend |
| Język | TypeScript |
| Hosting | Vercel |

## Architektura

```
Server Components (app/*)        pobierają treść z Contentfila, renderują po stronie serwera
        │
        ├─ komponenty klienckie        interaktywne fragmenty (wybór kwoty, checkout, formularze)
        ▼
Route handlers (app/api/*)       /checkout, /stripe/webhook, /contact
        │
        └─ warstwa lib/               cienkie integracje: stripe.ts, contentful.ts, email.ts
```

Kluczowe decyzje:

- **Bezpieczne degradowanie** — klient Stripe inicjalizuje się tylko, gdy jest klucz,
  więc build i strony bez płatności działają bez pełnej konfiguracji, a endpointy
  płatności zwracają czytelny błąd (503) zamiast się wywalać.
- **Walidacja po stronie serwera** — kwota, tryb i atrybucja są sprawdzane w route
  handlerze, nie zawierza się danym z klienta.
- **Jeden współdzielony klient** per integracja (Stripe, Contentful) zamiast tworzenia
  go w każdym fetcherze.

## Uruchomienie lokalne

Wymaga Node 20+.

```bash
npm install
cp .env.example .env.local   # uzupełnij klucze
npm run dev
```

Aplikacja: <http://localhost:3000>

### Zmienne środowiskowe

| Zmienna | Opis |
|---|---|
| `STRIPE_SECRET_KEY` | Klucz tajny Stripe (tryb testowy do developmentu) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Klucz publiczny Stripe |
| `STRIPE_WEBHOOK_SECRET` | Sekret webhooka (z `stripe listen` lub dashboardu) |
| `RESEND_API_KEY` | Klucz API Resend |
| `RESEND_FROM` | Adres nadawcy podziękowań |
| `CONTENTFUL_SPACE_ID` | ID przestrzeni Contentful |
| `CONTENTFUL_ACCESS_KEY` | Token Content Delivery API |
| `NEXT_PUBLIC_SITE_URL` | Publiczny URL (dla success/cancel URL Stripe) |

### Testowanie płatności lokalnie

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Sekret z komendy wpisz do `STRIPE_WEBHOOK_SECRET`, użyj [testowych kart Stripe](https://stripe.com/docs/testing).

## Wdrożenie

Hostowana na **Vercel** — push do gałęzi produkcyjnej uruchamia build i deploy.
Webhook Stripe wskazuje na `/api/stripe/webhook` (wymaga produkcyjnego
`STRIPE_WEBHOOK_SECRET`).

- **Na żywo:** <https://everest-2026.vercel.app/>
