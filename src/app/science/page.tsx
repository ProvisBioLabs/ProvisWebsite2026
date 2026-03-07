import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Science & Technology',
    description: 'Explore the innovative science and world-class technology behind our bioreagents and APIs.',
}

export default function SciencePage() {
    return (
        <main className="flex-1 w-full">
        <section className="pt-[128px] pb-24 bg-white min-h-screen">
            <div className="container">
                {/* Hero */}
                <FadeUp className="mb-16">
                    <div className="grid lg:grid-cols-2 gap-12 items-center pt-15">
                        <div>
                            <SectionLabel>Innovation</SectionLabel>
                            <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(32px,5vw,52px)] text-provis-h1 tracking-[-0.03em] leading-[1.1] mb-5">
                                Advancing Bioprocessing Technologies
                            </h1>
                            <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-provis-body leading-[1.72] mb-4">
                                At Provis Biolabs, our R&D is driven by a commitment to quality and scale. We leverage state-of-the-art upstream and downstream technologies to deliver high-yield, high-purity biologicals.
                            </p>
                        </div>
                        <div className="rounded-section overflow-hidden shadow-card border border-provis-border-n relative h-[340px]">
                            <Image
                                src="https://placehold.co/800x600?text=Science+Lab"
                                alt="Science Lab"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </FadeUp>

                {/* Focus Areas */}
                <FadeUp className="mb-4 pt-15">
                    <SectionLabel>Research Areas</SectionLabel>
                    <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(28px,4vw,40px)] text-provis-h1 tracking-[-0.03em] leading-[1.1] mb-10">
                        Our Core Expertise
                    </h2>
                </FadeUp>

                <div className="grid md:grid-cols-2 gap-8 mb-20">
                    <FadeUp>
                        <div className="p-8 border border-provis-border-n rounded-card bg-provis-off-white shadow-sm h-full flex flex-col">
                            <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-2xl text-provis-h1 mb-4">
                                Microbial Fermentation
                            </h3>
                            <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body leading-[1.72] mb-6 flex-grow">
                                We utilize high-density engineered strains to maximize expression yields of complex recombinant proteins.
                            </p>
                            <div className="relative h-48 w-full rounded-md overflow-hidden">
                                <Image src="https://placehold.co/600x400?text=Fermentation" alt="Fermentation" fill className="object-cover" />
                            </div>
                        </div>
                    </FadeUp>
                    <FadeUp>
                        <div className="p-8 border border-provis-border-n rounded-card bg-provis-off-white shadow-sm h-full flex flex-col">
                            <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-2xl text-provis-h1 mb-4">
                                Downstream Purification
                            </h3>
                            <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body leading-[1.72] mb-6 flex-grow">
                                Our robust purification platforms ensure removal of host cell proteins and DNA, achieving &gt;99% purity for therapeutic use.
                            </p>
                            <div className="relative h-48 w-full rounded-md overflow-hidden">
                                <Image src="https://placehold.co/600x400?text=Purification" alt="Purification" fill className="object-cover" />
                            </div>
                        </div>
                    </FadeUp>
                </div>
            </div>
        </section>
        </main>
    )
}



