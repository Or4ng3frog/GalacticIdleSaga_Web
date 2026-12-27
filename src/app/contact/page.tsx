import type { Metadata } from "next";
import Link from "next/link";
import { H, LegalPage, Mail, Operator, Phone } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Contact — Galactic Idle Saga",
  description: "Get in touch about Galactic Idle Saga.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <LegalPage title="Contact">
      <p>
        Questions, feedback or press enquiries about Galactic Idle Saga are
        welcome. You can write in English or German.
      </p>
      <p>
        Email: <Mail />
        <br />
        Phone: <Phone />
      </p>
      <Operator />
      <H>Want to know when you can play?</H>
      <p>
        <Link href="/#updates" className="text-cyan underline underline-offset-2 hover:text-cyan-strong">
          Join the waitlist
        </Link>{" "}
        and we will email you.
      </p>
    </LegalPage>
  );
}
