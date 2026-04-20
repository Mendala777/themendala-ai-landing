"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  FileText,
  MessagesSquare,
  Shield,
  Sparkles,
  Workflow
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const services = [
  {
    icon: FileText,
    title: "AI w redagowaniu pism i odpowiedzi",
    description:
      "Tworzenie projektów odpowiedzi, upraszczanie języka, korekta tonu formalnego i szybsza praca nad dokumentami."
  },
  {
    icon: Workflow,
    title: "AI w zadaniach powtarzalnych",
    description:
      "Porządkowanie informacji, streszczenia, notatki, checklisty, briefy i wsparcie codziennej organizacji pracy."
  },
  {
    icon: MessagesSquare,
    title: "Komunikacja i obsługa mieszkańców",
    description:
      "Lepsza praca przy korespondencji, FAQ, materiałach informacyjnych i odpowiedziach na częste pytania."
  },
  {
    icon: BrainCircuit,
    title: "Prompting dla urzędników",
    description:
      "Jak zadawać dobre polecenia, aby odpowiedzi AI były użyteczne, precyzyjne i zgodne z kontekstem urzędu."
  },
  {
    icon: Shield,
    title: "Bezpieczeństwo i odpowiedzialne użycie",
    description:
      "Czego nie wolno wrzucać do narzędzi AI, jak ograniczać ryzyko i jak ustawić zdrowe zasady pracy z modelami."
  },
  {
    icon: Sparkles,
    title: "Use case’y dla konkretnych działów",
    description:
      "Sekretariaty, promocja, obsługa mieszkańców, jednostki organizacyjne i kadra kierownicza - praktyka zamiast teorii."
  }
];

export function ServicesSection() {
  return (
    <section id="uslugi" aria-labelledby="services-title" className="section-padding">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Zakres szkolenia"
          title="Program warsztatów oparty na sytuacjach, które naprawdę pojawiają się w urzędzie"
          description="To nie jest pokaz slajdów o AI. To szkolenie, które porządkuje myślenie o narzędziach, bezpieczeństwie i konkretnych zastosowaniach w administracji."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.04, duration: 0.35 }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-[1.75rem] p-6"
              >
                <div className="mb-5 inline-flex rounded-2xl border border-black/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/5">
                  <Icon className="size-6" />
                </div>

                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="mt-4 text-[color:var(--muted-foreground)]">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}