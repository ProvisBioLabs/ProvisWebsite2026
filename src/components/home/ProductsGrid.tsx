import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import OrangeButton from '@/components/ui/OrangeButton'
import Link from 'next/link'
import Image from 'next/image'

const categories = [
    {
        name: 'Recombinant Bio-Reagents',
        desc: 'Genetically engineered enzymes for biologics DNA clearance, vaccine production, and cell culture optimization.',
        image: '/images/Vinay_photos/Intro images/flasks-with-liquids-lab-pharmaceutical-industry-factory-production-laboratory-chemistry-concept.jpg',
        link: '/products?category=reagents'
    },
    {
        name: 'Bio-APIs',
        desc: 'WHO-GMP grade active pharmaceutical ingredients for oncology and cardiovascular therapeutics.',
        image: '/images/Vinay_photos/Intro images/lc-ms-system-liquid-chromatography-with-qtof-mass-2023-11-27-04-56-14-utc.jpg',
        link: '/products?category=apis'
    }
]

export default function ProductsGrid() {
    return (
        <section className="bg-white py-24">
            <div className="container">
                <FadeUp className="text-center mb-16 max-w-[720px] mx-auto">
                    <SectionLabel>Our Product Portfolio</SectionLabel>
                    <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(28px,4vw,42px)] text-provis-h1
                         tracking-[-0.03em] leading-[1.1] mb-5">
                        GMP-Grade. Animal Origin Free. Globally Certified.
                    </h2>
                    <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body leading-[1.7]">
                        10+ commercialized products serving vaccine manufacturers, biosimilar companies,
                        diagnostics, and oncology therapeutic developers worldwide.
                    </p>
                </FadeUp>

                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    {categories.map((cat, i) => (
                        <FadeUp key={cat.name} delay={i * 0.1}>
                            <Link href={cat.link} className="block group">
                                <div className="rounded-section overflow-hidden shadow-card border border-provis-border-n relative mb-6">
                                    <Image
                                        src={cat.image}
                                        alt={cat.name}
                                        width={600}
                                        height={300}
                                        className="w-full h-[260px] object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                                <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[22px] text-provis-h1 mb-2 group-hover:text-provis-orange transition-colors">
                                    {cat.name}
                                </h3>
                                <p className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-body leading-relaxed max-w-[90%]">
                                    {cat.desc}
                                </p>
                            </Link>
                        </FadeUp>
                    ))}
                </div>

                <FadeUp className="text-center">
                    <OrangeButton href="/products" size="lg">Explore All Products</OrangeButton>
                </FadeUp>
            </div>
        </section>
    )
}
