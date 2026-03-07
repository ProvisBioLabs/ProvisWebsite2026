import { Metadata } from 'next'
import Link from 'next/link'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import OrangeButton from '@/components/ui/OrangeButton'
import {
    ChevronRight, CheckCircle2, FlaskConical, Microscope,
    Dna, ArrowUpRight, Award, Building2
} from 'lucide-react'

export const metadata: Metadata = {
    title: 'Biosimilars — End-to-End Development Expertise | Provis Biolabs',
    description: 'Provis Biolabs offers comprehensive biosimilar development from early discovery through commercial manufacturing using E. coli and CHO expression systems.',
}

const capabilities = [
    { label: 'Late Discovery & Feasibility Studies', desc: 'Target validation, construct design and expression system selection' },
    { label: 'Cell Line Development', desc: 'Stable, high-yielding clones for both microbial and mammalian platforms' },
    { label: 'Process Development', desc: 'Upstream and downstream optimization for commercial-scale manufacturing' },
    { label: 'Analytical Development', desc: 'Comprehensive characterization, comparability and biosimilarity assessment' },
    { label: 'Non-GMP to cGMP Manufacturing', desc: 'Scalable production to support preclinical through clinical supply and IND filing' },
]

const choFeatures = [
    'CHO cell line development and optimization',
    'Advanced bioprocessing for glycosylation control',
    'Post-translational modification profiling',
    'Biosimilarity and comparability frameworks',
]

const ecoliFeatures = [
    'High-density bacterial fermentation',
    'Cost-effective production models',
    'Rapid development timelines',
    'Established purification and refolding strategies',
]

const therapeuticAreas = [
    { area: 'Oncology', desc: 'Monoclonal antibodies and targeted biologics' },
    { area: 'Metabolic Disorders', desc: 'Hormone therapies and enzyme replacements' },
    { area: 'Rheumatoid Arthritis & Autoimmune', desc: 'Anti-inflammatory biologics' },
    { area: 'Bone Health (Osteoporosis)', desc: 'Bone metabolism regulators' },
]

const provenStats = [
    { value: '20+', label: 'Complex Biosimilars Developed' },
    { value: '2', label: 'Expression Platforms (CHO + E. coli)' },
    { value: 'Global', label: 'Regulatory Approvals' },
]

export default function BiosimilarsPage() {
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
                        <span className="text-provis-orange font-[family-name:var(--font-dm-var)] font-semibold">Biosimilars</span>
                    </nav>
                </FadeUp>

                {/* ── Hero ── */}
                <FadeUp className="mb-14">
                    <div className="flex items-center gap-2 mb-5 flex-wrap">
                        <span className="text-[10px] font-[family-name:var(--font-outfit-var)] font-bold tracking-[0.07em] uppercase bg-provis-orange-t1 text-provis-orange px-2.5 py-1 rounded">Biosimilars</span>
                        <span className="text-[10px] font-[family-name:var(--font-outfit-var)] font-bold bg-provis-orange-t1 text-provis-orange px-2.5 py-1 rounded">cGMP Grade</span>
                    </div>
                    <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(30px,5vw,50px)] text-provis-h1 tracking-[-0.03em] leading-[1.05] mb-4">
                        Biosimilars
                    </h1>
                    <p className="font-[family-name:var(--font-dm-var)] text-[17px] text-provis-body leading-[1.75] max-w-[720px] mb-4">
                        End-to-End Expertise for Biosimilar Development
                    </p>
                    <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-muted leading-[1.8] max-w-[720px]">
                        Provis offers comprehensive biosimilar development services spanning the complete product lifecycle from early discovery through commercial manufacturing. Our capabilities in Microbial (E. coli) and Mammalian (CHO) expression systems enable us to support diverse therapeutic proteins across multiple complexity levels and therapeutic areas.
                    </p>
                </FadeUp>

                {/* ── Proven Stats ── */}
                <FadeUp className="mb-12">
                    <div className="grid grid-cols-3 gap-4">
                        {provenStats.map((s, i) => (
                            <div key={i} className="bg-provis-off-white text-provis-h1 rounded-[16px] p-6 text-center border border-provis-border-n">
                                <div className="font-[family-name:var(--font-outfit-var)] font-black text-[32px] text-provis-orange mb-1">{s.value}</div>
                                <div className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-body leading-snug">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </FadeUp>

                {/* ── Proven Expertise ── */}
                <FadeUp className="mb-12">
                    <div className="bg-provis-off-white rounded-section p-8 border border-provis-border-n">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-9 h-9 bg-provis-orange/10 rounded-xl flex items-center justify-center text-provis-orange">
                                <Award size={18} />
                            </div>
                            <SectionLabel>Proven Track Record</SectionLabel>
                        </div>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(20px,3vw,28px)] text-provis-h1 tracking-tight mb-3">
                            Proven Biosimilar Development Expertise
                        </h2>
                        <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body leading-[1.75] mb-6 max-w-[680px]">
                            Our team brings demonstrated experience in successfully developing and commercializing <strong>20+ Complex biosimilars</strong> (proteins and monoclonal antibodies) with proven capabilities in:
                        </p>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {['Accelerated development timelines', 'Global regulatory approvals', 'International technology licensing and partnerships', 'Complex biologics from development to commercial launch'].map((item, i) => (
                                <div key={i} className="flex items-start gap-3 bg-white border border-provis-border-n rounded-[12px] p-4">
                                    <CheckCircle2 size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                    <span className="font-[family-name:var(--font-dm-var)] text-[13.5px] text-provis-body">{item}</span>
                                </div>
                            ))}
                        </div>
                        <p className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-muted mt-5 italic">
                            This experience enables us to deliver de-risked biosimilar programs with confidence and speed.
                        </p>
                    </div>
                </FadeUp>

                {/* ── Integrated R&D Platform ── */}
                <FadeUp className="mb-12">
                    <div className="bg-provis-off-white rounded-section p-8 border border-provis-border-n">
                        <div className="flex items-center gap-3 mb-4">
                            <SectionLabel>Integrated Platform</SectionLabel>
                        </div>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(20px,3vw,28px)] text-provis-h1 tracking-tight mb-3">
                            Our Integrated R&D Platform
                        </h2>
                        <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body leading-[1.75] mb-8 max-w-[680px]">
                            As a fully integrated biologics development partner, we support programs from target validation to regulatory filing, with a focus on quality, scalability and GMP readiness.
                        </p>
                        <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[13px] uppercase tracking-[0.08em] text-provis-muted mb-5">Our Service Capabilities Include</h3>
                        <div className="flex flex-col gap-3">
                            {capabilities.map((c, i) => (
                                <div key={i} className="flex items-start gap-4 bg-white border border-provis-border-n rounded-[14px] p-5">
                                    <div className="w-7 h-7 rounded-full bg-provis-orange text-white flex items-center justify-center font-[family-name:var(--font-outfit-var)] font-black text-[12px] shrink-0">
                                        {i + 1}
                                    </div>
                                    <div>
                                        <div className="font-[family-name:var(--font-outfit-var)] font-bold text-[14px] text-provis-h1 mb-1">{c.label}</div>
                                        <div className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-body">{c.desc}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </FadeUp>

                {/* ── Core Expertise: CHO + E. coli ── */}
                <FadeUp className="mb-12">
                    <SectionLabel>Core Expertise</SectionLabel>
                    <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(20px,3vw,28px)] text-provis-h1 tracking-tight mb-8">
                        Dual Expression Platform
                    </h2>
                    <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body leading-[1.75] mb-8 max-w-[720px]">
                        Our expertise covers mammalian and microbial systems, with optimized bacterial fermentation (E. coli) and mammalian cell cultures, primarily CHO (Chinese Hamster Ovary) cells.
                    </p>
                    <div className="grid md:grid-cols-2 gap-5">
                        {/* CHO */}
                        <div className="bg-provis-off-white rounded-[16px] border border-provis-border-n p-6 hover:shadow-card-h hover:border-provis-border transition-all group">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-provis-orange/10 rounded-xl flex items-center justify-center text-provis-orange group-hover:bg-provis-orange group-hover:text-white transition-colors">
                                    <Microscope size={20} />
                                </div>
                                <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[17px] text-provis-h1">Mammalian Expression (CHO)</h3>
                            </div>
                            <p className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted mb-4 leading-relaxed">
                                Our mammalian platform supports complex, glycosylated biologics, including monoclonal antibodies and Fc-fusion proteins.
                            </p>
                            <ul className="flex flex-col gap-2.5">
                                {choFeatures.map((f, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-provis-orange shrink-0 mt-1.5" />
                                        <span className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-body">{f}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        {/* E. coli */}
                        <div className="bg-provis-off-white rounded-[16px] border border-provis-border-n p-6 hover:shadow-card-h hover:border-provis-border transition-all group">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-provis-orange/10 rounded-xl flex items-center justify-center text-provis-orange group-hover:bg-provis-orange group-hover:text-white transition-colors">
                                    <Dna size={20} />
                                </div>
                                <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[17px] text-provis-h1">Microbial Expression (E. coli)</h3>
                            </div>
                            <p className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted mb-4 leading-relaxed">
                                Our microbial platform is optimized for non-glycosylated proteins, including growth factors, cytokines, enzymes.
                            </p>
                            <ul className="flex flex-col gap-2.5">
                                {ecoliFeatures.map((f, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-provis-orange shrink-0 mt-1.5" />
                                        <span className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-body">{f}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </FadeUp>

                {/* ── Therapeutic Focus ── */}
                <FadeUp className="mb-12">
                    <SectionLabel>Therapeutic Focus</SectionLabel>
                    <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(20px,3vw,28px)] text-provis-h1 tracking-tight mb-8">
                        Therapeutic Focus Areas
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {therapeuticAreas.map((t, i) => (
                            <div key={i} className="flex items-start gap-4 bg-provis-off-white border border-provis-border-n rounded-[14px] p-5 hover:border-provis-orange/30 transition-colors">
                                <div className="w-8 h-8 rounded-full bg-provis-orange text-white flex items-center justify-center shrink-0 font-[family-name:var(--font-outfit-var)] font-black text-[12px]">
                                    {i + 1}
                                </div>
                                <div>
                                    <div className="font-[family-name:var(--font-outfit-var)] font-bold text-[14px] text-provis-h1 mb-1">{t.area}</div>
                                    <div className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted">{t.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </FadeUp>

                {/* ── Business Model ── */}
                <FadeUp className="mb-14">
                    <div className="bg-provis-off-white rounded-section p-8 border border-provis-border-n">
                        <SectionLabel>Business Model</SectionLabel>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(20px,3vw,28px)] text-provis-h1 tracking-tight mb-3">
                            In-House Development + Strategic Partnerships
                        </h2>
                        <p className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-muted mb-8 leading-relaxed">
                            This model enables faster time-to-market, reduced development costs and shared risk while leveraging our technical expertise and your commercial capabilities.
                        </p>
                        <div className="grid md:grid-cols-2 gap-5">
                            <div className="bg-white border border-provis-border-n rounded-[14px] p-6">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-9 h-9 bg-provis-orange/10 rounded-xl flex items-center justify-center text-provis-orange">
                                        <FlaskConical size={18} />
                                    </div>
                                    <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[15px] text-provis-h1">Provis-Led Development</h3>
                                </div>
                                <p className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted leading-relaxed">
                                    Economical production processes, extensive analytical characterization and regulatory strategy development completed in-house.
                                </p>
                            </div>
                            <div className="bg-white border border-provis-border-n rounded-[14px] p-6">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-9 h-9 bg-provis-orange/10 rounded-xl flex items-center justify-center text-provis-orange">
                                        <Building2 size={18} />
                                    </div>
                                    <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[15px] text-provis-h1">Partner-Led Commercialization</h3>
                                </div>
                                <p className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted leading-relaxed">
                                    Collaboration with biopharmaceutical companies for clinical development, regulatory approval and market access.
                                </p>
                            </div>
                        </div>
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
                            Let&apos;s Advance Global Biosimilar Access Together
                        </h3>
                        <p className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-body mb-6 max-w-xl mx-auto">
                            Partner with Provis to accelerate your biosimilar portfolio with proven technologies, comprehensive development support and a shared commitment to expanding patient access to life-changing biologics.
                        </p>
                        <OrangeButton href="/contact?type=business-enquiry" size="lg">
                            Request More Info <ArrowUpRight size={16} />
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





