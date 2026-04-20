import { AgendaSection } from "@/components/sections/agenda";
import { AudienceSection } from "@/components/sections/audience";
import { ContactSection } from "@/components/sections/contact";
import { FaqSection } from "@/components/sections/faq";
import { HeroSection } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services";
import { TrustSection } from "@/components/sections/trust";
import { WhyNowSection } from "@/components/sections/why-now";

export default function Page() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/70 backdrop-blur-xl dark:border-white/5 dark:bg-black/20">
        <div className="container-shell flex min-h-16 items-center justify-between">
          <a href="/" className="text-base font-semibold tracking-tight">
            theMendala
          </a>

          <nav aria-label="Nawigacja główna" className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm text-[color:var(--muted-foreground)]">
              <li>
                <a href="#uslugi" className="transition hover:text-[color:var(--foreground)]">
                  Zakres
                </a>
              </li>
              <li>
                <a href="#faq" className="transition hover:text-[color:var(--foreground)]">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#kontakt" className="transition hover:text-[color:var(--foreground)]">
                  Kontakt
                </a>
              </li>
            </ul>
          </nav>

          <a
            href="#kontakt"
            className="inline-flex min-h-10 items-center rounded-full border border-black/10 bg-white/70 px-4 text-sm font-medium dark:border-white/10 dark:bg-white/5"
          >
            Zapytaj o szkolenie
          </a>
        </div>
      </header>

      <main id="main-content">
        <HeroSection />
        <WhyNowSection />
        <ServicesSection />
        <AudienceSection />
        <AgendaSection />
        <TrustSection />
        <FaqSection />
        <ContactSection />
      </main>

      <footer className="border-t border-black/5 py-10 dark:border-white/5">
        <div className="container-shell flex flex-col gap-3 text-sm text-[color:var(--muted-foreground)] md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} theMendala. Wszelkie prawa zastrzeżone.</p>
          <p>Szkolenia AI dla urzędów - Michał Mendala</p>
        </div>
      </footer>
    </>
  );
}