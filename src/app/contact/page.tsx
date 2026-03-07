import SectionLabel from '@/components/ui/SectionLabel'
import FadeUp from '@/components/ui/FadeUp'
import Image from 'next/image'
import ContactForm from '@/components/forms/ContactForm'

export default function ContactPage() {
    return (
        <main className="flex-1 w-full">
        <section className="pt-[128px] pb-24 bg-white">
            <div className="container">
                <FadeUp className="mb-12">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <SectionLabel>Contact Us</SectionLabel>
                            <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(32px,5vw,48px)] text-provis-h1
                                tracking-[-0.03em] leading-[1.1] mb-4">
                                Let&apos;s Advance Together
                            </h1>
                            <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-provis-body leading-[1.72] max-w-[520px]">
                                Reach out for product enquiries, CDMO partnerships, or business opportunities.
                            </p>
                        </div>
                        <div className="rounded-section overflow-hidden shadow-card border border-provis-border-n relative hidden lg:block">
                            <Image src="/images/Vinay_photos/NEW_FACILITY_IMAGES/Facility.jpg" alt="Provis Biolabs Corporate Headquarters"
                                fill className="object-cover" />
                        </div>
                    </div>
                </FadeUp>

                <div className="grid lg:grid-cols-[3fr_2fr] gap-16 items-start">
                    {/* Form Component */}
                    <ContactForm />

                    {/* Right side — Address cards */}
                    <FadeUp delay={0.15}>
                        <div className="flex flex-col gap-5">
                            <div className="bg-provis-off-white rounded-section p-6">
                                <div className="font-[family-name:var(--font-outfit-var)] font-bold text-[11px] tracking-[0.1em] uppercase text-provis-orange mb-3">
                                    🇮🇳 India Headquarters
                                </div>
                                <div className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-body leading-relaxed">
                                    Provis Biolabs Private Limited<br />
                                    Hyderabad, Telangana 500072<br />
                                    <span className="text-provis-orange font-bold">+91 9059284828</span><br />
                                    bd@provisbiolabs.com
                                </div>
                            </div>

                            <div className="bg-provis-off-white rounded-section p-6">
                                <div className="font-[family-name:var(--font-outfit-var)] font-bold text-[11px] tracking-[0.1em] uppercase text-provis-orange mb-3">
                                    🇺🇸 USA Office
                                </div>
                                <div className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-body leading-relaxed">
                                    Provis Biolabs LLC<br />
                                    111 Roberts St, F #109, East Hartford, CT 06108<br />
                                    <span className="text-provis-orange font-bold">+1 (650) 996-4951</span><br />
                                    <span className="text-provis-orange font-bold">+1 (857) 205-4517</span>
                                </div>
                            </div>

                            <a href="https://www.linkedin.com/company/provis-biolabs-private-limited"
                                target="_blank" rel="noopener noreferrer"
                                className="bg-provis-orange text-white rounded-section p-5 text-center block
                            hover:bg-provis-orange-lt transition-colors">
                                <div className="font-[family-name:var(--font-outfit-var)] font-bold text-[14px] mb-1">Connect on LinkedIn</div>
                                <div className="font-[family-name:var(--font-dm-var)] text-[12px] opacity-80">Follow for updates and career opportunities</div>
                            </a>

                            <div className="bg-provis-orange-t1 border border-provis-border rounded-section p-5">
                                <div className="font-[family-name:var(--font-outfit-var)] font-bold text-[12px] text-provis-orange mb-1">
                                    Response Time
                                </div>
                                <div className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-body">
                                    Our team typically responds within 24 hours on business days.
                                </div>
                            </div>
                        </div>
                    </FadeUp>
                </div>
            </div>
        </section>
        </main>
    )
}



