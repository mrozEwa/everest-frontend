import Image from "next/image";

const sections = [
  {
    title: "Z troską o wszystkich członków rodziny",
    paragraphs: [
      "Turnusy wytchnieniowe to czas, kiedy osoby z niepełnosprawnością — dzieci i dorośli — mają zapewnioną indywidualną opiekę lub asystę przez 6 godzin dziennie. W tym czasie biorą udział w zajęciach dostosowanych do ich potrzeb i możliwości.",
      "Opieką otaczamy także rodzeństwo rozwijające się typowo — tak, by wszyscy czuli się zauważeni i zaopiekowani.",
    ],
    image: "/ewa1.webp",
  },
  {
    title: "Czas dla rodziców i opiekunów",
    paragraphs: [
      "Podczas gdy dzieci i podopieczni są bezpieczni i radośnie spędzają czas, dorośli mogą odpocząć. Przespacerować się w lesie, poczytać książkę w hamaku, wypić kawę bez pośpiechu — albo po prostu się zatrzymać i złapać oddech.",
      "To czas na regenerację i zadbanie o siebie — bez poczucia winy.",
    ],
    image: "/ewa2.webp",
  },
  {
    title: "Wsparcie psychologiczne",
    paragraphs: [
      "Podczas turnusów dostępne są indywidualne konsultacje psychologiczne oraz codzienne kręgi wsparcia. Zapraszamy do nich wszystkich uczestników — rodziny, wolontariuszy i osoby z niepełnosprawnością.",
      "To przestrzeń dzielenia się, słuchania i bycia wysłuchanym.",
    ],
    image: "/ewa3.webp",
  },
  {
    title: "Integracja i wspólna radość",
    paragraphs: [
      "Turnusy odbywają się w pięknych, przyjaznych miejscach blisko natury. Organizujemy wycieczki, ogniska, warsztaty, pikniki, zajęcia integracyjne, a nawet masaże dla rodziców.",
      "Chcemy, by każdy uczestnik — niezależnie od wieku i sprawności — poczuł się częścią wspierającej, życzliwej społeczności.",
    ],
    image: "/ewa4.webp",
  },
];

export default function TurnusyOverview() {
  return (
    <div className="space-y-16 lg:space-y-24">
      {sections.map((s, i) => (
        <div
          key={s.title}
          className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-12 ${
            i % 2 === 1 ? "lg:[&>figure]:order-2" : ""
          }`}
        >
          <figure className="relative aspect-[4/3] overflow-hidden rounded-xl2 shadow-lg ring-1 ring-brand-100 dark:ring-slate-800">
            <Image
              src={s.image}
              alt={s.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </figure>
          <div>
            <h3 className="font-heading text-2xl font-bold text-brand-900 dark:text-slate-100 sm:text-3xl">
              {s.title}
            </h3>
            <div className="mt-4 space-y-3">
              {s.paragraphs.map((p, j) => (
                <p key={j} className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
