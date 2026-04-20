import { SectionHeading } from "@/components/ui/section-heading";

const faqItems = [
  {
    question: "Czy szkolenie jest przeznaczone dla osób nietechnicznych?",
    answer:
      "Tak. Program został zaprojektowany z myślą o pracownikach urzędów, kadrze kierowniczej i osobach administracyjnych - również bez zaplecza technicznego."
  },
  {
    question: "Czy podczas szkolenia omawiane są kwestie bezpieczeństwa?",
    answer:
      "Tak. Bezpieczeństwo i odpowiedzialne korzystanie z AI to jeden z kluczowych modułów szkolenia. Uczestnicy uczą się, czego nie wprowadzać do narzędzi AI i jak ograniczać ryzyko."
  },
  {
    question: "Czy program może zostać dopasowany do konkretnego urzędu?",
    answer:
      "Tak. Zakres warsztatów może zostać dopasowany do rodzaju jednostki, działów, poziomu zaawansowania uczestników i celu szkolenia."
  },
  {
    question: "Czy szkolenie obejmuje ćwiczenia praktyczne?",
    answer:
      "Tak. Nacisk jest położony na praktykę, scenariusze użycia i ćwiczenia możliwe do przełożenia na codzienną pracę."
  },
  {
    question: "Czy można zacząć od pilotażowego szkolenia?",
    answer:
      "Tak. To bardzo rozsądna forma wejścia w temat - pozwala sprawdzić potrzeby zespołu, zebrać wnioski i zaplanować dalsze działania."
  }
];

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-padding pt-0">
      <div className="container-shell">
        <SectionHeading
          eyebrow="FAQ"
          title="Najczęstsze pytania przed zamówieniem szkolenia"
        />

        <div className="mt-10 grid gap-4">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="glass-card rounded-[1.5rem] p-6 open:bg-white/80 dark:open:bg-white/6"
            >
              <summary className="cursor-pointer list-none font-semibold">
                {item.question}
              </summary>
              <p className="mt-4 text-[color:var(--muted-foreground)]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}