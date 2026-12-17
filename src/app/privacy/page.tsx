import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" />
      <article className="container-page prose-legal max-w-3xl py-12">
        <p>
          {site.name} (“Ti-Net”, “we”) respects your privacy. This policy explains what personal information we collect
          through this website and how we use it, in line with Ghana&apos;s Data Protection Act, 2012 (Act 843).
        </p>
        <h2>What we collect</h2>
        <ul>
          <li>Service requests: your name, phone number, email (optional), location, and details of the job.</li>
          <li>Artisan applications: your name, contact details, location, trades, experience and qualifications.</li>
          <li>Messages and photos you send us by phone, WhatsApp or email.</li>
        </ul>
        <h2>How we use it</h2>
        <ul>
          <li>To respond to your request, arrange a visit and match you with an engineer.</li>
          <li>To share the job details and your contact information with the engineer assigned to your job.</li>
          <li>To assess and verify artisan applications.</li>
          <li>To follow up on the quality of our service.</li>
        </ul>
        <p>We do not sell your personal information, and we do not use it for unrelated marketing without your consent.</p>
        <h2>How long we keep it</h2>
        <p>We keep your information only as long as needed for the purposes above, or as required by law.</p>
        <h2>Your rights</h2>
        <p>
          You may ask to see, correct or delete the personal information we hold about you by contacting us at{" "}
          <a href={`mailto:${site.email}`} className="underline">{site.email}</a> or {site.phones[0].display}.
        </p>
        <h2>Changes</h2>
        <p>We may update this policy from time to time. The latest version will always be on this page.</p>
      </article>
    </>
  );
}
