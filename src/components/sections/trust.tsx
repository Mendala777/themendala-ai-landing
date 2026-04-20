import { SectionHeading } from "@/components/ui/section-heading";

export function TrustSection() {
  return (
    <section aria-labelledby="about-title" className="section-padding pt-0">
      <div className="container-shell">
        <div className="grid gap-6 lg:grid-cols-12">
          <article className="glass-card rounded-[2rem] p-8 lg:col-span-7">
            <SectionHeading
              eyebrow="Dlaczego theMendala"
              title="Łączę perspektywę samorządową, komunikacyjną i praktyczne wykorzystanie AI"
            />
            <div className="mt-6 space-y-5 fluid-body text-[color:var(--muted-foreground)]">
              <p>
                Nazywam się Michał Mendala. Działam na styku komunikacji,
                strategii i nowoczesnych narzędzi AI. Jednocześnie rozumiem
                realia samorządu oraz codzienność instytucji publicznych.
              </p>
              <p>
                Dzięki temu nie pokazuję AI jako zabawki ani modnego dodatku.
                Pokazuję, gdzie naprawdę może pomóc, gdzie trzeba zachować
                szczególną ostrożność i jak wprowadzać nowe narzędzia w sposób
                zrozumiały dla całej organizacji.
              </p>
              <p>
                Efekt ma być prosty: mniej chaosu, więcej sensu, lepsze decyzje
                i praktyczne zastosowania możliwe do wykorzystania po szkoleniu.
              </p>
            </div>
          </article>

          <aside className="glass-card rounded-[2rem] p-8 lg:col-span-5">
            <h3 className="text-xl font-semibold">Co zyskuje urząd</h3>
            <ul className="mt-6 space-y-4 text-[color:var(--muted-foreground)]">
              <li>- uporządkowane wejście w temat AI</li>
              <li>- mniej ryzyka i przypadkowych eksperymentów</li>
              <li>- konkretne zastosowania dla pracowników</li>
              <li>- wspólny język dla kierownictwa i zespołu</li>
              <li>- praktyczne szkolenie dopasowane do realiów administracji</li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}