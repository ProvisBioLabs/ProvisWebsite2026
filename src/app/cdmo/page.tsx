import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import OrangeButton from '@/components/ui/OrangeButton'
import Image from 'next/image'
import { Check, FlaskConical, Factory, Microscope, Dna, ArrowRightLeft, ShieldCheck, Filter } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'CDMO Services',
    description: 'Contract Development & Manufacturing Organization — GMP manufacturing, process development, and regulatory support for biopharma.',
}

const services = [
    { icon: <Dna size={24} />, title: 'Strain Engineering', desc: 'Gene-to-product development including molecular cloning, expression optimization, and cell line development.', features: ['Molecular cloning', 'Expression optimization', 'Cell line development'] },
    { icon: <FlaskConical size={24} />, title: 'Upstream Processing', desc: 'Custom upstream bioprocess design optimized for high cell density, expression yield, and scalability.', features: ['Media optimization', 'Fermentation development', 'Scale-down models'] },
    { icon: <Filter size={24} />, title: 'Downstream Processing', desc: 'Robust downstream purification strategies ensuring product purity and recovery. Tailored approaches for complex products.', features: ['Chromatography', 'Filtration', 'Process characterization'] },
    { icon: <Microscope size={24} />, title: 'Analytical Development', desc: 'ICH-validated analytical methods for product characterization, release testing, and stability studies.', features: ['HPLC & Mass Spec', 'Biological activity assays', 'Stability studies'] },
    { icon: <Factory size={24} />, title: 'GMP Manufacturing', desc: 'WHO-GMP certified manufacturing facility with multi-kL fermentation capacity. Antibiotic-free and solvent-free processes.', features: ['Multi-kL fermentation', 'Single-use systems', 'Clean room operations'] },
    { icon: <ArrowRightLeft size={24} />, title: 'Tech Transfer', desc: 'Seamless scale-up from bench to commercial GMP volumes with comprehensive technology transfer documentation.', features: ['Scale-up studies', 'Process validation', 'Batch records'] },
]

const process = [
    { step: '01', title: 'Strain Engineering', desc: 'Molecular cloning and cell line development' },
    { step: '02', title: 'Upstream', desc: 'Fermentation and cell culture optimization' },
    { step: '03', title: 'Downstream', desc: 'Purification and recovery processes' },
    { step: '04', title: 'Analysis', desc: 'Method validation and release testing' },
    { step: '05', title: 'GMP Production', desc: 'Commercial-scale GMP manufacturing' },
    { step: '06', title: 'Tech Transfer', desc: 'Scale-up and technology transfer' },
]

export default function CDMOPage() {
    return (
        <main className="flex-1 w-full">
        <section className="pt-[128px] pb-24 bg-white min-h-screen">
            <div className="container">
                {/* Hero */}
                <FadeUp className="mb-16">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <SectionLabel>CDMO Services</SectionLabel>
                            <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(32px,5vw,48px)] text-provis-h1
                                tracking-[-0.03em] leading-[1.1] mb-5">
                                Your Product. Our Expertise.
                            </h1>
                            <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-provis-body leading-[1.72] mb-6">
                                Comprehensive contract development and manufacturing services from early-stage
                                development to full-scale commercial GMP production.
                            </p>
                            <OrangeButton href="/contact?type=cdmo" size="lg">Start Your Project</OrangeButton>
                        </div>
                        <div className="rounded-section overflow-hidden shadow-card border border-provis-border-n relative">
                            <Image src="/images/Vinay_photos/Website/CDMO services/empty-science-laboratory-with-professional-tools-f-2023-11-27-05-28-54-utc.jpg" alt="Provis Biolabs CDMO Cleanroom"
                                width={640} height={400} className="w-full h-[340px] object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw" priority />
                        </div>
                    </div>
                </FadeUp>

                {/* Process flow */}
                <FadeUp className="mb-20">
                    <div className="bg-provis-off-white rounded-section p-8">
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-[11px] tracking-[0.12em] uppercase
                            text-provis-muted mb-8 text-center">Our Process</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {process.map((p, i) => (
                                <div key={p.step} className="text-center relative">
                                    <div className="w-12 h-12 bg-provis-orange text-white rounded-full flex items-center
                                  justify-center font-[family-name:var(--font-outfit-var)] font-bold text-[14px] mx-auto mb-3">
                                        {p.step}
                                    </div>
                                    <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[13px] text-provis-h1 mb-1">{p.title}</h3>
                                    <p className="font-[family-name:var(--font-dm-var)] text-[11px] text-provis-muted">{p.desc}</p>
                                    {i < process.length - 1 && (
                                        <div className="hidden lg:block absolute top-6 left-[calc(50%+30px)] w-[calc(100%-60px)] h-px bg-provis-border" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </FadeUp>

                {/* Services */}
                <FadeUp className="mb-16">
                    <SectionLabel>Our Services</SectionLabel>
                    <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(28px,4vw,40px)] text-provis-h1
                         tracking-[-0.03em] leading-[1.1] mb-10">
                        Full-Service CDMO Capabilities
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {services.map(s => (
                            <div key={s.title}
                                className="bg-white border border-provis-border-n rounded-card p-6
                           hover:shadow-card-h transition-all duration-300 group">
                                <div className="w-12 h-12 bg-provis-orange-t1 rounded-[12px] flex items-center justify-center
                                text-provis-orange mb-4 group-hover:bg-provis-orange group-hover:text-white transition-colors">
                                    {s.icon}
                                </div>
                                <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[16px] text-provis-h1 mb-2">{s.title}</h3>
                                <p className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted leading-relaxed mb-4">{s.desc}</p>
                                <div className="flex flex-col gap-2">
                                    {s.features.map(f => (
                                        <div key={f} className="flex items-center gap-2">
                                            <Check size={12} className="text-provis-orange shrink-0" />
                                            <span className="font-[family-name:var(--font-dm-var)] text-[12px] text-provis-body">{f}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </FadeUp>

                {/* Product Categories We Manufacture */}
                <FadeUp className="mb-16">
                    <SectionLabel>Product Coverage</SectionLabel>
                    <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(28px,4vw,40px)] text-provis-h1
                         tracking-[-0.03em] leading-[1.1] mb-10">
                        Product Categories We Manufacture
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Therapeutic Proteins */}
                        <div className="bg-white border border-provis-border-n rounded-card p-6 md:p-8 hover:shadow-card-h transition-all duration-300 group">
                            <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[20px] md:text-[22px] text-provis-h1 mb-6 group-hover:text-provis-orange transition-colors">
                                Therapeutic Proteins
                            </h3>
                            <ul className="flex flex-col gap-3">
                                <li className="flex items-start gap-3">
                                    <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                    <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">Cytokines and growth factors</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                    <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">Hormones and peptides</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                    <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">Enzymes for therapeutic use</span>
                                </li>
                            </ul>
                        </div>

                        {/* Bio-APIs */}
                        <div className="bg-white border border-provis-border-n rounded-card p-6 md:p-8 hover:shadow-card-h transition-all duration-300 group">
                            <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[20px] md:text-[22px] text-provis-h1 mb-6 group-hover:text-provis-orange transition-colors">
                                Bio-APIs
                            </h3>
                            <ul className="flex flex-col gap-3">
                                <li className="flex items-start gap-3">
                                    <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                    <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">Bulk drug substance for biologics</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                    <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">Active pharmaceutical ingredients</span>
                                </li>
                            </ul>
                        </div>

                        {/* Recombinant Enzymes */}
                        <div className="bg-white border border-provis-border-n rounded-card p-6 md:p-8 hover:shadow-card-h transition-all duration-300 group">
                            <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[20px] md:text-[22px] text-provis-h1 mb-6 group-hover:text-provis-orange transition-colors">
                                Recombinant Enzymes
                            </h3>
                            <ul className="flex flex-col gap-3">
                                <li className="flex items-start gap-3">
                                    <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                    <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">Custom recombinant proteins</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                    <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">Research-grade bioreagents</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                    <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">Diagnostic enzymes</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </FadeUp>

                {/* Manufacturing Platforms */}
                <FadeUp className="mb-16">
                    <SectionLabel>Capabilities</SectionLabel>
                    <h2 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(28px,4vw,40px)] text-provis-h1
                         tracking-[-0.03em] leading-[1.1] mb-10">
                        Our Manufacturing Platforms
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Microbial */}
                        <div className="bg-white border border-provis-border-n rounded-card p-6 md:p-8 hover:shadow-card-h transition-all duration-300 group">
                            <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[22px] md:text-[24px] text-provis-h1 mb-6 group-hover:text-provis-orange transition-colors">
                                Microbial Expression <span className="text-[15px] md:text-[16px] text-provis-muted font-normal">(E. coli &amp; Yeast)</span>
                            </h3>

                            <div className="mb-6">
                                <h4 className="font-[family-name:var(--font-outfit-var)] font-bold text-[15px] md:text-[16px] text-provis-h1 mb-4 border-b border-provis-border-n pb-2">
                                    Current Capabilities
                                </h4>
                                <ul className="flex flex-col gap-3">
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                        <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">300 KL annual manufacturing capacity</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                        <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">Lab scale up to 300L fermentation</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                        <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">Complete upstream and downstream processing</span>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="font-[family-name:var(--font-outfit-var)] font-bold text-[15px] md:text-[16px] text-provis-h1 mb-4 border-b border-provis-border-n pb-2">
                                    Planned Expansion
                                </h4>
                                <ul className="flex flex-col gap-3">
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                        <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">2 million liter annual manufacturing capacity</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Mammalian */}
                        <div className="bg-white border border-provis-border-n rounded-card p-6 md:p-8 hover:shadow-card-h transition-all duration-300 group">
                            <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[22px] md:text-[24px] text-provis-h1 mb-6 group-hover:text-provis-orange transition-colors">
                                Mammalian Expression <span className="text-[15px] md:text-[16px] text-provis-muted font-normal">(CHO)</span>
                            </h3>

                            <div className="mb-6">
                                <h4 className="font-[family-name:var(--font-outfit-var)] font-bold text-[15px] md:text-[16px] text-provis-h1 mb-4 border-b border-provis-border-n pb-2">
                                    Capabilities
                                </h4>
                                <ul className="flex flex-col gap-3">
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                        <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">CHO cell culture development (in expansion)</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                        <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">Glycoprotein production</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                        <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">Monoclonal antibody manufacturing</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check size={16} className="text-provis-orange shrink-0 mt-0.5" />
                                        <span className="font-[family-name:var(--font-dm-var)] text-[13px] md:text-[14px] text-provis-body leading-relaxed">Bioreactor scale-up capabilities</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </FadeUp>

                {/* CTA */}
                <FadeUp>
                    <div className="bg-provis-orange rounded-section p-10 text-center text-white">
                        <ShieldCheck size={40} className="mx-auto mb-4 opacity-80" />
                        <h3 className="font-[family-name:var(--font-outfit-var)] font-black text-[28px] tracking-[-0.02em] mb-3">
                            WHO-GMP Certified Manufacturing
                        </h3>
                        <p className="font-[family-name:var(--font-dm-var)] text-[15px] opacity-80 max-w-[500px] mx-auto mb-6">
                            Our facility meets the world&apos;s most rigorous quality standards. Let us be your trusted manufacturing partner.
                        </p>
                        <OrangeButton href="/contact?type=cdmo" variant="outline" size="lg"
                            className="border-white text-white hover:bg-white hover:text-provis-orange">
                            Discuss Your Project
                        </OrangeButton>
                    </div>
                </FadeUp>
            </div>
        </section>
        </main>
    )
}




