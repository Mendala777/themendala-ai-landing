import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text
} from "@react-email/components";
import type { ContactFormValues } from "@/lib/schema";

type ContactEmailProps = ContactFormValues;

export function ContactEmail({
  fullName,
  institution,
  email,
  phone,
  role,
  attendees,
  message
}: ContactEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Nowe zapytanie o szkolenie AI dla urzędu</Preview>
      <Body style={body}>
        <Container style={container}>
          <Heading style={heading}>Nowe zapytanie ze strony theMendala</Heading>

          <Section style={section}>
            <Text style={label}>Imię i nazwisko</Text>
            <Text style={value}>{fullName}</Text>

            <Text style={label}>Urząd / instytucja</Text>
            <Text style={value}>{institution}</Text>

            <Text style={label}>E-mail</Text>
            <Text style={value}>{email}</Text>

            <Text style={label}>Telefon</Text>
            <Text style={value}>{phone}</Text>

            <Text style={label}>Rola / dział</Text>
            <Text style={value}>{role}</Text>

            <Text style={label}>Liczba uczestników</Text>
            <Text style={value}>{attendees}</Text>

            <Text style={label}>Wiadomość</Text>
            <Text style={messageBox}>{message}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const body = {
  backgroundColor: "#f7f7f8",
  fontFamily: "Arial, sans-serif",
  padding: "24px 0"
};

const container = {
  backgroundColor: "#ffffff",
  borderRadius: "16px",
  padding: "32px",
  maxWidth: "640px"
};

const section = {
  marginTop: "24px"
};

const heading = {
  fontSize: "24px",
  lineHeight: "1.2",
  margin: "0"
};

const label = {
  fontSize: "12px",
  color: "#6b7280",
  textTransform: "uppercase" as const,
  letterSpacing: "0.08em",
  marginBottom: "4px",
  marginTop: "18px"
};

const value = {
  fontSize: "16px",
  color: "#111827",
  margin: "0"
};

const messageBox = {
  fontSize: "16px",
  color: "#111827",
  margin: "0",
  whiteSpace: "pre-wrap" as const
};