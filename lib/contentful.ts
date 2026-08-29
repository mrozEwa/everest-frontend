import { createClient } from "contentful";
import type { Document } from "@contentful/rich-text-types";

/**
 * Jeden współdzielony klient Contentful (Content Delivery API).
 * Wcześniej każdy fetcher tworzył własnego klienta — tu jest jeden.
 */
const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID ?? "",
  accessToken:
    process.env.CONTENTFUL_ACCESS_KEY ??
    process.env.CONTENTFUL_DELIVERY_TOKEN ??
    "",
});

/** Zwraca zoptymalizowany (WebP) URL assetu Contentful albo null. */
export function assetUrl(
  asset: unknown,
  opts?: { w?: number; h?: number; q?: number; focus?: string }
): string | null {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const url = (asset as any)?.fields?.file?.url as string | undefined;
  if (!url) return null;
  const params = new URLSearchParams({ fm: "webp", q: String(opts?.q ?? 75) });
  if (opts?.w) params.set("w", String(opts.w));
  if (opts?.h) params.set("h", String(opts.h));
  params.set("fit", "fill");
  // Ogniskowanie kadru (np. "faces" — nie ucina głów przy przycinaniu).
  if (opts?.focus) params.set("f", opts.focus);
  return `https:${url}?${params.toString()}`;
}

/** Surowy (nieoptymalizowany) URL assetu — np. do PDF. */
export function fileUrl(asset: unknown): string | null {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const url = (asset as any)?.fields?.file?.url as string | undefined;
  return url ? `https:${url}` : null;
}

// ---- Typy domenowe (czyste, bez zależności od typów Contentfula) ----

export type Protege = {
  id: string;
  slug: string;
  name: string;
  surname: string;
  description: Document | null;
  descriptionText: string;
  image: string | null;
};

/** Slug z polskimi znakami → ASCII, np. "Julia Ruszczyk" → "julia-ruszczyk". */
export function slugifyPL(text: string): string {
  const map: Record<string, string> = {
    ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z",
  };
  return text
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (c) => map[c] ?? c)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Wyciąga czysty tekst z dokumentu rich-text (np. do skróconych opisów). */
export function plainText(doc: Document | null | undefined): string {
  if (!doc) return "";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const walk = (node: any): string => {
    if (typeof node?.value === "string") return node.value;
    if (Array.isArray(node?.content))
      return node.content.map(walk).join(node.nodeType === "document" ? "\n" : "");
    return "";
  };
  return walk(doc).replace(/\n{2,}/g, "\n").trim();
}

export type NewsItem = {
  id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  image: string | null;
  videoUrl: string | null;
  body: Document | null;
  gallery: string[];
};

export type ContentBlock = { title: string; body: Document };
export type Report = { name: string; url: string | null };
export type SliderImage = { id: string; name: string; image: string | null };

// ---- Fetchery ----
// Wszystkie wpisy przychodzą jako `any` z SDK i są mapowane na typy powyżej.
/* eslint-disable @typescript-eslint/no-explicit-any */

export async function getContentBlocks(): Promise<ContentBlock[]> {
  const res = await client.getEntries({ content_type: "content" });
  return res.items.map((i: any) => ({
    title: i.fields.title ?? "",
    body: i.fields.tresc,
  }));
}

export async function getContentByTitle(
  title: string
): Promise<ContentBlock | null> {
  const res = await client.getEntries({
    content_type: "content",
    "fields.title": title,
    limit: 1,
  } as any);
  const i: any = res.items[0];
  return i ? { title: i.fields.title, body: i.fields.tresc } : null;
}

function mapProtege(i: any): Protege {
  return {
    id: i.sys.id,
    slug: "", // uzupełniane w getProteges (z obsługą kolizji)
    name: i.fields.name ?? "",
    surname: i.fields.surname ?? "",
    description: i.fields.description ?? null,
    descriptionText: plainText(i.fields.description),
    image: assetUrl(i.fields.image, { w: 600, h: 800, focus: "faces" }),
  };
}

export async function getProteges(): Promise<Protege[]> {
  // Kolejność jak w oryginale: najpierw nowsi (createdAt >= 2024-01-01)
  // od najnowszych, potem starsi (createdAt <= 2024-01-31) od najstarszych.
  const [recent, older] = await Promise.all([
    client.getEntries({
      content_type: "podopieczny",
      order: ["-sys.createdAt"],
      "sys.createdAt[gte]": "2024-01-01T00:00:00Z",
      limit: 1000,
    } as any),
    client.getEntries({
      content_type: "podopieczny",
      order: ["sys.createdAt"],
      "sys.createdAt[lte]": "2024-01-31T23:59:59Z",
      limit: 1000,
    } as any),
  ]);

  const list = [...recent.items, ...older.items].map(mapProtege);

  // Unikalne slugi: przy kolizji imię+nazwisko dokładamy krótki sufiks id.
  const seen = new Set<string>();
  for (const p of list) {
    let slug = slugifyPL(`${p.name} ${p.surname}`) || p.id.toLowerCase();
    if (seen.has(slug)) slug = `${slug}-${p.id.slice(0, 4).toLowerCase()}`;
    seen.add(slug);
    p.slug = slug;
  }
  return list;
}

export async function getProtegeBySlug(slug: string): Promise<Protege | null> {
  const all = await getProteges();
  const target = decodeURIComponent(slug);
  return all.find((p) => p.slug === target) ?? null;
}

export async function getProtegesCount(): Promise<number> {
  const res = await client.getEntries({
    content_type: "podopieczny",
    limit: 0,
  });
  return res.total;
}

export async function getNews(): Promise<NewsItem[]> {
  const res = await client.getEntries({
    content_type: "aktualnosci",
    order: ["-fields.data"] as any,
    include: 2,
  });
  return res.items.map(mapNews);
}

export async function getNewsBySlug(slug: string): Promise<NewsItem | null> {
  const res = await client.getEntries({
    content_type: "aktualnosci",
    "fields.slug": decodeURIComponent(slug),
    include: 2,
    limit: 1,
  } as any);
  return res.items[0] ? mapNews(res.items[0]) : null;
}

function mapNews(i: any): NewsItem {
  return {
    id: i.sys.id,
    title: i.fields.tytul ?? "",
    slug: i.fields.slug ?? "",
    date: i.fields.data ?? i.sys.createdAt,
    excerpt: i.fields.opis ?? "",
    image: assetUrl(i.fields.image, { w: 800, h: 600 }),
    videoUrl: i.fields.videoUrl ?? null,
    body: i.fields.tresc ?? null,
    gallery: Array.isArray(i.fields.gallery)
      ? i.fields.gallery
          .map((a: any) => assetUrl(a, { w: 1200 }))
          .filter(Boolean)
      : [],
  };
}

export async function getPolityka(): Promise<ContentBlock | null> {
  const res = await client.getEntries({
    content_type: "politykaPrywatnosci",
    limit: 1,
  });
  const i: any = res.items[0];
  return i ? { title: i.fields.tytul ?? "", body: i.fields.tresc } : null;
}

export async function getReports(): Promise<Report[]> {
  const res = await client.getEntries({ content_type: "sprawozdania" });
  return res.items.map((i: any) => ({
    name: i.fields.name ?? "",
    url: fileUrl(i.fields.dokument),
  }));
}

export async function getStatus(): Promise<{ name: string; url: string | null } | null> {
  const res = await client.getEntries({ content_type: "status", limit: 1 });
  const i: any = res.items[0];
  return i ? { name: i.fields.name ?? "", url: fileUrl(i.fields.document) } : null;
}

export async function getSliderImages(): Promise<SliderImage[]> {
  const res = await client.getEntries({ content_type: "slider" });
  return res.items.map((i: any) => ({
    id: i.sys.id,
    name: i.fields.name ?? "",
    image: assetUrl(i.fields.image, { w: 1200 }),
  }));
}
