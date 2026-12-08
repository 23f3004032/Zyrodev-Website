import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Terms & Conditions — Zyrodev',
  description: 'Terms and conditions governing website use, consultations, project engagements, and intellectual property at Zyrodev.',
};

const sections = [
  { id: 'acceptance', title: '01. Acceptance of Terms' },
  { id: 'services', title: '02. Services & Project Scope' },
  { id: 'consultations', title: '03. Consultations & Scheduling' },
  { id: 'payments', title: '04. Fees, Milestones & Third-Party Costs' },
  { id: 'ip', title: '05. Intellectual Property & Portfolio' },
  { id: 'confidentiality', title: '06. Confidentiality' },
  { id: 'liability', title: '07. Limitation of Liability' },
  { id: 'governing-law', title: '08. Governing Law & Jurisdiction' },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen bg-bone text-ink">
      {/* Top Bar */}
      <header className="border-b border-bone-border bg-bone/90 backdrop-blur-md sticky top-0 z-30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-6xl py-4 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center" aria-label="Zyrodev Home">
            <Image src="/logo.svg" alt="Zyrodev" width={88} height={51} className="h-8 w-auto" />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/privacy-policy"
              className="text-xs sm:text-sm font-medium text-ink-secondary hover:text-coral transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/"
              className="px-4 py-2 min-h-[40px] rounded-full bg-ink text-bone hover:bg-coral hover:text-ink text-xs sm:text-sm font-semibold transition-colors inline-flex items-center"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-6xl py-12 sm:py-16">
        {/* Title */}
        <div className="max-w-3xl mb-10 sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-coral font-semibold mb-2">
            Legal // Terms &amp; Conditions
          </p>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-ink mb-4">
            Terms &amp; Conditions
          </h1>
          <p className="text-ink-secondary text-sm sm:text-base">
            Last updated: December 2026 · Zyrodev (Chennai, Tamil Nadu, India)
          </p>
        </div>

        {/* Mobile/Tablet Jump Pills */}
        <div className="lg:hidden flex gap-2 overflow-x-auto hide-scrollbar pb-4 mb-8 border-b border-bone-border">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="flex-none px-3.5 py-1.5 rounded-full bg-bone-elevated border border-bone-border font-mono text-xs text-ink hover:border-coral hover:text-coral transition-colors"
            >
              {s.title}
            </a>
          ))}
        </div>

        {/* Desktop 2-Col: Sticky TOC + Editorial Body */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-start">
          <aside className="hidden lg:block w-64 sticky top-24 flex-none rounded-2xl bg-bone-elevated border border-bone-border p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-3">
              Contents
            </p>
            <nav className="space-y-2">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="block text-sm text-ink-secondary hover:text-coral transition-colors py-1"
                >
                  {s.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="flex-1 max-w-3xl space-y-10 text-ink-secondary text-sm sm:text-base leading-relaxed">
            <section id="acceptance" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">01. Acceptance of Terms</h2>
              <p>
                By accessing or using <strong className="text-ink">zyrodev.com</strong>, submitting an inquiry, or scheduling a consultation with <strong className="text-ink">Zyrodev</strong>, you agree to these Terms &amp; Conditions. If you do not agree, please do not use this website.
              </p>
            </section>

            <section id="services" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">02. Services &amp; Project Scope</h2>
              <p>
                Zyrodev provides UI/UX design, web application development, mobile application development, and AI/ML engineering services. Every paid client engagement is governed by a separate written Services Agreement and Scope/Feature Document (&ldquo;Annexure A&rdquo;) signed or acknowledged by both parties. Any additions outside the agreed scope are handled via written Change Requests.
              </p>
            </section>

            <section id="consultations" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">03. Consultations &amp; Scheduling</h2>
              <p>
                Calls scheduled through our Book a Call modal are exploratory consultations. Submitting a booking request does not create a binding development contract until a written agreement and kickoff payment are completed.
              </p>
            </section>

            <section id="payments" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">04. Fees, Milestones &amp; Third-Party Costs</h2>
              <p>
                Client engagements typically operate on milestone-based payment schedules. Milestone payments compensate dedicated engineering and design capacity and are non-refundable once work has commenced. Third-party infrastructure costs—including domain registration, hosting, cloud/API usage, app store developer accounts, and paid font or stock licenses—remain the responsibility of the Client unless explicitly stated otherwise in writing.
              </p>
            </section>

            <section id="ip" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">05. Intellectual Property &amp; Portfolio</h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong className="text-ink">Website &amp; Brand:</strong> All content, branding, the <code className="text-ink">ZD zyrodev</code> logo, and proprietary platforms showcased on this site (including CareFlow, MediScan, Enterprise Facility Management Suite, and Predictive Legal Analytics Engine) belong to Zyrodev.</li>
                <li><strong className="text-ink">Client Deliverables:</strong> Upon receipt of 100% of agreed project fees, custom source code, Figma files, and project deliverables transfer to the Client, while Zyrodev retains ownership of pre-existing boilerplates, utilities, and design systems (granting a perpetual, royalty-free license to use them within the delivered product).</li>
                <li><strong className="text-ink">Portfolio Rights:</strong> Once a client project is publicly launched, Zyrodev may display the project name and non-confidential screens in its portfolio and case studies.</li>
              </ul>
            </section>

            <section id="confidentiality" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">06. Confidentiality</h2>
              <p>
                Both Zyrodev and its Clients keep non-public business information, credentials, user data, financial terms, and project documents confidential during an engagement and for three (3) years thereafter, as detailed in our project agreements.
              </p>
            </section>

            <section id="liability" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">07. Limitation of Liability</h2>
              <p>
                This website is provided on an &ldquo;as-is&rdquo; basis. To the maximum extent permitted by law, Zyrodev is not liable for indirect, incidental, special, or consequential damages arising from use of this site. For active client engagements, Zyrodev&apos;s total liability shall not exceed the total fees paid by the Client under the applicable agreement.
              </p>
            </section>

            <section id="governing-law" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">08. Governing Law &amp; Jurisdiction</h2>
              <p>
                These Terms &amp; Conditions are governed by the laws of <strong className="text-ink">India</strong>. Any disputes not resolved amicably through good-faith discussion shall be subject to the exclusive jurisdiction of the courts in <strong className="text-ink">Chennai, Tamil Nadu, India</strong>. For legal inquiries, contact{' '}
                <a href="mailto:ankit@zyrodev.com" className="text-coral underline">ankit@zyrodev.com</a>.
              </p>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
