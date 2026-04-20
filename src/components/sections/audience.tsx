import { SectionHeading } from "@/components/ui/section-heading";

const audience = [
  {
    title: "Dla burmistrza / wójta / prezydenta",
    description:
      "Jeśli zależy Ci na nowoczesnym urzędzie, sprawniejszym zespole i uporządkowanym wejściu w AI, to szkolenie daje bezpieczny punkt startu bez niepotrzebnego chaosu."
  },
  {
    title: "Dla sekretarza urzędu",
    description:
      "To praktyczne narzędzie do uporządkowania sposobu korzystania z AI w urzędzie - z naciskiem na organizację pracy, procedury, dobre praktyki i jakość działania zespołu."
  },
  {
    title: "Dla kierowników referatów i działów",
    description:
      "Szkolenie pokazuje, jak odciążyć zespół w zadaniach powtarzalnych, przygotowywaniu materiałów, komunikacji i pracy na dużej ilości informacji."
  },
  {
    title: "Dla działu IT / cyfryzacji",
    description:
      "Warsztat pomaga zbudować wspólne ramy działania dla całego urzędu i ułatwia rozmowę o bezpiecznym, rozsądnym wdrażaniu AI na poziomie organizacyjnym."
  }
];

export function AudienceSection() {
  return (
    <section aria-labelledby="audience-title" className="section-padding pt-0">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Dla kogo"
          title="To szkolenie jest dla osób, które odpowiadają za jakość, sprawność i kierunek działania urzędu"
          description="Różne role patrzą na AI inaczej. Dlatego komunikat musi trafiać zarówno do kierownictwa, jak i do osób, które będą z tych narzędzi korzystać na co dzień."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {audience.map((item) => (
            <article key={item.title} className="glass-card rounded-[1.75rem] p-6">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-4 text-[color:var(--muted-foreground)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}