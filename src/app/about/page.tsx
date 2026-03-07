'use client'
import { motion } from 'framer-motion'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import OrangeButton from '@/components/ui/OrangeButton'
import Image from 'next/image'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { Target, Lightbulb, HandHeart, TreePine, GraduationCap } from 'lucide-react'

const stats = [
    { value: 2019, label: 'Year Founded' },
    { value: 10, suffix: '+', label: 'Products' },
    { value: 81, suffix: '+', label: 'Scientists' },
]

const provisValues = [
    { letter: 'P', word: 'ioneering', sub: 'Research' },
    { letter: 'R', word: 'eliable', sub: 'Partnerships' },
    { letter: 'O', word: 'utstanding', sub: 'Quality' },
    { letter: 'V', word: 'ision for', sub: 'the Future' },
    { letter: 'I', word: 'ntegrity', sub: 'and Ethics' },
    { letter: 'S', word: 'ustainable', sub: 'Practices' },
]

export default function AboutPage() {
    return (
        <main className="flex-1 w-full">
        <div className="bg-white min-h-screen">

            {/* ── Hero ── */}
            <section className="relative overflow-hidden bg-white pt-[100px] pb-16 lg:pb-24 lg:pt-[140px]">
                <div className="container relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-[640px]">
                        <SectionLabel>Company</SectionLabel>
                        <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(44px,6vw,66px)]
                            text-provis-h1 tracking-[-0.04em] leading-[0.95] mb-6">
                            Built on Science.<br />
                            <span className="text-provis-orange italic">Driven by Purpose.</span>
                        </h1>
                        <p className="font-[family-name:var(--font-dm-var)] text-[18px] text-provis-body leading-[1.75] max-w-[500px] mb-12">
                            Premium animal-origin-free bioreagents and GMP-grade APIs —
                            trusted by innovators across 4+ continents since 2019.
                        </p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                            className="flex flex-wrap gap-10 pt-8 border-t border-provis-border-n"
                        >
                            {stats.map(s => (
                                <div key={s.label}>
                                    <div className="font-[family-name:var(--font-outfit-var)] font-black text-[34px] text-provis-h1 leading-none tracking-[-0.04em]">
                                        <AnimatedCounter target={s.value} suffix={s.suffix} />
                                    </div>
                                    <div className="font-[family-name:var(--font-dm-var)] text-[12px] text-provis-muted mt-1">{s.label}</div>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Image Block */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                        className="relative w-full h-[50vh] lg:h-[70vh] rounded-[40px] overflow-hidden shadow-card-h"
                    >
                        <Image src="/images/Vinay_photos/Intro images/plant-picture-clean-room-equipment-stainless-steel-machines.jpg" alt="Provis Biolabs Lab"
                            fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" priority />
                        <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[40px] pointer-events-none" />
                    </motion.div>

                </div>
            </section>

            {/* ── About Us body ── */}
            <section className="py-20">
                <div className="container">
                    <div className="grid lg:grid-cols-2 gap-14 items-center">
                        <FadeUp>
                            <SectionLabel>Who We Are</SectionLabel>
                            <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(28px,4vw,42px)]
                                text-provis-h1 tracking-[-0.03em] leading-[1.1] mb-6">
                                Where Scientific<br />Precision Meets<br />Global Ambition
                            </h2>
                            <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-provis-body leading-[1.78] mb-5">
                                Provis Biolabs is a fast-growing biotechnology company specializing in premium bioreagents for global
                                pharmaceutical and biopharmaceutical applications. Since our founding in 2019, we&apos;ve commercialized
                                10 products with a robust and expanding pipeline. Our end-to-end capabilities cover R&amp;D to GMP
                                manufacturing, supported by WHO-GMP, GLP, ISO 9001:2015, Halal and Kosher certifications.
                            </p>
                            <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-provis-body leading-[1.78] mb-8">
                                Leveraging our state-of-the-art fermentation facility, we provide scalable production solutions to partners
                                worldwide. We have recently launched commercial operations in the USA to bring high-quality, animal
                                origin-free (AOF) products to the North American market — ensuring enhanced safety, ethical sourcing,
                                environmental responsibility and streamlined regulatory compliance.
                            </p>
                            <OrangeButton href="/products" size="md">Explore Our Products</OrangeButton>
                        </FadeUp>

                        <FadeUp delay={0.15}>
                            <div className="relative">
                                <div className="rounded-section overflow-hidden shadow-card border border-provis-border-n aspect-[4/3]">
                                    <Image src="/images/Vinay_photos/Website/Capabilities/flasks-with-liquids-lab-pharmaceutical-industry-factory-production-laboratory-chemistry-concept.jpg" alt="Provis Biolabs Manufacturing Facility"
                                        fill className="object-cover" sizes="50vw" />
                                </div>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }} transition={{ delay: 0.4 }}
                                    className="absolute -bottom-6 -left-6 bg-white rounded-card shadow-card-h border border-provis-border-n p-4 flex items-center gap-3"
                                >
                                    <div className="w-10 h-10 bg-provis-orange-t1 rounded-full flex items-center justify-center">
                                        <span className="text-provis-orange font-black text-[9px] text-center leading-tight">WHO GMP</span>
                                    </div>
                                    <div>
                                        <div className="font-[family-name:var(--font-outfit-var)] font-bold text-[13px] text-provis-h1">GMP Certified</div>
                                        <div className="font-[family-name:var(--font-dm-var)] text-[11px] text-provis-muted">ISO 9001:2015 · Halal · Kosher</div>
                                    </div>
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }} transition={{ delay: 0.5 }}
                                    className="absolute -top-5 -right-5 w-20 h-20 bg-provis-orange rounded-full flex flex-col items-center justify-center shadow-lg text-white"
                                >
                                    <span className="font-[family-name:var(--font-outfit-var)] font-black text-[18px] leading-none">2019</span>
                                    <span className="font-[family-name:var(--font-dm-var)] text-[10px] opacity-80">Founded</span>
                                </motion.div>
                            </div>
                        </FadeUp>
                    </div>
                </div>
            </section>

            {/* ── Mission & Vision — Ultra Premium Apple-Style ── */}
            <section className="py-24 lg:py-32 bg-[#fff2eb] relative overflow-hidden">
                {/* Background ambient lighting */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                        className="absolute -left-[20%] top-[-10%] w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-provis-orange/6 blur-[120px] rounded-full pointer-events-none" />
                    <motion.div animate={{ rotate: [360, 0] }} transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
                        className="absolute -right-[10%] bottom-[-20%] w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-provis-orange/4 blur-[100px] rounded-full pointer-events-none" />
                </div>

                <div className="container relative z-10">
                    <FadeUp className="text-center mb-16 lg:mb-20">
                        <SectionLabel>Our Purpose</SectionLabel>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(36px,5vw,56px)] text-[#3d1900] tracking-[-0.04em] leading-[1.1]">
                            What We Stand For
                        </h2>
                    </FadeUp>

                    <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 max-w-[1024px] mx-auto">
                        <FadeUp delay={0.1}>
                            <div className="group relative bg-white backdrop-blur-2xl border border-provis-orange/20 rounded-[32px] p-10 lg:p-14 h-full 
                                hover:bg-provis-orange-t1 hover:border-provis-orange/30 transition-all duration-500 overflow-hidden shadow-[0_20px_60px_rgba(245,111,49,0.12)]">
                                {/* Subtle inner glow on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-provis-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative z-10">
                                    <div className="w-16 h-16 bg-provis-orange/10 rounded-[20px] flex items-center justify-center text-provis-orange mb-8 border border-provis-orange/20 shadow-inner">
                                        <Lightbulb size={32} strokeWidth={1.5} />
                                    </div>
                                    <h3 className="font-[family-name:var(--font-outfit-var)] font-black text-[28px] lg:text-[36px] text-[#3d1900] leading-tight mb-5 tracking-tight">
                                        Our Vision
                                    </h3>
                                    <p className="font-[family-name:var(--font-dm-var)] text-[#7a5034] text-[16px] lg:text-[18px] leading-[1.75] font-light">
                                        To be a trusted global leader in life sciences, advancing a healthier and more sustainable world through high-quality, scientifically rigorously developed products.
                                    </p>
                                </div>
                            </div>
                        </FadeUp>

                        <FadeUp delay={0.2}>
                            <div className="group relative bg-gradient-to-br from-provis-orange/15 to-provis-orange/5 backdrop-blur-2xl border border-provis-orange/25 rounded-[32px] p-10 lg:p-14 h-full 
                                hover:from-provis-orange/20 hover:border-provis-orange/40 transition-all duration-500 overflow-hidden shadow-[0_20px_60px_rgba(245,111,49,0.18)]">
                                {/* Subtle inner glow on hover */}
                                <div className="absolute inset-0 bg-gradient-to-tl from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative z-10">
                                    <div className="w-16 h-16 bg-provis-orange rounded-[20px] flex items-center justify-center text-white mb-8 shadow-[0_10px_30px_rgba(229,104,0,0.4)]">
                                        <Target size={32} strokeWidth={1.5} />
                                    </div>
                                    <h3 className="font-[family-name:var(--font-outfit-var)] font-black text-[28px] lg:text-[36px] text-[#3d1900] leading-tight mb-5 tracking-tight">
                                        Our Mission
                                    </h3>
                                    <p className="font-[family-name:var(--font-dm-var)] text-[#7a5034] text-[16px] lg:text-[18px] leading-[1.75] font-light">
                                        To empower the life sciences industry with superior, sustainably produced bioreagents that catalyze innovation, advancing global health and environmental well-being.
                                    </p>
                                </div>
                            </div>
                        </FadeUp>
                    </div>
                </div>
            </section>

            {/* ── PROVIS Values — Apple-level ── */}
            <section className="py-24 bg-provis-off-white overflow-hidden relative">
                {/* Giant background text */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                    <span className="font-[family-name:var(--font-outfit-var)] font-black text-[22vw] text-provis-orange/[0.04] leading-none tracking-[-0.05em]">
                        PROVIS
                    </span>
                </div>

                <div className="container relative z-10">
                    <FadeUp className="mb-16 text-center">
                        <SectionLabel>Our Values</SectionLabel>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(28px,4vw,48px)] text-provis-h1 tracking-[-0.04em]">
                            The PROVIS Promise
                        </h2>
                        <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-provis-muted mt-3 max-w-[440px] mx-auto">
                            Six principles. One commitment. Unwavering.
                        </p>
                    </FadeUp>

                    {/* Cards grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
                        {provisValues.map((v, i) => (
                            <motion.div
                                key={v.letter}
                                initial={{ opacity: 0, y: 50, scale: 0.85, filter: 'blur(6px)' }}
                                whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                                viewport={{ once: true, margin: '-40px' }}
                                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                whileHover={{
                                    y: -10,
                                    scale: 1.04,
                                    boxShadow: '0 20px 50px -10px rgba(229, 104, 0, 0.28)',
                                    transition: { duration: 0.25, ease: 'easeOut' },
                                }}
                                className="bg-white rounded-2xl border border-provis-border-n
                                    p-5 md:p-6 flex flex-col items-center text-center cursor-default"
                            >
                                {/* Big animated letter */}
                                <motion.div
                                    className="font-[family-name:var(--font-outfit-var)] font-black text-[56px] md:text-[68px]
                                        text-provis-orange leading-none mb-2 select-none"
                                    whileHover={{ scale: 1.15, rotate: -3, transition: { type: 'spring', stiffness: 400 } }}
                                >
                                    {v.letter}
                                </motion.div>

                                {/* Thin divider */}
                                <motion.div
                                    className="w-6 h-[2px] bg-provis-orange/30 rounded-full mb-2"
                                    whileHover={{ width: 32, backgroundColor: 'rgb(229 104 0)' }}
                                />

                                <div className="font-[family-name:var(--font-dm-var)] text-[12px] leading-snug">
                                    <span className="text-provis-muted">{v.word}</span>
                                    <br />
                                    <span className="font-bold text-provis-h1">{v.sub}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


            {/* ── CSR ── */}
            <section className="py-20 bg-white">
                <div className="container">
                    <FadeUp className="mb-10">
                        <SectionLabel>CSR &amp; Responsibility</SectionLabel>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(26px,4vw,40px)] text-provis-h1 tracking-[-0.03em]">Our Social Commitment</h2>
                    </FadeUp>
                    <div className="grid md:grid-cols-3 gap-5 mb-8">
                        {[
                            { icon: <HandHeart size={22} />, title: 'Gender Equality', desc: 'Over 40% of our scientific workforce are women. We actively promote STEM career pathways for young women through university partnerships.' },
                            { icon: <TreePine size={22} />, title: 'Environmental Stewardship', desc: 'All our processes are antibiotic-free, solvent-free, and animal-origin-free — minimizing ecological impact at every step of manufacturing.' },
                            { icon: <GraduationCap size={22} />, title: 'Community & Education', desc: 'Co-founded at University of Hyderabad\'s BioNest incubator — we mentor early-stage biotech startups and the next generation of scientists.' },
                        ].map((csr, i) => (
                            <FadeUp key={csr.title} delay={i * 0.08}>
                                <div className="bg-provis-off-white rounded-card p-6 h-full group hover:shadow-card-h transition-all border border-provis-border-n">
                                    <div className="w-12 h-12 bg-provis-orange-t1 rounded-[12px] flex items-center justify-center text-provis-orange mb-4 group-hover:bg-provis-orange group-hover:text-white transition-colors">
                                        {csr.icon}
                                    </div>
                                    <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[15px] text-provis-h1 mb-2">{csr.title}</h3>
                                    <p className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted leading-relaxed">{csr.desc}</p>
                                </div>
                            </FadeUp>
                        ))}
                    </div>
                    <FadeUp>
                        <div className="flex flex-wrap gap-3">
                            {['UN SDG 3 — Good Health & Well-Being', 'UN SDG 5 — Gender Equality', 'UN SDG 12 — Responsible Consumption'].map(sdg => (
                                <span key={sdg} className="font-[family-name:var(--font-outfit-var)] font-bold text-[11px] tracking-[0.08em] uppercase bg-provis-off-white border border-provis-border rounded-pill px-3 py-1.5 text-provis-orange">
                                    {sdg}
                                </span>
                            ))}
                        </div>
                    </FadeUp>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="py-14 text-center border-t border-provis-border-n">
                <FadeUp>
                    <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-provis-muted mb-6">Meet the visionary behind Provis Biolabs</p>
                    <OrangeButton href="/founder" size="lg">Meet Our Founder →</OrangeButton>
                </FadeUp>
            </section>
        </div>
        </main>
    )
}



