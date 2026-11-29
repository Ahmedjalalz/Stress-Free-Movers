import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | Stress Free Move Limited",
  description:
    "Terms and conditions for removals, packing, storage, and cleaning services provided by Stress Free Move Limited.",
};

export default function TermsPage() {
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
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/75 max-w-2xl mx-auto">
            Clear, transparent terms for bookings, quotes, and moving services with Stress Free Move Limited.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 flex-1">
        <div className="max-w-3xl mx-auto space-y-8 text-[#334155] leading-relaxed text-sm sm:text-base">
          <p className="text-xs sm:text-sm text-[#64748B] border-b border-gray-200 pb-4">
            <strong>Last updated:</strong> November 2026 &bull; <strong>Stress Free Move Limited</strong>, 66 Stanley Road, Croydon, United Kingdom, CR0 3QA
          </p>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">1. About Us &amp; Scope</h2>
            <p>
              These Terms and Conditions govern all quotations, bookings, and services provided by{" "}
              <strong>Stress Free Move Limited</strong> (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;), operating from
              66 Stanley Road, Croydon, United Kingdom, CR0 3QA. By requesting a quotation, confirming a booking, or using
              our website (stressfreemoveltd.co.uk), you (&ldquo;the Customer&rdquo;, &ldquo;you&rdquo;) agree to be bound by these Terms.
            </p>
            <p className="mt-2">
              Our services include house removals, office removals, local moving, long-distance and nationwide moves, man &amp; van
              services, packing and unpacking, loading and unloading, furniture assembly, piano removals, storage solutions,
              junk removal, and cleaning services.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">2. Quotations &amp; Pricing</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Basis of Quote:</strong> All written quotes are based on the inventory, property size, collection and
                delivery addresses, floor levels, access conditions, parking arrangements, and moving dates provided at the time
                of enquiry or survey.
              </li>
              <li>
                <strong>Validity:</strong> Written quotations are valid for <strong>28 days</strong> from the date of issue unless
                otherwise stated.
              </li>
              <li>
                <strong>Additional Charges:</strong> Unless explicitly included in your written quote, prices do not cover parking
                permits, parking suspensions, bay fees, or Penalty Charge Notices (PCNs) where suitable legal parking is not
                arranged; Congestion Charge, ULEZ, Clean Air Zone, or toll charges; extra items, undeclared heavy/specialist
                items (such as pianos, safes, or commercial equipment), or additional trips not listed in the agreed inventory; or
                additional labour/waiting time caused by delayed key handovers, restricted access, or incomplete packing when
                packing was not booked with us.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">3. Bookings &amp; Deposits</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                A booking is only confirmed once you accept our written quotation and receive a booking confirmation from us
                (together with any required booking deposit).
              </li>
              <li>
                You must ensure all information provided—including full addresses, contact numbers, access constraints (narrow
                stairs, lifts, long carries), and item lists—is accurate prior to moving day.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">4. Customer Responsibilities &amp; Safe Access</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Packing:</strong> Unless you have booked our packing service, all boxes must be securely packed, taped,
                and labelled prior to our arrival. Drawers and appliances should be emptied, disconnected, and defrosted where
                applicable.
              </li>
              <li>
                <strong>Parking &amp; Access:</strong> You are responsible for arranging safe, legal, and reasonably close
                parking/loading access at both collection and delivery addresses (including arranging council parking suspensions
                where required).
              </li>
              <li>
                <strong>Supervision:</strong> You or an authorised representative must be present at both collection and delivery
                to direct placement of items and sign off on completion.
              </li>
              <li>
                <strong>Customer Conduct &amp; Safety:</strong> We operate a zero-tolerance policy toward verbal or physical abuse,
                harassment, or threatening behaviour toward our staff. We reserve the right to pause or terminate work immediately
                if working conditions are unsafe, unlawful, or abusive.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">5. Excluded &amp; Hazardous Items</h2>
            <p className="mb-2">For safety, legal, and insurance reasons, we do not transport:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>Explosives, flammable liquids or gases, corrosive chemicals, or hazardous waste.</li>
              <li>Illegal goods, stolen property, or perishable/open food items.</li>
              <li>Live animals, pets, or plants (unless agreed in writing).</li>
              <li>
                Cash, jewellery, watches, precious metals, deeds, securities, or high-value personal documents (customers should
                carry these personally).
              </li>
            </ul>
            <p className="mt-2">We reserve the right to refuse to move any item that poses a health, safety, or legal risk.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">6. Cancellations, Postponements &amp; Delays</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>More than 48 hours before moving day:</strong> Free rescheduling (subject to availability) or refund of any
                refundable deposit.
              </li>
              <li>
                <strong>Within 48 hours of moving day:</strong> A cancellation or rescheduling fee (or retention of deposit) may
                apply to cover allocated vehicles and crew.
              </li>
              <li>
                <strong>Property Chain Delays:</strong> If your move is delayed due to a property chain issue, please contact us
                immediately. Where written confirmation from a solicitor or agent is provided, we will make reasonable efforts to
                accommodate a revised date.
              </li>
              <li>
                <strong>Waiting Time:</strong> If our crew is delayed on moving day due to late key release or access issues
                outside our control, waiting time charges may apply at our standard hourly rate.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">7. Payment Terms</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Payment terms will be stated on your booking confirmation or invoice. Unless otherwise agreed in writing for
                commercial or account clients, full payment is due prior to unloading or upon completion on moving day.
              </li>
              <li>
                We reserve the right to withhold unloading or retain goods (exercise a general lien) until all undisputed charges
                are paid in full.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">8. Storage Services</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Storage fees are payable in advance as agreed in your storage schedule.</li>
              <li>Customers must provide an accurate inventory of stored goods and must not store prohibited or perishable items.</li>
              <li>
                If storage fees remain unpaid after written notice, we reserve the right to exercise a lien over the stored goods
                and, following statutory notice under the Torts (Interference with Goods) Act 1977, sell or lawfully dispose of
                the goods to recover outstanding fees and reasonable costs.
              </li>
            </ul>
          </div>

          <div className="p-5 sm:p-6 rounded-xl bg-[#FDFBF5] border border-[#C7A567]/40">
            <h2 className="text-xl font-bold text-[#121F36] mb-2">9. Insurance, Liability &amp; Claims</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Insurance Coverage:</strong> Stress Free Move Limited carries comprehensive Goods in Transit and Public
                Liability insurance.
              </li>
              <li>
                <strong>Specialist / High-Value Items:</strong> Fragile, antique, or specialist items (such as pianos, artwork, or
                marble) must be declared before moving day so dedicated protection and coverage can be arranged.
              </li>
              <li>
                <strong>Self-Packed Boxes:</strong> We are not liable for damage to contents inside boxes packed by the customer
                unless there is clear evidence of external impact or mishandling by our team.
              </li>
              <li>
                <strong>Exclusions:</strong> We are not liable for pre-existing damage, normal wear and tear, electrical or
                mechanical failure of appliances without external damage, or flat-pack furniture that lacks structural integrity
                when moved assembled.
              </li>
              <li>
                <strong>5-Day Damage Reporting Deadline:</strong> Any loss or damage caused during moving must be noted on moving
                day where possible and reported to us in writing (with supporting photographs) at{" "}
                <a
                  href="mailto:contact@stressfreemoveltd.co.uk"
                  className="text-[#99773D] font-semibold hover:underline"
                >
                  contact@stressfreemoveltd.co.uk
                </a>{" "}
                within <strong>5 days</strong> of delivery or completion.{" "}
                <strong>
                  Stress Free Move Limited will not accept liability or be held responsible for any damage claims reported after
                  this 5-day period.
                </strong>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">10. Subcontracting &amp; Force Majeure</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                We reserve the right to subcontract all or part of the services where necessary; these Terms will continue to
                apply in full.
              </li>
              <li>
                We shall not be liable for delays or failure to perform caused by events beyond our reasonable control, including
                severe weather, road closures, accidents, strikes, or acts of God.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#121F36] mb-2">11. Governing Law</h2>
            <p>
              These Terms and Conditions are governed by and construed in accordance with the{" "}
              <strong>laws of England and Wales</strong>, and any disputes shall be subject to the exclusive jurisdiction of the
              courts of England and Wales.
            </p>
          </div>

          <div className="pt-4 border-t border-gray-200 flex flex-wrap gap-4">
            <Link
              href="/#quote-form"
              className="inline-flex items-center px-6 py-3 rounded-full bg-[#121F36] text-white font-semibold text-sm hover:bg-[#C7A567] hover:text-[#121F36] transition-colors"
            >
              Request a Free Quote
            </Link>
            <Link
              href="/privacy-policy"
              className="inline-flex items-center px-6 py-3 rounded-full border border-gray-300 text-[#121F36] font-semibold text-sm hover:border-[#C7A567] transition-colors"
            >
              View Privacy Policy
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
