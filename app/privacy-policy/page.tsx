import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Privacy Policy — Zyrodev',
  description: 'How Zyrodev collects, uses, and protects your information across our website and consultation bookings.',
};

const sections = [
  { id: 'overview', title: '01. Overview' },
  { id: 'data-collected', title: '02. Information We Collect' },
  { id: 'how-used', title: '03. How We Use Information' },
  { id: 'third-parties', title: '04. Email, Video & Third Parties' },
  { id: 'client-data', title: '05. Client & Project Confidentiality' },
  { id: 'retention', title: '06. Data Retention & Security' },
  { id: 'your-rights', title: '07. Your Rights (DPDP Act, 2023)' },
  { id: 'contact', title: '08. Contact Us' },
];

export default function PrivacyPolicyPage() {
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
              href="/terms-and-conditions"
              className="text-xs sm:text-sm font-medium text-ink-secondary hover:text-coral transition-colors"
            >
              Terms &amp; Conditions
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
            Legal // Privacy Policy
          </p>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-ink mb-4">
            Privacy Policy
          </h1>
          <p className="text-ink-secondary text-sm sm:text-base">
            Last updated: December 2026 · Zyrodev (Operating from IIT Madras, Chennai, Tamil Nadu, India)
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
            <section id="overview" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">01. Overview</h2>
              <p>
                Zyrodev (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;), operating from IIT Madras, Chennai, Tamil Nadu, India, respects your privacy. This Privacy Policy explains how we handle personal information submitted through <strong className="text-ink">zyrodev.com</strong>, our Contact form, and our Book a Call scheduler.
              </p>
            </section>

            <section id="data-collected" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">02. Information We Collect</h2>
              <p>We only collect information you voluntarily provide when contacting us or scheduling a call:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong className="text-ink">Contact Inquiries:</strong> Name, email address, phone number (optional), project type, and project details.</li>
                <li><strong className="text-ink">Call Bookings:</strong> Name, email address, company/organization (optional), preferred date &amp; time, meeting agenda, and your selected or browser-detected IANA timezone (read locally in your browser to convert call times accurately).</li>
                <li><strong className="text-ink">Assistant Widget:</strong> Questions typed into the Zyrodev FAQ assistant are matched locally in your browser and are not stored on any third-party AI server.</li>
              </ul>
            </section>

            <section id="how-used" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">03. How We Use Information</h2>
              <p>We use your information strictly to:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Respond to project inquiries, prepare scope proposals, and communicate about your engagement.</li>
                <li>Schedule discovery calls, send `.ics` calendar invitations, and deliver your private meeting link.</li>
              </ul>
              <p>We <strong className="text-ink">do not</strong> sell, rent, or trade your personal information to third parties or marketing brokers.</p>
            </section>

            <section id="third-parties" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">04. Email, Video &amp; Third Parties</h2>
              <p>
                Contact and booking submissions are transmitted via encrypted SMTP (Gmail SMTP) to Zyrodev&apos;s founders and, for scheduled calls, a confirmation email is sent back to you. Scheduled video calls use unique Jitsi Meet rooms (<code className="text-ink">meet.jit.si</code>) unless an alternative video platform is agreed upon.
              </p>
            </section>

            <section id="client-data" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">05. Client &amp; Project Confidentiality</h2>
              <p>
                For active software development and UI/UX design engagements, Zyrodev keeps all non-public business information, credentials, and project documents strictly confidential. Wherever possible during development and testing, we use test data rather than copying or retaining live customer data.
              </p>
            </section>

            <section id="retention" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">06. Data Retention &amp; Security</h2>
              <p>
                We retain inquiry and scheduling emails only as long as needed to manage client communication, active projects, or legal/accounting obligations. We apply reasonable technical and organizational safeguards to protect your submissions from unauthorized access.
              </p>
            </section>

            <section id="your-rights" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">07. Your Rights (DPDP Act, 2023)</h2>
              <p>
                In accordance with applicable Indian data protection law, including the <strong className="text-ink">Digital Personal Data Protection (DPDP) Act, 2023</strong>, you may request access to, correction of, or deletion of personal data you have shared with us by writing to <a href="mailto:ankit@zyrodev.com" className="text-coral underline">ankit@zyrodev.com</a>.
              </p>
            </section>

            <section id="contact" className="scroll-mt-24 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-ink">08. Contact Us</h2>
              <p>
                For any privacy questions or data requests, contact Ankit Singh (Co-Founder &amp; CEO) at{' '}
                <a href="mailto:ankit@zyrodev.com" className="text-coral underline">ankit@zyrodev.com</a>{' '}
                or <a href="tel:+919431078126" className="text-coral underline">+91 94310 78126</a>.
              </p>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
