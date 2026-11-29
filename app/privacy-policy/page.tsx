import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Stress Free Move Limited",
  description:
    "How Stress Free Move Limited collects, uses, and protects your personal information when you request a removal quote or use our services.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Header />

      <section className="bg-[#0C1726] text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 sm:w-12 h-[2px] bg-[#C7A567]" />
            <span className="text-[#C7A567] text-xs sm:text-sm font-bold tracking-widest uppercase">
              Legal Information
            </span>
            <div className="w-8 sm:w-12 h-[2px] bg-[#C7A567]" />
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/75 max-w-2xl mx-auto">
            Your privacy matters to us. This policy explains how Stress Free Move Limited handles and protects your personal data.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 flex-1">
        <div className="max-w-3xl mx-auto space-y-8 text-[#334155] leading-relaxed text-sm sm:text-base">
          <p className="text-xs sm:text-sm text-[#64748B] border-b border-gray-200 pb-4">
            <strong>Last updated:</strong> November 2026 &bull; <strong>Data Controller:</strong> Stress Free Move Limited
          </p>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">1. Who We Are (Data Controller)</h2>
            <p>
              <strong>Stress Free Move Limited</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is the data
              controller responsible for your personal data.
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>Address:</strong> 66 Stanley Road, Croydon, United Kingdom, CR0 3QA</li>
              <li>
                <strong>Email:</strong>{" "}
                <a href="mailto:contact@stressfreemoveltd.co.uk" className="text-[#99773D] font-semibold hover:underline">
                  contact@stressfreemoveltd.co.uk
                </a>
              </li>
              <li>
                <strong>Telephone:</strong>{" "}
                <a href="tel:+442088584684" className="text-[#99773D] font-semibold hover:underline">
                  020 8858 4684
                </a>
              </li>
              <li><strong>Website:</strong> https://stressfreemoveltd.co.uk</li>
            </ul>
            <p className="mt-2">
              We handle your personal data in accordance with the <strong>UK General Data Protection Regulation (UK GDPR)</strong>,
              the <strong>Data Protection Act 2018</strong>, and the{" "}
              <strong>Privacy and Electronic Communications Regulations (PECR)</strong>.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">2. Personal Data We Collect</h2>
            <p className="mb-2">Depending on how you interact with us, we may collect:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Identity &amp; Contact Data:</strong> Full name, email address, and telephone/mobile number.
              </li>
              <li>
                <strong>Move &amp; Property Data:</strong> Collection and delivery addresses/postcodes, property type and size,
                floor/access/parking details, preferred moving dates, inventory notes, and requested services.
              </li>
              <li>
                <strong>Communication Records:</strong> Messages sent via our website quote or contact forms, email, phone calls,
                or WhatsApp.
              </li>
              <li>
                <strong>Billing &amp; Transaction Data:</strong> Invoices, payment records, and booking confirmations (we do not
                store full payment card details on our website servers).
              </li>
              <li>
                <strong>Technical Data:</strong> IP address (including for form rate-limiting and spam protection), browser type,
                device information, and basic usage data when you visit our website.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">3. How We Use Your Data &amp; Lawful Bases</h2>
            <p className="mb-2">We only use your personal data where the law allows us to:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Preparing Quotes &amp; Fulfilling Bookings (Contract / Pre-Contract Steps):</strong> To calculate your
                quote, arrange surveys, schedule crews and vehicles, and deliver removals, packing, storage, or cleaning services.
              </li>
              <li>
                <strong>Customer Support &amp; Communication (Legitimate Interests / Contract):</strong> To respond to enquiries,
                send booking confirmations, and provide moving-day updates.
              </li>
              <li>
                <strong>Security &amp; Fraud Prevention (Legitimate Interests):</strong> To protect our website forms from spam
                and abuse.
              </li>
              <li>
                <strong>Legal &amp; Tax Compliance (Legal Obligation):</strong> To maintain accounting, tax, and insurance records
                as required by UK law.
              </li>
              <li>
                <strong>Marketing (Consent):</strong> Only where you have explicitly opted in to receive updates or offers; you may
                withdraw consent at any time.
              </li>
            </ul>
            <p className="mt-2">
              We <strong>never</strong> sell, rent, or trade your personal data to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">4. Who We Share Your Data With</h2>
            <p className="mb-2">We may share your information strictly on a need-to-know basis with:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Operational Staff &amp; Approved Subcontractors:</strong> Drivers, movers, and partner crews assigned to
                carry out your move.
              </li>
              <li>
                <strong>Service Providers:</strong> Trusted IT, website hosting, and email delivery providers used to process
                quote and contact form submissions.
              </li>
              <li>
                <strong>Insurers, Legal &amp; Regulatory Authorities:</strong> Where required to handle an insurance claim or
                comply with a legal obligation.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">5. Cookies &amp; Third-Party Content</h2>
            <p>
              Our website may use essential cookies or similar technologies required for core site functionality, as well as
              embedded third-party services (such as Google Maps on our Contact page and review widgets). You can control or
              disable cookies through your browser settings at any time.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">6. Data Security &amp; Retention</h2>
            <p>
              We take appropriate technical and organisational measures (such as encrypted HTTPS connections, input sanitisation,
              and access controls) to protect your information against unauthorised access, loss, or misuse.
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><strong>General enquiries (no booking):</strong> Retained for up to <strong>12 months</strong>.</li>
              <li>
                <strong>Completed bookings &amp; invoices:</strong> Retained for up to <strong>6 years</strong> to satisfy UK
                tax, accounting, and insurance requirements.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">7. Your Rights Under UK GDPR</h2>
            <p className="mb-2">Under UK GDPR, you have the right to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Access</strong> a copy of the personal data we hold about you.</li>
              <li><strong>Rectify</strong> inaccurate or incomplete data.</li>
              <li><strong>Erase</strong> your data (&ldquo;right to be forgotten&rdquo;) where there is no overriding legal reason to keep it.</li>
              <li><strong>Restrict</strong> or <strong>object</strong> to how we process your data.</li>
              <li><strong>Data portability</strong> (receive your data in a structured, machine-readable format).</li>
              <li><strong>Withdraw consent</strong> at any time where processing is based on consent.</li>
            </ul>
            <p className="mt-2">
              To exercise these rights, please email{" "}
              <a href="mailto:contact@stressfreemoveltd.co.uk" className="text-[#99773D] font-semibold hover:underline">
                contact@stressfreemoveltd.co.uk
              </a>
              . You also have the right to lodge a complaint with the{" "}
              <strong>Information Commissioner&apos;s Office (ICO)</strong> at{" "}
              <a
                href="https://ico.org.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#99773D] font-semibold hover:underline"
              >
                ico.org.uk
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">8. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated
              revision date.
            </p>
          </div>

          <div className="pt-4 border-t border-gray-200 flex flex-wrap gap-4">
            <Link
              href="/contact-us"
              className="inline-flex items-center px-6 py-3 rounded-full bg-[#121F36] text-white font-semibold text-sm hover:bg-[#C7A567] hover:text-[#121F36] transition-colors"
            >
              Contact Our Team
            </Link>
            <Link
              href="/terms-and-conditions"
              className="inline-flex items-center px-6 py-3 rounded-full border border-gray-300 text-[#121F36] font-semibold text-sm hover:border-[#C7A567] transition-colors"
            >
              View Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
