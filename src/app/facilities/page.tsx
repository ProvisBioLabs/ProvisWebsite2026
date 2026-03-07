import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import OrangeButton from '@/components/ui/OrangeButton'
import Image from 'next/image'
import { Factory, FlaskConical, Wind, Thermometer, Microscope } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Facilities & Infrastructure',
    description: 'WHO-GMP certified manufacturing facility in Hyderabad, India — multi-kL fermentation, clean rooms, cold chain, and comprehensive quality systems.',
}

import { certifications } from '@/data/certifications'

const infraSections = [
    {
        icon: <Factory size={28} />,
        title: 'Fermentation Suites',
        desc: 'Multi-kL stainless steel and single-use bioreactor systems designed for aerobic microbial fermentation at GMP scale. Equipped with real-time process analytics.',
        image: '/images/Vinay_photos/NEW_FACILITY_IMAGES/DSC05514.JPG',
    },
    {
        icon: <FlaskConical size={28} />,
        title: 'Downstream Purification',
        desc: 'Integrated chromatography and ultrafiltration suites for high-purity protein recovery and concentration, including preparative HPLC and TFF systems.',
        image: '/images/Vinay_photos/NEW_FACILITY_IMAGES/DSC05526.JPG',
    },
    {
        icon: <Wind size={28} />,
        title: 'ISO Class Clean Rooms',
        desc: 'ISO Class 7 and Class 8 clean room environments built per ICH Q7 standards. HEPA-filtered, pressure-controlled operations for sterile product handling.',
        image: '/images/Vinay_photos/NEW_FACILITY_IMAGES/DSC05535.JPG',
    },
    {
        icon: <Microscope size={28} />,
        title: 'Analytical Laboratories',
        desc: 'Fully equipped HPLC, Mass Spectrometry, NMR, and bioassay laboratories for in-process testing, release testing, and stability studies.',
        image: '/images/Vinay_photos/NEW_FACILITY_IMAGES/DSC05536.JPG',
    },
    {
        icon: <Thermometer size={28} />,
        title: 'Cold Chain & Storage',
        desc: 'Temperature-controlled storage from +2–8°C to -80°C for raw materials and finished goods. Continuous temperature monitoring with automated alerts.',
        image: '/images/Vinay_photos/NEW_FACILITY_IMAGES/DSC05561.JPG',
    },
]

export default function FacilitiesPage() {
    return (
        <main className="flex-1 w-full">
        <section className="pt-[128px] pb-24 bg-white min-h-screen ">
            <div className="container">
                {/* Hero */}
                <FadeUp className="mb-16">
                    <div className="grid lg:grid-cols-2 gap-12 items-center pt-15">
                        <div>
                            <SectionLabel>Our Facilities</SectionLabel>
                            <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(32px,5vw,52px)] text-provis-h1
                             tracking-[-0.03em] leading-[1.1] mb-5">
                                Built for GMP Excellence
                            </h1>
                            <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-provis-body leading-[1.72] mb-4">
                                Our state-of-the-art facility in Hyderabad is purpose-built from the
                                ground-up for GMP biomanufacturing — combining innovation, compliance, and
                                operational excellence.
                            </p>
                        </div>
                        <div className="rounded-section overflow-hidden shadow-card border border-provis-border-n relative h-[340px]">
                            <Image src="/images/newimages/www.png" alt="Provis Biolabs manufacturing facility"
                                fill className="object-cover" />
                        </div>
                    </div>
                </FadeUp>

                {/* Infrastructure Sections */}
                <FadeUp className="mb-4 pt-15">
                    <SectionLabel>Infrastructure</SectionLabel>
                    <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(28px,4vw,40px)] text-provis-h1
                         tracking-[-0.03em] leading-[1.1] mb-10">
                        Purpose-Built for Biopharma
                    </h2>
                </FadeUp>

                <div className="flex flex-col gap-16 mb-20">
                    {infraSections.map((s, i) => (
                        <FadeUp key={s.title}>
                            <div className={`grid lg:grid-cols-2 gap-10 items-center`}>
                                {/* Image Slot */}
                                <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                                    <div className="rounded-section overflow-hidden border border-provis-border-n
                                      bg-provis-off-white aspect-video flex flex-col items-center justify-center relative shadow-card">
                                        <Image
                                            src={s.image}
                                            alt={s.title}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                                    <div className="w-14 h-14 bg-provis-orange-t1 rounded-[14px] flex items-center justify-center text-provis-orange mb-5">
                                        {s.icon}
                                    </div>
                                    <div className="font-[family-name:var(--font-outfit-var)] font-bold text-[11px] text-provis-orange uppercase tracking-[0.1em] mb-2">
                                        0{i + 1}
                                    </div>
                                    <h3 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(22px,3vw,32px)] text-provis-h1
                                         tracking-[-0.02em] mb-4">
                                        {s.title}
                                    </h3>
                                    <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body leading-[1.72]">
                                        {s.desc}
                                    </p>
                                </div>
                            </div>
                        </FadeUp>
                    ))}
                </div>

                {/* Certifications */}
                <FadeUp>
                    <div id="certifications" className="scroll-mt-24">
                        <SectionLabel>Quality Systems</SectionLabel>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(28px,4vw,40px)] text-provis-h1
                           tracking-[-0.03em] leading-[1.1] mb-10">
                            Globally Certified
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-16 max-w-5xl mx-auto">
                            {certifications.map(cert => (
                                <div key={cert.name}
                                    className="bg-white border border-provis-border-n rounded-card p-4 flex flex-col items-center gap-3
                             text-center hover:border-provis-border hover:shadow-card-h transition-all duration-300 group">
                                    <div className="h-20 w-full flex items-center justify-center group-hover:scale-105 transition-transform">
                                        <Image
                                            src={cert.image}
                                            alt={cert.name}
                                            width={100}
                                            height={80}
                                            className="h-full w-auto object-contain mix-blend-multiply"
                                            unoptimized
                                        />
                                    </div>
                                    <div className="font-[family-name:var(--font-outfit-var)] font-bold text-[11px] text-provis-h1 leading-tight mt-1">
                                        {cert.name}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </FadeUp>

                {/* CTA */}
                <FadeUp className="text-center">
                    <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-muted mb-6">
                        Interested in a facility tour or partnership?
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <OrangeButton href="/contact" size="lg">Schedule a Visit</OrangeButton>
                        <OrangeButton href="/cdmo" variant="outline" size="lg">CDMO Services</OrangeButton>
                    </div>
                </FadeUp>
            </div>
        </section>
        </main>
    )
}




