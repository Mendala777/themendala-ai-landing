import { SectionHeading } from "@/components/ui/section-heading";

const agendaItems = [
  {
    time: "09:00 - 09:45",
    title: "Wprowadzenie do AI w pracy urzędu",
    description:
      "Czym AI jest w praktyce, gdzie realnie pomaga, gdzie ma ograniczenia i jak odróżniać sensowne zastosowanie od marketingowego szumu."
  },
  {
    time: "09:45 - 10:45",
    title: "Bezpieczeństwo, odpowiedzialność i dobre praktyki",
    description:
      "Jak korzystać z narzędzi AI rozsądnie, czego nie wprowadzać do modeli, jak ograniczać ryzyko i jak budować zdrowe nawyki pracy."
  },
  {
    time: "11:00 - 12:15",
    title: "Prompting i komunikacja z AI",
    description:
      "Jak formułować polecenia, by odpowiedzi były trafne, precyzyjne i użyteczne w pracy administracyjnej."
  },
  {
    time: "12:15 - 13:15",
    title: "Pisma, odpowiedzi, notatki i materiały robocze",
    description:
      "Praktyczne zastosowania AI przy redagowaniu treści, streszczeniach, analizie materiałów i przygotowywaniu wersji roboczych dokumentów."
  },
  {
    time: "14:00 - 15:00",
    title: "Use case’y dla działów i ról w urzędzie",
    description:
      "Sekretariat, kadra kierownicza, promocja, obsługa mieszkańców, jednostki organizacyjne - przykłady pracy na realnych scenariuszach."
  },
  {
    time: "15:00 - 16:00",
    title: "Warsztat praktyczny i sesja pytań",
    description:
      "Ćwiczenia, wspólne przejście przez przykłady i omówienie możliwości dopasowania narzędzi do konkretnego urzędu."
  }
];

export function AgendaSection() {
  return (
    <section aria-labelledby="agenda-title" className="section-padding pt-0">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Agenda szkolenia"
          title="Jak wygląda dzień warsztatowy"
          description="Przykładowy format jednodniowego szkolenia stacjonarnego. Program może zostać dopasowany do poziomu zaawansowania uczestników i potrzeb konkretnej jednostki."
        />

        <div className="mt-10 grid gap-4">
          {agendaItems.map((item) => (
            <article
              key={`${item.time}-${item.title}`}
              className="glass-card rounded-[1.5rem] p-6"
            >
              <div className="grid gap-4 md:grid-cols-[180px_1fr] md:gap-6">
                <div>
                  <p className="inline-flex rounded-full border border-black/10 bg-white/70 px-3 py-1 text-sm font-medium dark:border-white/10 dark:bg-white/5">
                    {item.time}
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-[color:var(--muted-foreground)]">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}