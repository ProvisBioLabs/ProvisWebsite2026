'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import FadeUp from '@/components/ui/FadeUp';
import SectionLabel from '@/components/ui/SectionLabel';

const bioApis = [
    { title: 'L-Asparaginase Bulk', desc: 'Key enzyme in leukemia therapy, selectively depleting asparagine to inhibit cancer cell growth in ALL patients.', tag: 'Bio-API · Oncology', icon: '🧬', theme: 'teal', link: '/products/l-asparaginase' },
    { title: 'Pegaspargase Bulk', desc: 'Pegylated form of L-Asparaginase offering prolonged activity and improved pharmacokinetics for leukemia treatment.', tag: 'Bio-API · Oncology', icon: '⚗️', theme: 'gold', link: '/products/pegaspargase' },
    { title: 'Streptokinase Bulk', desc: 'Clot-dissolving enzyme for treating myocardial infarction and pulmonary embolism with proven clinical efficacy.', tag: 'Bio-API · Cardiology', icon: '💊', theme: 'sage', link: '/products/streptokinase' },
    { title: 'Sodium Hyaluronate', desc: 'Superior lubrication and cushioning for joint injections, designed to alleviate pain and improve knee mobility.', tag: 'Bio-API · Orthopedics', icon: '🦴', theme: 'slate', link: '/products/sodium-hyaluronate' },
];

const bioReagents = [
    { title: 'Provinase®', desc: 'Genetically engineered endonuclease from Serratia marcescens expressed in E. coli for nucleic acid clearance.', tag: 'Bio-Reagent · Bioprocessing', icon: '🔬', theme: 'teal', link: '/products/provinase' },
    { title: 'Recombinant Human Albumin', desc: 'High-purity excipient in vaccines and vital cell culture supplement, animal origin-free for enhanced safety.', tag: 'Bio-Reagent · Cell Culture', icon: '🧫', theme: 'gold', link: '/products/recombinant-albumin' },
    { title: 'Trypsin USP-Grade', desc: 'Recombinant trypsin essential for insulin production and optimized for high-performance cell culture applications.', tag: 'Bio-Reagent · Insulin Mfg', icon: '🧪', theme: 'sage', link: '/products/trypsin' },
    { title: 'Carboxypeptidase B', desc: 'Serine protease that efficiently cleaves C-terminal lysine and arginine residues from proteins with high specificity.', tag: 'Bio-Reagent · Proteomics', icon: '⚙️', theme: 'slate', link: '/products/carboxypeptidase-b' },
];

const peptides = [
    { title: 'Custom Synthetic Peptides', desc: 'Tailored peptide synthesis for research, diagnostics, and therapeutic development with high purity standards.', tag: 'Peptide · Custom Synthesis', icon: '🧩', theme: 'teal', link: '/products/synthetic-peptides' },
    { title: 'Catalog Peptides', desc: 'Ready-to-use peptide library covering key research areas including oncology, immunology, and cell signaling.', tag: 'Peptide · Catalog', icon: '🔗', theme: 'gold', link: '/products/synthetic-peptides' },
];

const biosimilars = [
    { title: 'Biosimilar Pipeline', desc: 'Our growing biosimilar pipeline targets therapeutic areas including oncology, autoimmune, and metabolic disorders.', tag: 'Biosimilar · Pipeline', icon: '💉', theme: 'teal', link: '/products' },
];

const tabs = [
    { id: 'bioapis', label: 'Bio-APIs', data: bioApis },
    { id: 'bioreagents', label: 'Recombinant Bio-Reagents', data: bioReagents },
    { id: 'peptides', label: 'Synthetic Peptides', data: peptides },
    { id: 'biosimilars', label: 'Biosimilars', data: biosimilars },
];

const themeMap = {
    teal: 'bg-gradient-to-br from-provis-brand/10 to-provis-brand/20',
    gold: 'bg-gradient-to-br from-yellow-600/10 to-yellow-600/20',
    sage: 'bg-gradient-to-br from-green-700/10 to-green-700/20',
    slate: 'bg-gradient-to-br from-slate-600/10 to-slate-600/20',
};

const ProductsOverview: React.FC = () => {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <section className="py-24 px-6 lg:px-16 bg-[#FAFAF8] overflow-hidden">
            <div className="max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16 items-end">
                    <FadeUp>
                        <SectionLabel>Our Portfolio</SectionLabel>
                        <h2 className="text-4xl sm:text-[44px] font-light leading-[1.1] text-provis-black tracking-tight" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                            Products That <em className="text-provis-brand not-italic font-medium">Advance Medicine</em>
                        </h2>
                    </FadeUp>
                    <FadeUp delay={0.1}>
                        <p className="text-provis-muted text-[16px] leading-[1.75] font-light max-w-xl lg:ml-auto">
                            From cancer therapy enzymes to cell culture-grade recombinant proteins, our product portfolio is engineered for precision, purity, and performance.
                        </p>
                    </FadeUp>
                </div>

                {/* Tabs */}
                <FadeUp delay={0.2}>
                    <div className="flex border-b-2 border-provis-border-n gap-2 mb-12 overflow-x-auto no-scrollbar">
                        {tabs.map((tab, idx) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(idx)}
                                className={`px-6 py-3.5 text-sm font-bold tracking-wide transition-all border-b-2 -mb-[2px] whitespace-nowrap ${activeTab === idx ? 'text-provis-brand border-provis-brand' : 'text-provis-muted border-transparent hover:text-provis-black'}`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {tabs[activeTab].data.map((product) => (
                            <Link href={product.link} key={product.title} className="group block bg-white rounded-2xl overflow-hidden border border-provis-border-n transition-all hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-provis-brand/10 hover:border-provis-brand/30">
                                <div className={`h-40 flex items-center justify-center text-[56px] relative overflow-hidden ${themeMap[product.theme as keyof typeof themeMap]}`}>
                                    <span className="relative z-10 group-hover:scale-110 transition-transform duration-300">{product.icon}</span>
                                </div>
                                <div className="p-6">
                                    <span className="block font-[family-name:var(--font-dm-var)] text-[9px] tracking-[0.12em] uppercase text-provis-brand mb-2.5 font-bold">
                                        {product.tag}
                                    </span>
                                    <h3 className="text-[20px] text-provis-ink mb-2.5 leading-snug font-medium" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                                        {product.title}
                                    </h3>
                                    <p className="text-[13px] text-provis-muted leading-[1.6] mb-5 font-light">
                                        {product.desc}
                                    </p>
                                    <div className="text-[13px] text-provis-brand font-bold flex items-center gap-1.5 tracking-wide group-hover:gap-2.5 transition-all">
                                        {product.link.includes('synthetic-peptides') ? 'Enquire' : 'View Details'}
                                        <span>&rarr;</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </FadeUp>
            </div>
        </section>
    );
};

export default ProductsOverview;


