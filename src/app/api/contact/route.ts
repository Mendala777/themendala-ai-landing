import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/schema";
import { ContactEmail } from "@/components/emails/contact-email";
import { siteConfig } from "../../../../../site/config";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Nieprawidłowe dane formularza.",
          fields: parsed.error.flatten()
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (!resend) {
      console.error("Brak RESEND_API_KEY. Dane formularza:", data);

      return NextResponse.json({
        success: true,
        message:
          "Formularz został przyjęty. Skonfiguruj RESEND_API_KEY, aby aktywować wysyłkę e-mail."
      });
    }

    const from =
      process.env.CONTACT_FROM_EMAIL ?? "theMendala <onboarding@resend.dev>";
    const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;

    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `Nowe zapytanie o szkolenie AI - ${data.institution}`,
      react: ContactEmail(data)
    });

    if (error) {
      console.error(error);

      return NextResponse.json(
        {
          success: false,
          error: "Nie udało się wysłać wiadomości. Spróbuj ponownie."
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Dziękuję. Wiadomość została wysłana."
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Wystąpił nieoczekiwany błąd."
      },
      { status: 500 }
    );
  }
}