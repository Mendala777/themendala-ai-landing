import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Podaj imię i nazwisko.")
    .max(120, "Imię i nazwisko jest zbyt długie."),
  institution: z
    .string()
    .trim()
    .min(2, "Podaj nazwę urzędu lub instytucji.")
    .max(160, "Nazwa instytucji jest zbyt długa."),
  email: z
    .string()
    .trim()
    .email("Podaj poprawny adres e-mail.")
    .max(160, "Adres e-mail jest zbyt długi."),
  phone: z
    .string()
    .trim()
    .min(7, "Podaj numer telefonu.")
    .max(30, "Numer telefonu jest zbyt długi."),
  role: z
    .string()
    .trim()
    .min(2, "Wskaż swoją rolę lub dział.")
    .max(120, "To pole jest zbyt długie."),
  attendees: z
    .string()
    .trim()
    .min(1, "Podaj orientacyjną liczbę uczestników.")
    .max(80, "To pole jest zbyt długie."),
  message: z
    .string()
    .trim()
    .min(20, "Wiadomość powinna mieć co najmniej 20 znaków.")
    .max(1500, "Wiadomość jest zbyt długa."),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Musisz wyrazić zgodę na kontakt w sprawie szkolenia."
    })
  })
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;