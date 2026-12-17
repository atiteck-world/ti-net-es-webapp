import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms of Service" />
      <article className="container-page prose-legal max-w-3xl py-12">
        <p>These terms apply when you use this website or request a service from {site.name} (“Ti-Net”).</p>
        <h2>Our service</h2>
        <p>
          Ti-Net connects customers with vetted engineers and artisans and coordinates the work. Submitting a request
          does not commit you to any payment. A job is only confirmed when you accept a quote.
        </p>
        <h2>Quotes and pricing</h2>
        <ul>
          <li>Each job is quoted after assessment, with workmanship and materials shown separately.</li>
          <li>Materials are charged at cost. Ti-Net&apos;s fee is a fixed {site.serviceFeePercent}% of workmanship and is included in the quote.</li>
          <li>If the scope of the job changes, a revised quote will be agreed with you before extra work is done.</li>
        </ul>
        <h2>Payment</h2>
        <p>
          Payment is due on completion of the work, unless otherwise agreed. For larger jobs, the cost of materials may
          be requested in advance.
        </p>
        <h2>Your responsibilities</h2>
        <ul>
          <li>Provide accurate information about the job and safe access to the work area.</li>
          <li>Be available, or have someone available, at the agreed time.</li>
        </ul>
        <h2>Quality concerns</h2>
        <p>
          If you are not satisfied with the workmanship, contact us promptly with your reference number and we will work
          with you to put it right.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about these terms: <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.
        </p>
      </article>
    </>
  );
}
