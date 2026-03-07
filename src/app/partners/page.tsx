'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeUp from '@/components/ui/FadeUp'
import ContactForm from '@/components/forms/ContactForm'
import Image from 'next/image'
import { MapPin, Phone, Mail, ArrowUpRight, Globe2 } from 'lucide-react'
import { partnerRegions } from '@/data/partners'

export default function PartnersPage() {
    const [selectedRegion, setSelectedRegion] = useState(partnerRegions[0].id)
    const activeRegion = partnerRegions.find(r => r.id === selectedRegion)!

    const byCountry = activeRegion.partners.reduce((acc, partner) => {
        if (!acc[partner.country]) acc[partner.country] = []
        acc[partner.country].push(partner)
        return acc
    }, {} as Record<string, typeof activeRegion.partners>)

    return (
        <main className="flex-1 w-full">
        <div className="bg-white min-h-screen">

            {/* ── Hero ── */}
            <section className="relative overflow-hidden pt-[140px] pb-28 bg-provis-h1">
                <div className="absolute inset-0">
                    <Image src="/images/hq_building.png" alt="Provis Biolabs HQ"
                        fill className="object-cover opacity-20" sizes="100vw" priority />
                    <div className="absolute inset-0 bg-gradient-to-r from-provis-h1/95 via-provis-h1/80 to-provis-h1/40" />
                    <div className="absolute inset-0 bg-gradient-to-t from-provis-h1 via-transparent to-provis-h1/40" />
                    <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.12, 0.22, 0.12] }}
                        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute bottom-0 right-10 w-[500px] h-[500px] bg-provis-orange rounded-full blur-[140px] pointer-events-none" />
                    <motion.div animate={{ scale: [1, 1.15, 1], opacity: [0.06, 0.14, 0.06] }}
                        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
                        className="absolute top-0 left-20 w-[400px] h-[400px] bg-blue-400 rounded-full blur-[130px] pointer-events-none" />
                </div>
                <div className="container relative z-10 max-w-[860px]">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                        <SectionLabel>Partners</SectionLabel>
                        <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(38px,6vw,66px)] text-white tracking-[-0.04em] leading-[0.95] mb-6">
                            Global Reach.
                        </h1>
                        <p className="font-[family-name:var(--font-dm-var)] text-[16px] md:text-[18px] text-white/80 leading-[1.75] max-w-[680px]">
                            At Provis Biolabs, we value strong collaborations and trusted partnerships. We work closely with authorized partners who help us reach customers globally with local support, reliable delivery and expert advice.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ── Partners Directory ── */}
            <section className="py-24 bg-[#F5F5F7]">
                <div className="container">

                    <FadeUp className="mb-14 max-w-2xl">
                        <SectionLabel>Our Network</SectionLabel>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(28px,4vw,42px)] text-provis-h1 tracking-[-0.03em] mb-4">
                            Find an Authorized Partner
                        </h2>
                        <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-provis-body leading-relaxed">
                            Select your region to discover the authorized partner serving your area.
                        </p>
                    </FadeUp>

                    {/* ── Region Tabs ── */}
                    <FadeUp delay={0.1} className="mb-16">
                        <div className="flex flex-wrap gap-3">
                            {partnerRegions.map(region => (
                                <button
                                    key={region.id}
                                    onClick={() => setSelectedRegion(region.id)}
                                    className={`px-8 py-3 rounded-full font-[family-name:var(--font-outfit-var)] font-bold text-[14px] tracking-wide transition-all duration-300 ${selectedRegion === region.id
                                        ? 'bg-provis-h1 text-white shadow-lg'
                                        : 'bg-white border border-provis-border-n text-provis-body hover:border-provis-h1 hover:text-provis-h1'
                                        }`}
                                >
                                    {region.label}
                                </button>
                            ))}
                        </div>
                    </FadeUp>

                    {/* ── Country + Partner Cards ── */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedRegion}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-28"
                        >
                            {Object.entries(byCountry).map(([country, partners]) => (
                                <div key={country} className="pt-2">

                                    {/* Country heading */}
                                    <div className="flex items-center gap-4 mb-12">
                                        <div className="w-9 h-9 rounded-full bg-provis-orange/10 flex items-center justify-center shrink-0">
                                            <Globe2 size={18} className="text-provis-orange" />
                                        </div>
                                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[22px] text-provis-h1">
                                            {country}
                                        </h2>
                                        <div className="flex-1 h-[1.5px] bg-gradient-to-r from-provis-border-n to-transparent" />
                                    </div>

                                    {/* Cards grid */}
                                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
                                        {partners.map((partner, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, y: 16 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: idx * 0.07, duration: 0.3 }}
                                                className="group bg-white rounded-[20px] overflow-hidden border border-provis-border-n shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
                                            >
                                                {/* ── Logo panel ── */}
                                                <div className="relative h-[150px] w-full bg-white flex items-center justify-center px-10 border-b border-provis-border-n">
                                                    {partner.logo ? (
                                                                                                                <Image
                                                            src={partner.logo}
                                                            alt={`${partner.name} logo`}
                                                            width={180}
                                                            height={90}
                                                            className="max-h-[90px] max-w-[180px] w-auto h-auto object-contain select-none group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                                                            unoptimized
                                                        />
                                                    ) : (
                                                        <span className="font-[family-name:var(--font-outfit-var)] font-black text-[64px] text-provis-h1/10 select-none leading-none">
                                                            {partner.name.charAt(0)}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* ── Card body ── */}
                                                <div className="flex flex-col flex-1 p-6">
                                                    <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[16px] text-provis-h1 leading-snug mb-4">
                                                        {partner.name}
                                                    </h3>

                                                    <div className="flex flex-col gap-2.5 flex-1 font-[family-name:var(--font-dm-var)] text-[13px] text-gray-400">
                                                        <div className="flex gap-2 items-start">
                                                            <MapPin size={13} className="shrink-0 mt-0.5 text-gray-300 group-hover:text-provis-orange transition-colors" />
                                                            <span className="leading-[1.55]">{partner.address}</span>
                                                        </div>
                                                        {partner.phone.map(p => (
                                                            <div key={p} className="flex gap-2 items-center">
                                                                <Phone size={13} className="shrink-0 text-gray-300 group-hover:text-provis-orange transition-colors" />
                                                                <a href={`tel:${p.replace(/[\s()-]/g, '')}`} className="hover:text-provis-h1 transition-colors">{p}</a>
                                                            </div>
                                                        ))}
                                                        {partner.email.map(e => (
                                                            <div key={e} className="flex gap-2 items-center min-w-0">
                                                                <Mail size={13} className="shrink-0 text-gray-300 group-hover:text-provis-orange transition-colors" />
                                                                <a href={`mailto:${e}`} className="hover:text-provis-h1 transition-colors truncate">{e}</a>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    {partner.website && (
                                                        <div className="mt-5 pt-4 border-t border-provis-border-n flex items-center">
                                                            <a
                                                                href={partner.website.startsWith('http') ? partner.website : `https://${partner.website}`}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="inline-flex items-center gap-1.5 text-[13px] font-[family-name:var(--font-outfit-var)] font-bold text-provis-orange hover:gap-3 transition-all duration-200"
                                                            >
                                                                Visit Website
                                                                <ArrowUpRight size={14} />
                                                            </a>
                                                        </div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            {/* ── Become a Partner ── */}
            <section className="py-24 bg-white">
                <div className="container max-w-4xl">
                    <div className="bg-provis-orange-t1 rounded-section p-8 md:p-12 mb-12 text-center border border-provis-orange/20">
                        <SectionLabel className="justify-center">Become a Partner</SectionLabel>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(24px,3vw,32px)] text-provis-h1 tracking-[-0.03em] mb-4">
                            Don&apos;t see your region? Want to represent us?
                        </h2>
                        <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-provis-body max-w-2xl mx-auto">
                            We are continuously expanding our footprint. If you are a distributor or agent interested in adding Provis Biolabs products to your portfolio, please reach out via the form below.
                        </p>
                    </div>
                    <FadeUp>
                        <ContactForm />
                    </FadeUp>
                </div>
            </section>
        </div>
        </main>
    )
}






