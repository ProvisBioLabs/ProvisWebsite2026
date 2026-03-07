import { Metadata } from 'next'
import Link from 'next/link'
import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import OrangeButton from '@/components/ui/OrangeButton'
import { ChevronRight, CheckCircle2,  Microscope, ArrowUpRight, Leaf, Award } from 'lucide-react'

export const metadata: Metadata = {
    title: 'PNGase F — N-Glycan Release Enzyme | Provis Biolabs',
    description: 'PNGase F for complete N-glycan release from glycoproteins. High specificity, low protease activity, optimized for mAb characterization.',
}

const scientificBackground = [
    'Catalyzes site-specific removal of N-linked oligosaccharides by hydrolyzing the asparagine-linked glycosylation site.',
    'Manufactured to high purity, providing excellent batch-to-batch consistency.',
    'Efficiently removes high-mannose, hybrid, and complex N-glycans from native or denatured proteins.',
    'Widely used in biopharmaceutical characterization, including glycan profiling and protein mass determination.',
]

const keyFeatures = [
    'Effectively removes most types of N-linked oligosaccharides from glycoproteins.',
    'Cleaves high-mannose, hybrid, and complex N-glycans with high specificity.',
    'Maintains integrity of the primary protein structure for downstream analysis.',
    'Enables high-confidence results in glycoprotein characterization and therapeutic protein analysis.',
]

const applications = [
    'Glycoprotein analysis',
    'Protein structure determination',
    'Antibody deglycosylation',
    'Amino acid sequencing',
    'X-ray crystallography',
]

const comparison = [
    { param: 'Product Description', pngase: 'Peptide-N-glycosidase F for enzymatic removal of N-linked glycan', flash: 'High-activity PNGase F formulation for rapid N-glycan removal in antibody characterization' },
    { param: 'Primary Focus', pngase: 'General glycoprotein deglycosylation and structural analysis', flash: 'Rapid antibody and glycoprotein deglycosylation for high-throughput workflows' },
    { param: 'Reaction Time', pngase: 'Standard incubation conditions (2–16 hr.)', flash: 'Complete N-glycan removal in ~10 minutes' },
    { param: 'Workflow Compatibility', pngase: 'Suitable for routine analytical and structural biology workflows', flash: 'Designed for time-critical and high-throughput analytical workflows' },
]

export default function PNGaseFPage() {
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
                        <span className="text-provis-orange font-[family-name:var(--font-dm-var)] font-semibold">PNGase F</span>
                    </nav>
                </FadeUp>

                {/* ── Hero ── */}
                <FadeUp className="mb-14">
                    <div className="flex items-center gap-2 mb-5 flex-wrap">
                        <span className="text-[10px] font-[family-name:var(--font-outfit-var)] font-bold tracking-[0.07em] uppercase bg-provis-orange-t1 text-provis-orange px-2.5 py-1 rounded">Recombinant Bio-Reagents</span>
                        <span className="flex items-center gap-1 text-[10px] font-[family-name:var(--font-outfit-var)] font-bold text-provis-orange bg-green-50 border border-green-200 px-2.5 py-1 rounded">
                            <Leaf size={11} /> Animal Origin Free
                        </span>
                        <span className="text-[10px] font-[family-name:var(--font-outfit-var)] font-bold bg-provis-orange-t1 text-provis-orange px-2.5 py-1 rounded">Research Grade</span>
                    </div>
                    <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(30px,5vw,50px)] text-provis-h1 tracking-[-0.03em] leading-[1.05] mb-4">
                        PNGase F
                    </h1>
                    <p className="font-[family-name:var(--font-dm-var)] text-[17px] text-provis-body leading-[1.75] max-w-[720px] mb-3">
                        Complete Deglycosylation for Precise Glycan Analysis
                    </p>
                    <div className="flex flex-wrap gap-3 mt-5">
                        {['Optimized for mAb Characterization', 'High Specificity', 'Low Protease Activity', 'Rapid Deglycosylation Protocol'].map(tag => (
                            <span key={tag} className="font-[family-name:var(--font-outfit-var)] font-bold text-[12px] bg-provis-orange-t1 text-provis-orange px-4 py-2 rounded-full border border-provis-border">
                                {tag}
                            </span>
                        ))}
                    </div>
                </FadeUp>

                {/* ── Scientific Background + Key Features ── */}
                <FadeUp className="mb-10">
                    <div className="grid lg:grid-cols-2 gap-6">
                        <div className="bg-provis-off-white rounded-section p-7 border border-provis-border-n">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-9 h-9 bg-provis-orange/10 rounded-xl flex items-center justify-center text-provis-orange">
                                    <Microscope size={18} />
                                </div>
                                <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-[16px] text-provis-h1">Scientific Background</h2>
                            </div>
                            <ul className="flex flex-col gap-3">
                                {scientificBackground.map((s, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-provis-orange shrink-0 mt-1.5" />
                                        <span className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-body leading-relaxed">{s}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="bg-white border border-provis-border-n rounded-section p-7">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-9 h-9 bg-provis-orange/10 rounded-xl flex items-center justify-center text-provis-orange">
                                    <CheckCircle2 size={18} />
                                </div>
                                <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-[16px] text-provis-h1">Key Features</h2>
                            </div>
                            <ul className="flex flex-col gap-3">
                                {keyFeatures.map((f, i) => (
                                    <li key={i} className="flex items-start gap-2.5">
                                        <CheckCircle2 size={14} className="text-provis-orange shrink-0 mt-0.5" />
                                        <span className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-body leading-relaxed">{f}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </FadeUp>

                {/* ── Applications ── */}
                <FadeUp className="mb-10">
                    <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-[17px] text-provis-h1 mb-4">Applications</h2>
                    <div className="flex flex-wrap gap-2">
                        {applications.map(app => (
                            <span key={app} className="font-[family-name:var(--font-outfit-var)] font-semibold text-[12px] bg-provis-orange-t1 text-provis-orange px-4 py-2 rounded-pill border border-provis-border">
                                {app}
                            </span>
                        ))}
                    </div>
                </FadeUp>

                {/* ── Comparison Table ── */}
                <FadeUp className="mb-14">
                    <SectionLabel>Comparison</SectionLabel>
                    <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(20px,3vw,28px)] text-provis-h1 tracking-tight mb-6">
                        PNGase F vs PNGase F Flash™
                    </h2>
                    <div className="rounded-[16px] border border-provis-border-n overflow-hidden">
                        {/* Header */}
                        <div className="grid grid-cols-3 bg-provis-h1 text-white">
                            <div className="p-4 font-[family-name:var(--font-outfit-var)] font-bold text-[13px] text-white/60 uppercase tracking-wide">Parameter</div>
                            <div className="p-4 font-[family-name:var(--font-outfit-var)] font-bold text-[14px] border-l border-white/10">PNGase F</div>
                            <div className="p-4 font-[family-name:var(--font-outfit-var)] font-bold text-[14px] border-l border-white/10 text-provis-orange">PNGase F Flash™</div>
                        </div>
                        {comparison.map((row, i) => (
                            <div key={i} className={`grid grid-cols-3 ${i % 2 === 0 ? 'bg-provis-off-white' : 'bg-white'}`}>
                                <div className="p-4 font-[family-name:var(--font-outfit-var)] font-bold text-[13px] text-provis-h1 border-r border-provis-border-n">{row.param}</div>
                                <div className="p-4 font-[family-name:var(--font-dm-var)] text-[13px] text-provis-body border-r border-provis-border-n leading-relaxed">{row.pngase}</div>
                                <div className="p-4 font-[family-name:var(--font-dm-var)] text-[13px] text-provis-body leading-relaxed">{row.flash}</div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-5 flex gap-4">
                        <Link href="/products/pngase-f-flash" className="inline-flex items-center gap-1.5 text-[13px] font-[family-name:var(--font-outfit-var)] font-bold text-provis-orange hover:gap-3 transition-all">
                            View PNGase F Flash™ <ArrowUpRight size={14} />
                        </Link>
                    </div>
                </FadeUp>

                {/* ── CTA ── */}
                <FadeUp>
                    <div className="bg-provis-orange-t1 border border-provis-orange/20 rounded-section p-8 text-center">
                        <div className="flex items-center justify-center gap-2 mb-3">
                            <Award size={18} className="text-provis-orange" />
                            <span className="font-[family-name:var(--font-outfit-var)] font-bold text-[12px] text-provis-orange uppercase tracking-[0.1em]">CAS: 83534-39-8</span>
                        </div>
                        <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[clamp(18px,3vw,24px)] text-provis-h1 mb-2">Interested in PNGase F?</h3>
                        <p className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-muted mb-5">Contact our team for pricing, CoA, and technical documentation.</p>
                        <OrangeButton href="/contact?type=products&product=pngase-f" size="lg">Request Quote</OrangeButton>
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




