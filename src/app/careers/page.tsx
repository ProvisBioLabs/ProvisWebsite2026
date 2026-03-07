'use client'
import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeUp from '@/components/ui/FadeUp'
import OrangeButton from '@/components/ui/OrangeButton'
import Image from 'next/image'
import { Microscope, Users, GraduationCap, ArrowUpRight, MapPin, Mail, Zap, Heart } from 'lucide-react'

const perks = [
    { icon: <Microscope size={24} />, title: 'Cutting-Edge Science', desc: 'Work with state-of-the-art bioreactors and advanced analytical equipment on truly innovative projects.' },
    { icon: <GraduationCap size={24} />, title: 'Continuous Learning', desc: 'We encourage academic publishing, conference attendance, and continuous skill development.' },
    { icon: <Users size={24} />, title: 'Collaborative Culture', desc: 'Join a diverse team of 81+ scientists and experts working in a flat, high-performance environment.' },
    { icon: <Heart size={24} />, title: 'Inclusive Workplace', desc: 'Over 40% women scientists. We actively promote STEM careers for all backgrounds and genders.' },
]

const locations = [
    { flag: '🇮🇳', city: 'Hyderabad', country: 'India', role: 'R&D, Manufacturing, Quality, Regulatory' },
]

export default function CareersPage() {
    return (
        <main className="flex-1 w-full">
        <div className="bg-white min-h-screen">
            {/* Hero */}
            <section className="relative overflow-hidden bg-white pt-[100px] pb-16 lg:pb-24 lg:pt-[140px]">
                <div className="container relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-[640px]">
                        <SectionLabel>Careers at Provis Biolabs</SectionLabel>
                        <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(44px,6vw,68px)]
                            text-provis-h1 tracking-[-0.04em] leading-[0.95] mb-6">
                            Do the Best Work<br />
                            <span className="text-provis-orange italic">of Your Life.</span>
                        </h1>
                        <p className="font-[family-name:var(--font-dm-var)] text-[18px] text-provis-body leading-[1.75] max-w-[500px] mb-10">
                            At Provis Biolabs, we are tackling some of the most complex challenges in
                            biomanufacturing. We&apos;re looking for brilliant, driven individuals to join
                            our team in Hyderabad, India.
                        </p>

                        <div className="flex flex-wrap items-center gap-4 mb-16">
                            <OrangeButton href="mailto:careers@provisbiolabs.com" size="lg">
                                Send Open Application
                            </OrangeButton>
                            <a href="#openings"
                                className="inline-flex items-center gap-2 border-2 border-provis-border-n text-provis-h1
                                px-7 py-3.5 rounded-pill font-[family-name:var(--font-outfit-var)] font-bold text-[15px]
                                hover:border-provis-h1 hover:bg-provis-h1/5 backdrop-blur-sm transition-all">
                                View Openings
                            </a>
                        </div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                            className="flex flex-wrap gap-10 pt-8 border-t border-provis-border-n"
                        >
                            {[['81+', 'Scientists & Experts'], ['40%+', 'Women in STEM'], ['1', 'State-of-the-Art Facility']].map(([v, l]) => (
                                <div key={l}>
                                    <div className="font-[family-name:var(--font-outfit-var)] font-black text-[36px] text-provis-h1 leading-none tracking-[-0.04em]">{v}</div>
                                    <div className="font-[family-name:var(--font-dm-var)] text-[12px] text-provis-muted mt-1">{l}</div>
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
                        <Image src="/images/Vinay_photos/Intro images/empty-science-laboratory-with-professional-tools-f-2023-11-27-05-28-54-utc.jpg" alt="Provis Biolabs Lab Team"
                            fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" priority />
                        <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-[40px] pointer-events-none" />
                    </motion.div>

                </div>
            </section>

            {/* Why join */}
            <section className="py-20 bg-provis-off-white">
                <div className="container">
                    <FadeUp className="mb-12 text-center max-w-2xl mx-auto">
                        <SectionLabel>Life at Provis</SectionLabel>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(26px,4vw,40px)]
                            text-provis-h1 tracking-[-0.03em]">Why Scientists Choose Provis</h2>
                    </FadeUp>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {perks.map((p, i) => (
                            <FadeUp key={p.title} delay={i * 0.08}>
                                <div className="bg-white rounded-card p-7 h-full group hover:shadow-card-h transition-all border border-provis-border-n text-center">
                                    <div className="w-14 h-14 bg-provis-orange-t1 rounded-full flex items-center justify-center
                                        text-provis-orange mx-auto mb-4 group-hover:bg-provis-orange group-hover:text-white transition-colors">
                                        {p.icon}
                                    </div>
                                    <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[15px] text-provis-h1 mb-2">{p.title}</h3>
                                    <p className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted leading-relaxed">{p.desc}</p>
                                </div>
                            </FadeUp>
                        ))}
                    </div>
                </div>
            </section>

            {/* Locations */}
            <section className="py-16 border-y border-provis-border-n">
                <div className="container">
                    <FadeUp className="mb-10">
                        <SectionLabel>Where We Work</SectionLabel>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(24px,3.5vw,36px)] text-provis-h1 tracking-[-0.03em]">Our Global Locations</h2>
                    </FadeUp>
                    <div className="grid grid-cols-1 max-w-xl gap-5">
                        {locations.map((l, i) => (
                            <FadeUp key={l.city} delay={i * 0.1}>
                                <div className="bg-provis-off-white rounded-section p-8 border border-provis-border-n group hover:border-provis-orange/30 hover:shadow-card-h transition-all">
                                    <div className="text-[36px] mb-4">{l.flag}</div>
                                    <h3 className="font-[family-name:var(--font-outfit-var)] font-black text-[22px] text-provis-h1 mb-1">{l.city}</h3>
                                    <div className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted mb-3">{l.country}</div>
                                    <div className="flex items-start gap-2">
                                        <Zap size={13} className="text-provis-orange mt-0.5 shrink-0" />
                                        <span className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-body">{l.role}</span>
                                    </div>
                                </div>
                            </FadeUp>
                        ))}
                    </div>
                </div>
            </section>

            {/* Open positions */}
            <section id="openings" className="py-20">
                <div className="container max-w-[860px]">
                    <FadeUp>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[28px] text-provis-h1
                            tracking-[-0.03em] mb-6 border-b border-provis-border-n pb-4">Open Positions</h2>

                        <div className="text-center py-16 bg-provis-off-white rounded-section border-2 border-dashed border-provis-border-n">
                            <div className="text-[40px] mb-3">🔬</div>
                            <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[18px] text-provis-h1 mb-2">
                                No Current Openings Listed
                            </h3>
                            <p className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-body max-w-[400px] mx-auto mb-6">
                                We&apos;re not actively recruiting for specific roles right now, but we are always on
                                the lookout for exceptional talent. Send us your resume!
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <a href="mailto:careers@provisbiolabs.com"
                                    className="inline-flex items-center gap-2 font-[family-name:var(--font-outfit-var)] font-bold text-[14px]
                                    bg-provis-orange text-white px-6 py-3 rounded-pill hover:bg-provis-orange-lt transition-colors group">
                                    <Mail size={15} />
                                    Submit your resume
                                    <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </a>
                                <a href="https://www.linkedin.com/company/provis-biolabs-private-limited"
                                    target="_blank" rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 font-[family-name:var(--font-outfit-var)] font-bold text-[14px]
                                    text-provis-orange border-2 border-provis-orange/30 px-6 py-3 rounded-pill hover:border-provis-orange/60 transition-colors">
                                    Follow on LinkedIn
                                    <ArrowUpRight size={14} />
                                </a>
                            </div>
                            <div className="mt-8 flex items-center gap-2 justify-center">
                                <MapPin size={13} className="text-provis-muted" />
                                <span className="font-[family-name:var(--font-dm-var)] text-[12px] text-provis-muted">careers@provisbiolabs.com</span>
                            </div>
                        </div>
                    </FadeUp>
                </div>
            </section>
        </div>
        </main>
    )
}




