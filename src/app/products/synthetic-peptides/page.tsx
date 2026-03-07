import { Metadata } from 'next'
import Link from 'next/link'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import OrangeButton from '@/components/ui/OrangeButton'
import {
    ChevronRight, FlaskConical, CheckCircle2, Layers, Sparkles,
    Microscope, ArrowUpRight, Leaf, ShieldCheck, Globe, Clock, Award
} from 'lucide-react'

export const metadata: Metadata = {
    title: 'Synthetic Peptides — End-to-End Peptide Solutions | Provis Biolabs',
    description: 'Provis Biolabs offers comprehensive peptide synthesis services — custom research peptides, peptide APIs, cosmetic peptides, and impurity standards — from discovery to commercial scale.',
}

const synthesisMethod = [
    {
        name: 'Solid Phase Peptide Synthesis (SPPS)',
        desc: 'Efficient and fast for routine and longer peptide sequences, ideal for high-throughput requirements.',
    },
    {
        name: 'Liquid Phase Peptide Synthesis (LPPS)',
        desc: 'Better scalability and control for high-purity peptides, especially for challenging sequences or modified peptides.',
    },
    {
        name: 'Hybrid Peptide Synthesis (HPS)',
        desc: 'Combines the strengths of both SPPS and LPPS to optimize production of complex peptides at scale.',
    },
]

const modifications = [
    'Cyclization (lactam, disulfide, thioether, head-to-tail, stapled)',
    'Conjugation (PEG, lipid, fluorescent probes, biotin, carrier proteins)',
    'Backbone modifications (N-alkylation, D-amino acids, peptidomimetics)',
    'Acetylation, amidation, phosphorylation, methylation',
    'Multiple disulfide bond formation',
]

const therapeuticAreas = [
    'Oncology', 'Metabolic Disorders', 'Infectious Diseases',
    'Cardiovascular Health', 'Neurological Disorders', 'Immunotherapy',
]

const cosmeticApplications = [
    'Collagen and elastin stimulation for improved skin firmness and elasticity',
    'Reduction of fine lines and wrinkles through neurotransmission modulation',
    'Skin brightening and hyperpigmentation correction',
    'Antimicrobial and wound healing properties',
    'Hair growth regulation and melanin stimulation for color maintenance',
    'Anti-inflammatory and cell-signaling functions',
]

const whyUs = [
    { icon: <ShieldCheck size={22} />, title: 'cGMP Manufacturing', desc: 'Bulk peptide production in a certified facility with rigorous quality controls' },
    { icon: <Layers size={22} />, title: 'Scale-Up Expertise', desc: 'Seamless transition from gram-scale to multi-gram and commercial quantities' },
    { icon: <Microscope size={22} />, title: 'Purification Excellence', desc: 'HPLC purification achieving purity levels exceeding 99%' },
    { icon: <Clock size={22} />, title: 'Fast Turnaround', desc: 'Efficient processes to deliver on time without compromising quality' },
    { icon: <Sparkles size={22} />, title: 'Expert Consultation', desc: 'Personalized support from experienced peptide chemists at every stage' },
    { icon: <Globe size={22} />, title: 'Global Quality Standards', desc: 'WHO-GMP, ISO 9001:2015 certified with comprehensive documentation' },
]

export default function SyntheticPeptidesPage() {
    return (
        <main className="flex-1 w-full">
        <section className="pt-[128px] pb-24 bg-white min-h-screen">
            <div className="container max-w-[960px]">

                {/* Breadcrumbs */}
                <FadeUp>
                    <nav className="flex items-center gap-1.5 mb-8 text-[13px]">
                        <Link href="/" className="text-provis-muted hover:text-provis-orange transition-colors font-[family-name:var(--font-dm-var)]">Home</Link>
                        <ChevronRight size={12} className="text-provis-muted" />
                        <Link href="/products" className="text-provis-muted hover:text-provis-orange transition-colors font-[family-name:var(--font-dm-var)]">Products</Link>
                        <ChevronRight size={12} className="text-provis-muted" />
                        <span className="text-provis-orange font-[family-name:var(--font-dm-var)] font-semibold">Synthetic Peptides</span>
                    </nav>
                </FadeUp>

                {/* ── Hero ── */}
                <FadeUp className="mb-14">
                    <div className="flex items-center gap-2 mb-5 flex-wrap">
                        <span className="text-[10px] font-[family-name:var(--font-outfit-var)] font-bold tracking-[0.07em] uppercase bg-provis-orange-t1 text-provis-orange px-2.5 py-1 rounded">Synthetic Peptides</span>
                        <span className="text-[10px] font-[family-name:var(--font-outfit-var)] font-bold tracking-[0.07em] uppercase bg-provis-orange text-white px-2.5 py-1 rounded">NEW</span>
                        <span className="flex items-center gap-1 text-[10px] font-[family-name:var(--font-outfit-var)] font-bold text-provis-orange bg-green-50 border border-green-200 px-2.5 py-1 rounded">
                            <Leaf size={11} /> Animal Origin Free
                        </span>
                        <span className="text-[10px] font-[family-name:var(--font-outfit-var)] font-bold bg-provis-orange-t1 text-provis-orange px-2.5 py-1 rounded">cGMP Grade</span>
                    </div>
                    <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(30px,5vw,50px)] text-provis-h1 tracking-[-0.03em] leading-[1.05] mb-4">
                        Synthetic Peptides
                    </h1>
                    <p className="font-[family-name:var(--font-dm-var)] text-[17px] text-provis-body leading-[1.75] max-w-[720px] mb-6">
                        End-to-End Peptide Solutions from Discovery to Commercial Scale
                    </p>
                    <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-muted leading-[1.8] max-w-[720px]">
                        Provis Biolabs offers comprehensive peptide synthesis services, combining deep chemistry expertise with cGMP manufacturing capabilities. From custom research-grade peptides to commercial-scale peptide APIs, we deliver high-quality products tailored to meet the diverse needs of pharmaceutical, biotechnology, and cosmetic industries worldwide.
                    </p>
                </FadeUp>

                {/* ── 1. Custom Peptide Synthesis ── */}
                <FadeUp className="mb-12">
                    <div className="bg-provis-off-white rounded-section p-8 border border-provis-border-n">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-9 h-9 bg-provis-orange/10 rounded-xl flex items-center justify-center text-provis-orange">
                                <FlaskConical size={18} />
                            </div>
                            <SectionLabel>01</SectionLabel>
                        </div>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(22px,3vw,30px)] text-provis-h1 tracking-tight mb-3">
                            Custom Peptide Synthesis
                        </h2>
                        <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body leading-[1.75] mb-8 max-w-[680px]">
                            We provide reliable custom peptide synthesis services for research, preclinical, and clinical applications. Our experienced team of peptide chemists handles everything from simple linear sequences to complex modified peptides, delivering at purity levels up to &gt;99%.
                        </p>

                        {/* Synthesis Methods */}
                        <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[14px] uppercase tracking-[0.08em] text-provis-muted mb-4">
                            Synthesis Methods
                        </h3>
                        <div className="grid md:grid-cols-3 gap-4 mb-10">
                            {synthesisMethod.map((m, i) => (
                                <div key={i} className="bg-white rounded-[14px] border border-provis-border-n p-5 hover:border-provis-orange/40 hover:shadow-md transition-all">
                                    <div className="w-7 h-7 rounded-full bg-provis-orange text-white flex items-center justify-center font-[family-name:var(--font-outfit-var)] font-black text-[12px] mb-3">
                                        {i + 1}
                                    </div>
                                    <h4 className="font-[family-name:var(--font-outfit-var)] font-bold text-[13px] text-provis-h1 mb-2 leading-snug">{m.name}</h4>
                                    <p className="font-[family-name:var(--font-dm-var)] text-[12px] text-provis-muted leading-relaxed">{m.desc}</p>
                                </div>
                            ))}
                        </div>

                        {/* Peptide Modifications */}
                        <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[14px] uppercase tracking-[0.08em] text-provis-muted mb-4">
                            Peptide Modifications
                        </h3>
                        <p className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-body mb-4">
                            We support a wide range of modifications to enhance peptide functionality and pharmacological properties:
                        </p>
                        <ul className="flex flex-col gap-3">
                            {modifications.map((m, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <CheckCircle2 size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                    <span className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-body">{m}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </FadeUp>

                {/* ── 2. Peptide APIs ── */}
                <FadeUp className="mb-12">
                    <div className="bg-provis-off-white rounded-section p-8 border border-provis-border-n">
                        <div className="flex items-center gap-3 mb-2">
                            <SectionLabel className="[&>span]:bg-white/10 [&>span]:text-provis-orange [&>span]:border-white/10">02</SectionLabel>
                        </div>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(22px,3vw,30px)] tracking-tight mb-3">
                            Peptide APIs
                        </h2>
                        <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body leading-[1.75] mb-8 max-w-[680px]">
                            Provis Biolabs manufactures peptide Active Pharmaceutical Ingredients (APIs) under cGMP conditions for therapeutic applications across multiple disease areas. Our capabilities span from process development and scale-up to commercial-scale manufacturing, ensuring consistent quality and regulatory compliance at every stage.
                        </p>
                        <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[13px] uppercase tracking-[0.08em] text-provis-muted mb-4">Therapeutic Areas</h3>
                        <div className="flex flex-wrap gap-2 mb-10">
                            {therapeuticAreas.map(a => (
                                <span key={a} className="font-[family-name:var(--font-outfit-var)] font-bold text-[12px] bg-white text-provis-h1 border border-provis-border-n px-4 py-2 rounded-full">
                                    {a}
                                </span>
                            ))}
                        </div>

                        {/* Impurities callout */}
                        <div className="bg-white border border-provis-border-n rounded-[14px] p-6">
                            <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[16px] text-provis-h1 mb-2">Peptide API Impurities</h3>
                            <p className="font-[family-name:var(--font-dm-var)] text-[13.5px] text-provis-body leading-[1.75]">
                                We synthesize and supply well-characterized peptide impurity standards essential for analytical method development, process validation, and regulatory submissions. Our impurity reference standards are manufactured with high purity and come with comprehensive Certificates of Analysis, supporting your quality control and compliance needs.
                            </p>
                        </div>
                    </div>
                </FadeUp>

                {/* ── 3. Cosmetic Peptides ── */}
                <FadeUp className="mb-12">
                    <div className="bg-provis-off-white rounded-section p-8 border border-provis-border-n">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-9 h-9 bg-provis-orange/10 rounded-xl flex items-center justify-center text-provis-orange">
                                <Sparkles size={18} />
                            </div>
                            <SectionLabel>03</SectionLabel>
                        </div>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(22px,3vw,30px)] text-provis-h1 tracking-tight mb-3">
                            Cosmetic Peptides
                        </h2>
                        <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body leading-[1.75] mb-6 max-w-[680px]">
                            Peptides have emerged as powerful active ingredients in modern skincare and haircare formulations. Provis Biolabs develops and manufactures high-purity cosmetic peptides designed to deliver targeted biological effects for premium personal care products.
                        </p>
                        <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[13px] uppercase tracking-[0.08em] text-provis-muted mb-4">Applications</h3>
                        <ul className="grid md:grid-cols-2 gap-3">
                            {cosmeticApplications.map((a, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 rounded-full bg-provis-orange shrink-0 mt-2" />
                                    <span className="font-[family-name:var(--font-dm-var)] text-[13.5px] text-provis-body leading-relaxed">{a}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </FadeUp>

                {/* ── Why Provis Biolabs ── */}
                <FadeUp className="mb-14">
                    <SectionLabel>Why Provis Biolabs</SectionLabel>
                    <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(24px,3.5vw,34px)] text-provis-h1 tracking-[-0.02em] mb-8">
                        Built for Scale. Designed for Quality.
                    </h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {whyUs.map((w, i) => (
                            <div key={i} className="bg-white border border-provis-border-n rounded-[16px] p-6 hover:shadow-card-h hover:border-provis-border transition-all group">
                                <div className="w-11 h-11 bg-provis-orange-t1 rounded-[12px] flex items-center justify-center text-provis-orange mb-4 group-hover:bg-provis-orange group-hover:text-white transition-colors">
                                    {w.icon}
                                </div>
                                <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[15px] text-provis-h1 mb-1.5">{w.title}</h3>
                                <p className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted leading-relaxed">{w.desc}</p>
                            </div>
                        ))}
                    </div>
                </FadeUp>

                {/* ── CTA ── */}
                <FadeUp>
                    <div className="bg-provis-orange-t1 border border-provis-orange/20 rounded-section p-8 text-center">
                        <div className="flex items-center justify-center gap-2 mb-3">
                            <Award size={18} className="text-provis-orange" />
                            <span className="font-[family-name:var(--font-outfit-var)] font-bold text-[12px] text-provis-orange uppercase tracking-[0.1em]">
                                WHO-GMP · ISO 9001:2015 · cGMP Certified
                            </span>
                        </div>
                        <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[clamp(20px,3vw,26px)] text-provis-h1 mb-2">
                            Partner with us for your peptide needs.
                        </h3>
                        <p className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-body mb-6">
                            Contact us to discuss your peptide requirements — from microgram discovery quantities to commercial API scale.
                        </p>
                        <OrangeButton href="/contact?type=business-enquiry" size="lg">
                            Business Enquiry <ArrowUpRight size={16} />
                        </OrangeButton>
                    </div>
                </FadeUp>

                <div className="mt-10">
                    <Link href="/products" className="inline-flex items-center gap-2 font-[family-name:var(--font-outfit-var)] font-bold text-[13px] text-provis-orange hover:text-provis-orange-lt transition-colors">
                        ← Back to All Products
                    </Link>
                </div>
            </div>
        </section>
        </main>
    )
}





