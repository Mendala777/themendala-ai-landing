import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, ShieldCheck } from "lucide-react";
import michalPhoto from "../../../public/michal-mendala.jpg";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="section-padding relative overflow-hidden"
    >
      <div className="container-shell">
        <div className="grid gap-6 lg:grid-cols-12">
          <article className="glass-card rounded-[2rem] p-6 sm:p-8 lg:col-span-8 lg:p-10">
            <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-[color:var(--muted-foreground)]">
              <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1 dark:border-white/10 dark:bg-white/5">
                <ShieldCheck className="size-4" />
                Bezpieczne wdrażanie AI
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1 dark:border-white/10 dark:bg-white/5">
                <Building2 className="size-4" />
                Szkolenia dla urzędów i JST
              </span>
            </div>

            <h1
              id="hero-title"
              className="fluid-display max-w-4xl text-balance font-semibold"
            >
              Szkolenia AI dla urzędów, które pomagają pracować szybciej,
              mądrzej i bezpieczniej.
            </h1>

            <p className="mt-6 max-w-3xl fluid-body text-balance text-[color:var(--muted-foreground)]">
              To praktyczne warsztaty dla administracji publicznej - bez
              technologicznego żargonu, bez chaosu i bez pustych obietnic.
              Pokazuję, jak wykorzystać AI w pismach, analizach, komunikacji,
              pracy biurowej i organizacji zadań.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#kontakt"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[color:var(--primary)] px-6 font-semibold text-[color:var(--primary-foreground)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                Umów rozmowę o szkoleniu
                <ArrowRight className="ml-2 size-4" />
              </Link>

              <Link
                href="#uslugi"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/10 bg-white/70 px-6 font-semibold backdrop-blur transition-colors hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                Zobacz program warsztatów
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-black/10 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Efekt
                </p>
                <p className="mt-2 font-semibold">Mniej czasu na rutynę</p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Priorytet
                </p>
                <p className="mt-2 font-semibold">Bezpieczeństwo i odpowiedzialność</p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
                <p className="text-sm text-[color:var(--muted-foreground)]">
                  Forma
                </p>
                <p className="mt-2 font-semibold">Warsztat dopasowany do urzędu</p>
              </div>
            </div>
          </article>

          <aside className="grid gap-6 lg:col-span-4">
            <div className="glass-card relative overflow-hidden rounded-[2rem] p-5">
              <div className="relative w-full h-[400px] overflow-hidden rounded-[1.5rem]">
                <Image
                  src={michalPhoto}
                  alt="Michał Mendala - szkolenia AI dla urzędów"
                  fill
                  priority
                  placeholder="blur"
                  className="object-cover"
                  sizes="(min-width: 1024px) 28vw, 100vw"
                />
              </div>

              <div className="mt-5">
                <p className="text-sm uppercase tracking-[0.18em] text-[color:var(--muted-foreground)]">
                  Michał Mendala
                </p>
                <p className="mt-2 text-lg font-semibold">
                  theMendala - szkolenia, strategia, wdrożenia AI
                </p>
                <p className="mt-3 text-sm leading-7 text-[color:var(--muted-foreground)]">
                  Łączę perspektywę samorządową, komunikacyjną i praktyczne
                  wykorzystanie AI w codziennej pracy instytucji.
                </p>
              </div>
            </div>

            <div className="glass-card rounded-[2rem] p-5">
              <ul className="space-y-4 text-sm leading-7">
                <li className="flex gap-3">
                  <BadgeCheck className="mt-1 size-5 shrink-0" />
                  <span>Konkretne przypadki z pracy urzędu, a nie generyczne demo</span>
                </li>
                <li className="flex gap-3">
                  <BadgeCheck className="mt-1 size-5 shrink-0" />
                  <span>Język zrozumiały dla zespołów nietechnicznych</span>
                </li>
                <li className="flex gap-3">
                  <BadgeCheck className="mt-1 size-5 shrink-0" />
                  <span>Gotowe zastosowania do wdrożenia po szkoleniu</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}