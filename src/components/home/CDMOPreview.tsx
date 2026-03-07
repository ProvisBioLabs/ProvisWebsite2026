'use client';

import React from 'react';
import Link from 'next/link';
import FadeUp from '@/components/ui/FadeUp';
import SectionLabel from '@/components/ui/SectionLabel';

const CDMOPreview: React.FC = () => {
    return (
        <section className="py-24 px-6 lg:px-16 bg-white overflow-hidden border-t border-provis-border-n/50">
            <div className="max-w-[1440px] mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                    {/* Visual Card */}
                    <FadeUp>
                        <div className="bg-gradient-to-br from-provis-brand/10 to-white border border-provis-border-n rounded-[20px] p-10 shadow-lg shadow-black/5 relative">
                            <SectionLabel>Contract Services</SectionLabel>
                            <h2 className="text-3xl font-light text-provis-black mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                                Your Vision. <em className="text-provis-brand not-italic font-medium">Our Expertise.</em>
                            </h2>
                            <p className="text-sm text-provis-muted mb-6 font-light">
                                End-to-end development & manufacturing partnership
                            </p>

                            <div className="flex flex-col gap-4 mt-8">
                                {[
                                    { icon: '🔬', text: 'Process Development & Optimization' },
                                    { icon: '🏭', text: 'GMP Scale-Up & Commercial Manufacturing' },
                                    { icon: '📊', text: 'Analytical Development & QC Testing' },
                                    { icon: '📋', text: 'Regulatory Documentation Support' },
                                    { icon: '🧬', text: 'Fermentation Technology & Bioprocessing' },
                                    { icon: '🌍', text: 'Technology Transfer & Scale-Out' }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3.5 p-3.5 bg-white rounded-xl border border-provis-border-n shadow-sm hover:border-provis-brand/30 transition-colors">
                                        <div className="w-10 h-10 bg-provis-brand/10 rounded-lg flex items-center justify-center text-lg shrink-0">
                                            {item.icon}
                                        </div>
                                        <span className="text-[14.5px] text-provis-muted font-light">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </FadeUp>

                    {/* Text Content */}
                    <div className="flex flex-col justify-center">
                        <FadeUp delay={0.1}>
                            <SectionLabel>CDMO Services</SectionLabel>
                            <h2 className="text-4xl sm:text-[44px] font-light leading-[1.1] text-provis-black tracking-tight mb-5" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                                Comprehensive <em className="text-provis-brand not-italic font-medium">Contract Manufacturing</em>
                            </h2>
                        </FadeUp>
                        <FadeUp delay={0.2}>
                            <p className="text-[16px] leading-[1.75] font-light text-provis-muted mb-4 max-w-lg">
                                We provide comprehensive contract development and manufacturing services tailored to meet your unique needs. From early-stage development to full-scale commercial production, our state-of-the-art facilities and expert team ensure the highest standards of quality, efficiency, and compliance.
                            </p>
                        </FadeUp>
                        <FadeUp delay={0.3}>
                            <p className="text-[16px] leading-[1.75] font-light text-provis-muted mb-10 max-w-lg">
                                Leveraging our advanced fermentation facility and deep scientific expertise, we are the manufacturing partner of choice for global pharmaceutical and biopharmaceutical companies.
                            </p>
                        </FadeUp>
                        <FadeUp delay={0.4}>
                            <div className="flex flex-wrap gap-4">
                                <Link href="/cdmo" className="px-8 py-3.5 bg-provis-brand text-white text-[13.5px] font-bold tracking-wide flex items-center gap-2 rounded-xl transition-all hover:bg-provis-brand-dark hover:-translate-y-0.5 shadow-lg shadow-provis-brand/20">
                                    Learn More <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
                                </Link>
                                <Link href="/contact" className="px-8 py-3.5 bg-transparent text-provis-brand border-2 border-provis-brand text-[13.5px] font-bold tracking-wide rounded-xl transition-all hover:bg-provis-brand/5 hover:-translate-y-0.5">
                                    Get a Quote
                                </Link>
                            </div>
                        </FadeUp>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default CDMOPreview;
