"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import {
  contactFormSchema,
  type ContactFormValues
} from "@/lib/schema";
import { SectionHeading } from "@/components/ui/section-heading";

export function ContactSection() {
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      institution: "",
      email: "",
      phone: "",
      role: "",
      attendees: "",
      message: "",
      consent: false
    },
    mode: "onBlur"
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerMessage(null);
    setServerError(null);

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(values)
    });

    const result = (await response.json()) as {
      success: boolean;
      message?: string;
      error?: string;
    };

    if (!response.ok || !result.success) {
      setServerError(result.error ?? "Nie udało się wysłać formularza.");
      return;
    }

    setServerMessage(result.message ?? "Dziękuję. Wiadomość została wysłana.");
    reset();
  };

  return (
    <section
      id="kontakt"
      aria-labelledby="contact-title"
      className="section-padding pt-0"
    >
      <div className="container-shell">
        <div className="grid gap-6 lg:grid-cols-12">
          <article className="glass-card rounded-[2rem] p-8 lg:col-span-5">
            <SectionHeading
              eyebrow="Kontakt"
              title="Chcesz sprawdzić, czy to szkolenie pasuje do Twojego urzędu?"
              description="Napisz krótko, czego potrzebujecie, dla jakiej grupy planowane jest szkolenie i jaki efekt chcecie osiągnąć. Odpowiem z konkretną propozycją formatu."
            />

            <div className="mt-8 rounded-[1.5rem] border border-black/10 bg-white/60 p-5 text-sm dark:border-white/10 dark:bg-white/5">
              <p className="font-semibold">Najczęściej pytają o:</p>
              <ul className="mt-4 space-y-2 text-[color:var(--muted-foreground)]">
                <li>- szkolenie dla całego urzędu</li>
                <li>- warsztat dla kadry kierowniczej</li>
                <li>- zajęcia dla konkretnego działu lub referatu</li>
                <li>- pilotażowe wejście w temat AI w jednostce</li>
              </ul>
            </div>

            <div className="mt-8 space-y-4 text-sm text-[color:var(--muted-foreground)]">
              <p>
                <strong className="text-[color:var(--foreground)]">E-mail:</strong>{" "}
                kontakt@themendala.pl
              </p>
              <p>
                <strong className="text-[color:var(--foreground)]">Marka:</strong>{" "}
                theMendala
              </p>
              <p>
                <strong className="text-[color:var(--foreground)]">Prowadzący:</strong>{" "}
                Michał Mendala
              </p>
            </div>
          </article>

          <article className="glass-card rounded-[2rem] p-8 lg:col-span-7">
            <form
              className="grid gap-5"
              noValidate
              onSubmit={handleSubmit(onSubmit)}
              aria-describedby="contact-form-help"
            >
              <p id="contact-form-help" className="text-sm text-[color:var(--muted-foreground)]">
                Im dokładniejszy opis potrzeb, tym szybciej przygotuję sensowną propozycję szkolenia lub rozmowy wstępnej.
              </p>

              <div className="grid gap-5 md:grid-cols-2">
                <FormField id="fullName" label="Imię i nazwisko" error={errors.fullName?.message}>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    aria-invalid={errors.fullName ? "true" : "false"}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    {...register("fullName")}
                    className={inputClassName}
                  />
                </FormField>

                <FormField id="institution" label="Urząd / instytucja" error={errors.institution?.message}>
                  <input
                    id="institution"
                    type="text"
                    autoComplete="organization"
                    aria-invalid={errors.institution ? "true" : "false"}
                    aria-describedby={errors.institution ? "institution-error" : undefined}
                    {...register("institution")}
                    className={inputClassName}
                  />
                </FormField>

                <FormField id="email" label="Adres e-mail" error={errors.email?.message}>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={errors.email ? "true" : "false"}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    {...register("email")}
                    className={inputClassName}
                  />
                </FormField>

                <FormField id="phone" label="Telefon" error={errors.phone?.message}>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    aria-invalid={errors.phone ? "true" : "false"}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    {...register("phone")}
                    className={inputClassName}
                  />
                </FormField>

                <FormField id="role" label="Stanowisko / dział" error={errors.role?.message}>
                  <input
                    id="role"
                    type="text"
                    aria-invalid={errors.role ? "true" : "false"}
                    aria-describedby={errors.role ? "role-error" : undefined}
                    {...register("role")}
                    className={inputClassName}
                  />
                </FormField>

                <FormField id="attendees" label="Liczba uczestników" error={errors.attendees?.message}>
                  <input
                    id="attendees"
                    type="text"
                    aria-invalid={errors.attendees ? "true" : "false"}
                    aria-describedby={errors.attendees ? "attendees-error" : undefined}
                    {...register("attendees")}
                    className={inputClassName}
                  />
                </FormField>
              </div>

              <FormField id="message" label="Opisz potrzeby szkoleniowe" error={errors.message?.message}>
                <textarea
                  id="message"
                  rows={6}
                  aria-invalid={errors.message ? "true" : "false"}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  {...register("message")}
                  className={inputClassName}
                />
              </FormField>

              <div>
                <label className="flex items-start gap-3 text-sm leading-6">
                  <input
                    type="checkbox"
                    aria-invalid={errors.consent ? "true" : "false"}
                    aria-describedby={errors.consent ? "consent-error" : undefined}
                    {...register("consent")}
                    className="mt-1 size-4 rounded border-black/20"
                  />
                  <span>
                    Wyrażam zgodę na kontakt w sprawie zapytania dotyczącego szkolenia AI.
                  </span>
                </label>
                {errors.consent?.message ? (
                  <p id="consent-error" className="mt-2 text-sm text-red-600">
                    {errors.consent.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[color:var(--primary)] px-6 font-semibold text-[color:var(--primary-foreground)] transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? "Wysyłanie..." : "Wyślij zapytanie"}
                  <Send className="ml-2 size-4" />
                </button>

                {serverMessage ? (
                  <p className="text-sm text-emerald-700 dark:text-emerald-400" role="status">
                    {serverMessage}
                  </p>
                ) : null}

                {serverError ? (
                  <p className="text-sm text-red-600" role="alert">
                    {serverError}
                  </p>
                ) : null}
              </div>
            </form>
          </article>
        </div>
      </div>
    </section>
  );
}

const inputClassName =
  "min-h-12 w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-base outline-none transition focus:border-[color:var(--ring)] focus:ring-4 focus:ring-[color:var(--ring)]/15 dark:border-white/10 dark:bg-white/5";

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
};

function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}