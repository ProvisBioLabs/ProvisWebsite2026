import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import OrangeButton from '@/components/ui/OrangeButton'
import Image from 'next/image'
import { Factory, Microscope, FlaskConical, Thermometer, Wind } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Infrastructure',
    description: 'Provis Biolabs world-class manufacturing infrastructure — fermentation, purification, cleanrooms, analytical labs, and cold chain facilities.',
}

const sections = [
    {
        icon: <Factory size={28} />,
        title: 'Fermentation Suites',
        desc: 'Multi-kL stainless steel and single-use bioreactor systems designed for aerobic microbial fermentation at GMP scale. Equipped with real-time process analytics.',
        image: '/images/Vinay_photos/NEW_FACILITY_IMAGES/DSC05535.JPG',
        imageAlt: 'Provis Biolabs Fermentation Suite',
    },
    {
        icon: <FlaskConical size={28} />,
        title: 'Downstream Purification',
        desc: 'Integrated chromatography and ultrafiltration suites for high-purity protein recovery and concentration, including preparative HPLC and TFF systems.',
        image: '/images/Vinay_photos/NEW_FACILITY_IMAGES/DSC05526.JPG',
        imageAlt: 'Provis Biolabs Downstream Purification',
    },
    {
        icon: <Wind size={28} />,
        title: 'ISO Class Clean Rooms',
        desc: 'ISO Class 7 and Class 8 clean room environments built per ICH Q7 standards. HEPA-filtered, pressure-controlled operations for sterile product handling.',
        image: '/images/Vinay_photos/NEW_FACILITY_IMAGES/DSC05514.JPG',
        imageAlt: 'Provis Biolabs Clean Room',
    },
    {
        icon: <Microscope size={28} />,
        title: 'Analytical Laboratories',
        desc: 'Fully equipped HPLC, Mass Spectrometry, NMR, and bioassay laboratories for in-process testing, release testing, and stability studies.',
        image: '/images/Vinay_photos/NEW_FACILITY_IMAGES/DSC05536.JPG',
        imageAlt: 'Provis Biolabs Analytical Lab',
    },
    {
        icon: <Thermometer size={28} />,
        title: 'Cold Chain & Storage',
        desc: 'Temperature-controlled storage from +2–8°C to -80°C for raw materials and finished goods. Continuous temperature monitoring with automated alerts.',
        image: '/images/Vinay_photos/NEW_FACILITY_IMAGES/20241003_185017.jpg',
        imageAlt: 'Provis Biolabs Cold Chain Storage',
    },
]

export default function InfrastructurePage() {
    return (
        <main className="flex-1 w-full">
        <section className="pt-[128px] pb-24 bg-white min-h-screen">
            <div className="container">
                {/* Hero */}
                <FadeUp className="mb-16">
                    <SectionLabel>Infrastructure</SectionLabel>
                    <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(32px,5vw,52px)] text-[#3d1900]
                         tracking-[-0.03em] leading-[1.1] mb-4">
                        Built for GMP Excellence
                    </h1>
                    <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-[#7a5034] leading-[1.72] max-w-[560px]">
                        Our state-of-the-art facility in Kukatpally, Hyderabad is purpose-built from the ground-up
                        for GMP biomanufacturing — combining innovation, compliance, and operational excellence.
                    </p>
                </FadeUp>

                {/* Infrastructure Sections */}
                <div className="flex flex-col gap-16">
                    {sections.map((s, i) => (
                        <FadeUp key={s.title}>
                            <div className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                                {/* Image */}
                                <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                                    <div className="rounded-section overflow-hidden border border-provis-border-n aspect-video relative shadow-card-h">
                                        <Image
                                            src={s.image}
                                            alt={s.imageAlt}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 1024px) 100vw, 50vw"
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
                                    <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(22px,3vw,32px)] text-[#3d1900]
                                         tracking-[-0.02em] mb-4">
                                        {s.title}
                                    </h2>
                                    <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-[#7a5034] leading-[1.72]">
                                        {s.desc}
                                    </p>
                                </div>
                            </div>
                        </FadeUp>
                    ))}
                </div>

                {/* CTA */}
                <FadeUp className="text-center mt-20">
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



