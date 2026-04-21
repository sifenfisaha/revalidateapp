import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Revalidate",
  description:
    "How Revalidate collects, uses, and protects personal data across our mobile app and website.",
};

const lastUpdated = "April 2026";

type Section = {
  title: string;
  body?: string[];
  bullets?: string[];
};

const sections: Section[] = [
  {
    title: "Who we are",
    body: [
      'Revalidate ("we", "us", "our") provides digital tools for healthcare professionals to track revalidation evidence, CPD activity, reflections, feedback, portfolio records, reminders, and related professional records.',
    ],
  },
  {
    title: "Scope (mobile app + website)",
    bullets: [
      "The Revalidate mobile app",
      "The Revalidate website at https://revalidateapp.com",
      "Related support and account services we provide",
    ],
  },
  {
    title: "Data we collect",
    bullets: [
      "Account and profile data (for example name, email address, professional role, and account identifiers).",
      "User content (for example CPD logs, reflections, feedback entries, uploaded evidence/documents, and portfolio records).",
      "Subscription metadata (for example entitlement state, tier, renewal/cancellation status, and store transaction metadata).",
      "Technical and diagnostic usage data (for example crash/error logs and performance telemetry).",
      "Notification-related data (for example push token and reminder preferences) when notifications are enabled.",
    ],
  },
  {
    title: "How we collect data",
    bullets: [
      "Directly from user input when you create an account, complete profile data, and create/edit records.",
      "Through uploads you initiate when you choose to upload or capture evidence/documents/profile-related media.",
      "Automatically for security and reliability using app and infrastructure logs and diagnostics.",
    ],
  },
  {
    title: "How we use data",
    bullets: [
      "Core app and website functionality, including portfolio and record tracking.",
      "Authentication, account security, and abuse prevention.",
      "Subscription entitlement management for premium access.",
      "Support and communications.",
      "Service monitoring, maintenance, and reliability improvements.",
    ],
  },
  {
    title: "Permissions and device access",
    bullets: [
      "Camera: used only when you choose to capture/upload evidence or profile-related media.",
      "Photos/library/files: used only when you choose media/files for upload.",
      "Notifications: used for reminders and service updates when enabled by you.",
      "Revalidate does not use background camera capture.",
    ],
  },
  {
    title: "Subscriptions and payments",
    bullets: [
      "In-app subscriptions are processed by Apple App Store and Google Play billing.",
      "RevenueCat is used for subscription and entitlement processing.",
      "We do not store full payment card details on our own systems.",
    ],
  },
  {
    title: "Sharing and third parties",
    bullets: [
      "We do not sell personal information.",
      "We may share data with service providers supporting hosting, authentication, notifications, diagnostics, and subscription infrastructure.",
      "Providers are required to process data under safeguards and only for service-related purposes.",
    ],
  },
  {
    title: "Data retention",
    body: [
      "We retain personal data for as long as needed to provide services, meet legal/regulatory obligations, resolve disputes, enforce terms, and prevent fraud/abuse.",
      "When data is no longer needed, we delete or de-identify it where reasonably practicable.",
    ],
  },
  {
    title: "International transfers",
    body: [
      "Where data is processed outside your country, we apply appropriate safeguards required by applicable data protection laws.",
    ],
  },
  {
    title: "Security",
    body: [
      "We use reasonable technical and organizational measures to protect personal data against unauthorized access, loss, misuse, or alteration. No method of transmission or storage is completely secure.",
    ],
  },
  {
    title: "Account deletion and user rights",
    bullets: [
      "In-app deletion path: Profile Settings -> Account Deletion.",
      "Web fallback: https://revalidateapp.com/account-deletion.",
      "Some records may be retained where required by law or for legitimate security and fraud-prevention purposes.",
    ],
  },
  {
    title: "Age requirement (18+)",
    body: [
      "Revalidate is intended for adults and professional users. You must be 18 years or older to use the service.",
    ],
  },
  {
    title: "Policy updates",
    body: [
      "We may update this Privacy Notice from time to time. We will post updates on this page and update the Last updated date.",
    ],
  },
  {
    title: "Contact us",
    bullets: [
      "Email: support@revalidate.app",
      "Website: https://revalidateapp.com",
      "Instagram: revalidate_app",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f6f8fb] text-slate-800">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_8%,rgba(43,95,158,0.14),transparent_34%),radial-gradient(circle_at_90%_6%,rgba(184,134,11,0.10),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.95)_0%,rgba(240,246,255,0.78)_100%)]" />

      <div className="relative mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        <header className="rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex items-center gap-3">
            <Image
              src="/revalidate-logo.png"
              alt="Revalidate logo"
              width={42}
              height={42}
              className="h-10 w-10 rounded-md object-contain"
              priority
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2b5f9e]">
                Revalidate
              </p>
              <p className="text-sm text-slate-600">Mobile app and website</p>
            </div>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Privacy Notice
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Last updated: {lastUpdated}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
            This notice explains how Revalidate collects, uses, stores, and
            protects personal data across our mobile app and website.
          </p>
        </header>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:mt-8 sm:p-8">
          <div className="space-y-8">
            {sections.map((section, idx) => (
              <section
                key={section.title}
                aria-labelledby={`privacy-section-${idx}`}
              >
                <h2
                  id={`privacy-section-${idx}`}
                  className="text-xl font-semibold tracking-tight text-slate-900"
                >
                  {idx + 1}. {section.title}
                </h2>

                {section.body?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-3 text-base leading-7 text-slate-700"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets ? (
                  <ul className="mt-3 space-y-2 text-base leading-7 text-slate-700">
                    {section.bullets.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </section>

        <footer className="hidden mt-6 text-sm text-slate-600 sm:mt-8">
          Account deletion fallback:{" "}
          <Link
            href="https://revalidateapp.com/account-deletion"
            className="font-medium text-[#2b5f9e] underline underline-offset-2"
          >
            https://revalidateapp.com/account-deletion
          </Link>
        </footer>
      </div>
    </main>
  );
}
