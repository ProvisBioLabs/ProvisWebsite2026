import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions for use of the Provis Biolabs website.',
};

export default function TermsAndConditionsPage() {
  return (
    <main className="flex-1 w-full bg-white">
      <section className="w-full py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-4xl text-provis-h1 mb-6">Terms & Conditions</h1>
          <p className="font-[family-name:var(--font-dm-var)] text-base text-provis-body leading-8 mb-8">
            By using this website, you agree to these terms and all applicable laws and regulations.
          </p>

          <div className="space-y-8">
            <section>
              <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-2xl text-provis-h1 mb-3">Website Content</h2>
              <p className="font-[family-name:var(--font-dm-var)] text-base text-provis-body leading-8">
                All content is provided for general information purposes and may be updated without notice.
              </p>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-2xl text-provis-h1 mb-3">Permitted Use</h2>
              <p className="font-[family-name:var(--font-dm-var)] text-base text-provis-body leading-8">
                You may browse and use this site for legitimate business or informational purposes. Unauthorized use is prohibited.
              </p>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-2xl text-provis-h1 mb-3">Contact</h2>
              <p className="font-[family-name:var(--font-dm-var)] text-base text-provis-body leading-8">
                Questions about these terms can be sent to <a className="text-provis-orange hover:text-provis-orange-lt" href="mailto:info@provisbiolabs.com">info@provisbiolabs.com</a>.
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



