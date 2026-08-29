import Stripe from "stripe";

const key = process.env.STRIPE_SECRET_KEY;

/**
 * Klient Stripe (server-only). Zwraca null, gdy brak klucza —
 * dzięki temu build i strony bez płatności działają bez konfiguracji,
 * a endpointy płatności zgłaszają czytelny błąd zamiast się wywalać.
 */
export const stripe = key ? new Stripe(key) : null;

export const CURRENCY = "pln";
