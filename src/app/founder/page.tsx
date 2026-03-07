'use client'
import { motion } from 'framer-motion'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import OrangeButton from '@/components/ui/OrangeButton'
import Image from 'next/image'
import { Briefcase, Award, BookOpen } from 'lucide-react'

const achievements = [
    { icon: <Briefcase size={18} />, value: '23+', label: 'Years in Biopharma' },
    // { icon: <Users size={18} />, value: '600+', label: 'Team Led' },
    { icon: <Award size={18} />, value: '20+', label: 'Biosimilars Launched' },
    // { icon: <Leaf size={18} />, value: 'AOF', label: 'Pioneer' },
    { icon: <BookOpen size={18} />, value: '10', label: 'Publications' },
    // { icon: <Mic size={18} />, value: 'Global', label: 'Speaker' },
]

export default function FounderPage() {
    return (
        <main className="flex-1 w-full">
        <div className="bg-white min-h-screen">

            {/* ── Hero — single contained section ── */}
            <section className="relative bg-[#fff9f5] pt-[120px] lg:pt-[140px] pb-16 lg:pb-0 overflow-hidden flex items-center lg:min-h-[min(100vh,860px)]">
                {/* Background layer */}
                <div className="absolute inset-0">
                    {/* Animated warm glow */}
                    <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.08, 0.15, 0.08] }}
                        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute top-0 right-[15%] w-[400px] h-[400px] bg-provis-orange rounded-full blur-[140px] pointer-events-none"
                    />
                </div>

                {/* Content — 12-col grid: text(7) + photo(5) */}
                <div className="container relative z-10 w-full mt-4 lg:mt-0">
                    <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">

                        {/* LEFT: name + message + stats */}
                        <motion.div
                            className="lg:col-span-7"
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <SectionLabel>Our Founder</SectionLabel>

                            {/* Name */}
                            <h1 className="font-[family-name:var(--font-outfit-var)] font-black
                                text-[clamp(40px,5.5vw,64px)] text-provis-h1 tracking-[-0.04em] leading-[0.9] mb-2">
                                Dr. Bala{"  "}
                                <span className="text-provis-orange italic">Reddy</span>
                            </h1>
                            <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body/70 mb-7 font-medium">
                                Founder &amp; Managing Director, Provis Biolabs
                            </p>

                            {/* Founder message */}
                            <div className="relative border-l-[3px] border-provis-orange pl-6 mb-8">
                                <div
                                    className="absolute -top-6 -left-2 font-serif text-[80px] text-provis-orange/15 leading-none select-none"
                                    aria-hidden="true"
                                >&ldquo;</div>
                                <p className="font-[family-name:var(--font-dm-var)] text-[14px] md:text-[15px]
                                    text-provis-body leading-[1.7] mb-3.5 relative z-10 max-w-[540px]">
                                    I founded Provis Biolabs in 2019 with a deep belief that India can develop and deliver
                                    world-class bioreagents to the global market. Over two decades in biopharma taught me
                                    that true innovation lies not just in creating products, but in making them accessible,
                                    reliable and sustainable.
                                </p>
                                <p className="font-[family-name:var(--font-dm-var)] text-[14px] md:text-[15px]
                                    text-provis-body leading-[1.7] mb-4 relative z-10 max-w-[540px]">
                                    Today, with several commercialized products, global partnerships and a growing
                                    commercial presence in the USA, I am proud of how far we have come. Our vision is to
                                    be a trusted global leader in life sciences, advancing a healthier and more
                                    sustainable world.
                                </p>
                                <cite className="font-[family-name:var(--font-outfit-var)] font-bold text-[13px]
                                    text-provis-orange not-italic block mt-1">
                                    — Dr. Bala Reddy
                                </cite>
                            </div>

                            {/* 6-stat grid — 3 columns × 2 rows */}
                            <div className="grid grid-cols-3 gap-3">
                                {achievements.map((a, i) => (
                                    <motion.div
                                        key={a.label}
                                        initial={{ opacity: 0, y: 16 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                                        className="bg-white/80 backdrop-blur-md border border-provis-border-n shadow-sm
                                            rounded-[16px] px-3 py-3.5 flex flex-col items-center text-center cursor-default"
                                    >
                                        <div className="text-provis-orange mb-1">{a.icon}</div>
                                        <div className="font-[family-name:var(--font-outfit-var)] font-black
                                            text-[20px] lg:text-[24px] text-provis-h1 leading-none">{a.value}</div>
                                        <div className="font-[family-name:var(--font-dm-var)] text-[11px]
                                            text-provis-body/70 mt-1 leading-snug">{a.label}</div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* RIGHT: photo — Premium Apple-level card (No Hover Animations) */}
                        <motion.div
                            className="lg:col-span-5 flex justify-center lg:justify-end items-center"
                            initial={{ opacity: 0, scale: 0.92, filter: 'blur(8px)' }}
                            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className="relative w-full max-w-[420px] mt-10 lg:mt-0">
                                {/* Ambient glow behind the image */}
                                <div className="absolute -inset-8 bg-provis-orange/10 blur-[60px] rounded-full" />

                                {/* The Main Image Card */}
                                <div
                                    className="relative aspect-[4/5] rounded-[32px] overflow-hidden border border-provis-border-n shadow-[0_30px_80px_rgba(0,0,0,0.1)] bg-white"
                                >
                                    <Image
                                        src="/images/Vinay_photos/Website/Founder/DSC05613 - 2.jpg"
                                        alt="Dr. Bala Reddy — Founder, Provis Biolabs"
                                        fill
                                        className="object-cover object-top filter brightness-[1.05] contrast-[1.02]"
                                        sizes="(max-width: 1024px) 100vw, 420px"
                                        priority
                                    />
                                    {/* Subtle inner shadow / glass thickness */}
                                    <div className="absolute inset-0 ring-1 ring-inset ring-provis-border-n rounded-[32px] pointer-events-none" />
                                    {/* Removed dark gradient overlay for a brighter founder image */}
                                </div>

                                {/* Floating frosted-glass badge (Light Theme) */}

                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── Biography ── */}
            <section className="py-20">
                <div className="container max-w-[920px]">
                    <FadeUp className="mb-10">
                        <SectionLabel>Biography</SectionLabel>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black
                            text-[clamp(26px,4vw,40px)] text-provis-h1 tracking-[-0.03em] mb-10">
                            A Visionary in Biopharma
                        </h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body leading-[1.8]">
                                <strong className="text-provis-h1">Dr. Bala Reddy</strong> is a visionary biopharma
                                leader with over <span className="text-provis-orange font-bold">23 years of
                                    experience</span> in the biopharmaceutical industry. He founded Provis Biolabs in
                                2019, and within just 3 years successfully developed and commercialized recombinant
                                bio-products addressing critical unmet needs in life sciences.
                            </p>
                            <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body leading-[1.8]">
                                Before founding Provis, Dr. Reddy established{' '}
                                <strong className="text-provis-h1">Hetero Biopharma Ltd</strong> in 2009 and led a
                                team of 600+ professionals across R&amp;D to commercial operations — driving 20+
                                biosimilars (proteins &amp; mAbs), vaccines, and human plasma-derived products to
                                market, while pioneering single-use bioprocess technologies.
                            </p>
                        </div>
                    </FadeUp>
                </div>
            </section>
            {/* ── CTA ── */}
            <section className="py-14 text-center border-t border-provis-border-n">
                <FadeUp>
                    <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-provis-body/70 mb-6">
                        Interested in exploring strategic partnerships or discussing the future of biopharma?
                    </p>
                    <OrangeButton href="/contact?type=business-enquiry" size="md">Connect with Dr. Reddy</OrangeButton>
                </FadeUp>
            </section>
        </div>
        </main>
    )
}





