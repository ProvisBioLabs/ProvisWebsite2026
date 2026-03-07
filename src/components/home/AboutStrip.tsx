'use client';

import React from 'react';
import Link from 'next/link';
import FadeUp from '@/components/ui/FadeUp';
import SectionLabel from '@/components/ui/SectionLabel';

const AboutStrip: React.FC = () => {
    return (
        <section className="bg-provis-brand overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 max-w-[1440px] mx-auto min-h-[480px]">

                {/* Left: Text Content */}
                <div className="p-12 sm:p-16 lg:px-20 lg:py-24 text-white flex flex-col justify-center">
                    <FadeUp>
                        <SectionLabel>Who We Are</SectionLabel>
                    </FadeUp>

                    <FadeUp delay={0.1}>
                        <h2 className="text-4xl sm:text-5xl font-light leading-[1.1] mb-6 text-white tracking-tight">
                            Science-first. <br className="hidden sm:block" />
                            <em className="text-white/80 not-italic font-semibold">Patient-focused.</em>
                        </h2>
                    </FadeUp>

                    <FadeUp delay={0.2}>
                        <p className="text-[16px] leading-relaxed text-white/90 mb-5 font-light max-w-lg">
                            Founded in 2019, Provis Biolabs is a fast-growing biotechnology company specializing in premium bioreagents for global pharmaceutical and biopharmaceutical applications. We have commercialized over 10 products with a robust and expanding pipeline.
                        </p>
                    </FadeUp>

                    <FadeUp delay={0.3}>
                        <p className="text-[16px] leading-relaxed text-white/90 mb-10 font-light max-w-lg">
                            Our end-to-end capabilities cover R&D to GMP manufacturing. We recently launched commercial operations in the USA to bring high-quality, animal origin-free (AOF) products to the North American market — ensuring enhanced safety, ethical sourcing, and streamlined regulatory compliance.
                        </p>
                    </FadeUp>

                    <FadeUp delay={0.4}>
                        <Link href="/about" className="inline-flex items-center gap-2 text-white/90 font-bold text-sm tracking-wide border-b-2 border-white/30 pb-1 hover:text-white hover:border-white transition-all w-fit">
                            Discover our story
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
                        </Link>
                    </FadeUp>
                </div>

                {/* Right: Visual & Milestones */}
                <div className="bg-gradient-to-br from-[#C94D00] via-[#E85D04] to-[#F97B22] relative flex items-center justify-center p-12 lg:p-20 overflow-hidden">
                    {/* Decorative abstract circles */}
                    <div className="absolute top-10 right-10 w-64 h-64 border border-white/10 rounded-full" />
                    <div className="absolute bottom-10 left-10 w-96 h-96 border border-white/5 rounded-full" />

                    <div className="relative z-10 w-full max-w-md">
                        <div className="flex flex-col gap-4">
                            {[
                                { icon: '🔬', title: 'Founded in Pune, India', desc: '2019 — R&D operations commenced' },
                                { icon: '🏭', title: 'GMP Manufacturing Facility', desc: 'State-of-the-art fermentation technology' },
                                { icon: '🌎', title: 'USA Commercial Launch', desc: 'East Hartford, CT — AOF Products' },
                                { icon: '📋', title: '10+ Products Commercialized', desc: 'With expanding global pipeline' },
                            ].map((milestone, i) => (
                                <FadeUp key={milestone.title} delay={0.2 + i * 0.1}>
                                    <div className="flex items-center gap-5 p-4 bg-white/10 border border-white/20 rounded-xl backdrop-blur-sm hover:bg-white/15 transition-colors">
                                        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-xl shrink-0 shadow-inner">
                                            {milestone.icon}
                                        </div>
                                        <div>
                                            <strong className="block text-[15px] font-semibold text-white mb-0.5">{milestone.title}</strong>
                                            <span className="text-[13px] text-white/80 font-light">{milestone.desc}</span>
                                        </div>
                                    </div>
                                </FadeUp>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutStrip;
