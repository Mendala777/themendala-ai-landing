import { SectionHeading } from "@/components/ui/section-heading";

const reasons = [
  {
    title: "AI przestaje być ciekawostką, a staje się narzędziem pracy",
    description:
      "Coraz więcej pracowników testuje narzędzia AI samodzielnie. Bez wspólnego podejścia urząd ryzykuje chaos, różne standardy pracy i błędy wynikające z braku zasad."
  },
  {
    title: "Potrzebna jest równowaga między innowacją a odpowiedzialnością",
    description:
      "W administracji nie wystarczy działać szybko. Trzeba działać rozsądnie, bezpiecznie i w sposób zrozumiały dla całej organizacji - od kierownictwa po pracowników operacyjnych."
  },
  {
    title: "Szkolenie pozwala wejść w temat w sposób uporządkowany",
    description:
      "Zamiast przypadkowych eksperymentów z narzędziami, urząd dostaje wspólny język, podstawy dobrych praktyk i realne zastosowania dopasowane do codziennej pracy."
  }
];

export function WhyNowSection() {
  return (
    <section aria-labelledby="why-now-title" className="section-padding pt-0">
      <div className="container-shell">
        <div className="grid gap-6 lg:grid-cols-12">
          <article className="glass-card rounded-[2rem] p-8 lg:col-span-5">
            <SectionHeading
              eyebrow="Dlaczego teraz"
              title="Największym ryzykiem nie jest samo AI. Jest nim wdrażanie AI bez zasad."
              description="W wielu organizacjach temat już wszedł do codziennej pracy, tylko często dzieje się to oddolnie i bez wspólnych ram. Szkolenie pomaga przejąć nad tym kontrolę."
            />
          </article>

          <div className="grid gap-5 lg:col-span-7">
            {reasons.map((reason) => (
              <article
                key={reason.title}
                className="glass-card rounded-[1.75rem] p-6"
              >
                <h3 className="text-xl font-semibold">{reason.title}</h3>
                <p className="mt-4 text-[color:var(--muted-foreground)]">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}