import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Provis Biolabs website and services.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-1 w-full bg-white">
      <section className="w-full py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-4xl text-provis-h1 mb-6">Privacy Policy</h1>
          <p className="font-[family-name:var(--font-dm-var)] text-base text-provis-body leading-8 mb-8">
            Provis Biolabs respects your privacy. This policy explains what information we collect on this website and how we use it.
          </p>

          <div className="space-y-8">
            <section>
              <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-2xl text-provis-h1 mb-3">Information We Collect</h2>
              <p className="font-[family-name:var(--font-dm-var)] text-base text-provis-body leading-8">
                We collect contact details you provide through forms, including name, email, phone number, organization, and message content.
              </p>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-2xl text-provis-h1 mb-3">How We Use Information</h2>
              <p className="font-[family-name:var(--font-dm-var)] text-base text-provis-body leading-8">
                We use submitted information to respond to inquiries, provide requested information, and improve our services and website experience.
              </p>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-2xl text-provis-h1 mb-3">Contact</h2>
              <p className="font-[family-name:var(--font-dm-var)] text-base text-provis-body leading-8">
                For privacy-related questions, contact us at <a className="text-provis-orange hover:text-provis-orange-lt" href="mailto:info@provisbiolabs.com">info@provisbiolabs.com</a>.
              </p>
            </section>
          </div>

          <div className="mt-10">
            <Link href="/" className="font-[family-name:var(--font-outfit-var)] font-semibold text-provis-orange hover:text-provis-orange-lt">Back to Home</Link>
          </div>
        </div>
      </section>
    </main>
  );
}



