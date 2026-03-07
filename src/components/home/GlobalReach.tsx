'use client';

import React from 'react';
import FadeUp from '@/components/ui/FadeUp';
import SectionLabel from '@/components/ui/SectionLabel';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const GlobalReach: React.FC = () => {
    return (
        <section className="bg-provis-off-white relative overflow-hidden w-full border-t border-provis-border-n py-24">
            {/* Background soft orange orbs — NO black */}
            <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-provis-orange/8 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-provis-orange/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-[1440px] mx-auto px-6 lg:px-16 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* Left Content */}
                    <div>
                        <FadeUp>
                            <div className="mb-4">
                                <SectionLabel>Our Reach</SectionLabel>
                            </div>
                            <h2 className="text-4xl sm:text-[44px] font-light leading-[1.1] text-[#3d1900] tracking-tight mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                                Serving Partners <br className="hidden sm:block" />
                                <em className="text-provis-orange not-italic font-medium">Across the Globe</em>
                            </h2>
                        </FadeUp>
                        <FadeUp delay={0.1}>
                            <p className="text-[16px] leading-[1.75] font-light text-[#7a5034] mb-12 max-w-lg">
                                Provis Biolabs products power pharmaceutical pipelines across North America, Europe, and Asia. Our USA operations enable faster, more compliant supply for the North American market.
                            </p>
                        </FadeUp>

                        <div className="grid grid-cols-2 gap-4 sm:gap-6">
                            {[
                                { num: <><AnimatedCounter target={20} duration={2} />+</>, label: 'Countries Served' },
                                { num: <><AnimatedCounter target={10} duration={2} />+</>, label: 'Products Launched' },
                                { num: <><AnimatedCounter target={5} duration={1.5} />yr</>, label: 'In Operation' },
                                { num: '∞', label: 'Commitment to Quality' }
                            ].map((stat, i) => (
                                <FadeUp key={stat.label} delay={0.2 + i * 0.1}>
                                    <div className="bg-white border border-provis-border-n rounded-2xl p-6 shadow-card hover:shadow-card-h hover:border-provis-orange/30 transition-all">
                                        <div className="text-[44px] text-provis-orange font-light leading-none mb-3" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                                            {stat.num}
                                        </div>
                                        <div className="text-[12px] text-[#b89a80] font-[family-name:var(--font-dm-var)] tracking-[0.05em] uppercase font-bold">
                                            {stat.label}
                                        </div>
                                    </div>
                                </FadeUp>
                            ))}
                        </div>
                    </div>

                    {/* Right Visual: World Map Abstraction */}
                    <div className="relative h-[420px] bg-white border border-provis-border-n rounded-[24px] flex items-center justify-center overflow-hidden w-full shadow-card-h">

                        {/* Map Dots */}
                        <div className="absolute top-[35%] left-[20%] w-3 h-3 bg-provis-orange rounded-full shadow-[0_0_24px_rgba(245,111,49,0.6)] z-10">
                            <div className="absolute inset-[-4px] border border-provis-orange/40 rounded-full animate-ping" />
                        </div>
                        <div className="absolute top-[28%] left-[45%] w-2 h-2 bg-provis-orange rounded-full shadow-[0_0_16px_rgba(245,111,49,0.6)] z-10" />
                        <div className="absolute top-[45%] left-[55%] w-3 h-3 bg-provis-orange-dk rounded-full shadow-[0_0_24px_rgba(217,92,34,0.6)] z-10">
                            <div className="absolute inset-[-4px] border border-provis-orange/40 rounded-full animate-ping" style={{ animationDelay: '0.5s' }} />
                        </div>
                        <div className="absolute top-[55%] left-[70%] w-2 h-2 bg-provis-orange rounded-full shadow-[0_0_16px_rgba(245,111,49,0.6)] z-10" />
                        <div className="absolute top-[40%] left-[80%] w-2 h-2 bg-provis-orange rounded-full shadow-[0_0_16px_rgba(245,111,49,0.6)] z-10" />

                        <div className="relative z-20 text-center flex flex-col items-center">
                            <h3 className="text-[22px] text-[#b89a80] italic mb-6 font-light" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                                Global Supply Network
                            </h3>
                            <div className="flex flex-wrap justify-center gap-2 max-w-[280px]">
                                {['North America', 'Europe', 'India', 'South-East Asia', 'Middle East'].map(region => (
                                    <div key={region} className="px-3 py-1.5 bg-provis-orange-t1 border border-provis-border text-provis-orange text-[12px] font-[family-name:var(--font-dm-var)] tracking-[0.04em] rounded-lg">
                                        {region}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Subtle warm grid */}
                        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at center, #f56f31 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default GlobalReach;
