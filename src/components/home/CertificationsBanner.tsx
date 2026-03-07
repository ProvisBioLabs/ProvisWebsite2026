'use client';

import React from 'react';
import FadeUp from '@/components/ui/FadeUp';
import SectionLabel from '@/components/ui/SectionLabel';

const CertificationsBanner: React.FC = () => {
    return (
        <section className="py-24 px-6 lg:px-16 bg-white overflow-hidden border-t border-provis-border-n/50">
            <div className="max-w-[1440px] mx-auto text-center">
                <FadeUp>
                    <div className="flex justify-center mb-4">
                        <SectionLabel>Quality & Compliance</SectionLabel>
                    </div>
                    <h2 className="text-4xl sm:text-[44px] font-light leading-[1.1] text-provis-black tracking-tight mb-5" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                        Certified. <em className="text-provis-brand not-italic font-medium">Trusted.</em> Compliant.
                    </h2>
                    <p className="text-[16px] leading-[1.75] font-light text-provis-muted mb-16 max-w-2xl mx-auto">
                        Our facilities and processes meet the most rigorous international quality standards across all regulatory jurisdictions.
                    </p>
                </FadeUp>

                <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6">
                    {[
                        { icon: '🌐', title: 'WHO-GMP', desc: 'World Health Organization Good Manufacturing Practice' },
                        { icon: '🔬', title: 'GLP', desc: 'Good Laboratory Practice certified' },
                        { icon: '📋', title: 'ISO 9001:2015', desc: 'Quality Management Systems' },
                        { icon: '☪️', title: 'Halal', desc: 'Halal certified products available' },
                        { icon: '✡️', title: 'Kosher', desc: 'Kosher certified products available' },
                        { icon: '🧬', title: 'AOF', desc: 'Animal Origin Free — North America ready' }
                    ].map((cert, i) => (
                        <FadeUp key={cert.title} delay={0.1 * i}>
                            <div className="bg-provis-brand/5 border border-provis-brand/10 hover:border-provis-brand/30 hover:bg-provis-brand/10 hover:-translate-y-1.5 transition-all rounded-2xl p-6 h-full flex flex-col items-center justify-center text-center group shadow-sm">
                                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">
                                    {cert.icon}
                                </div>
                                <h4 className="text-[17px] text-provis-brand font-semibold mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                                    {cert.title}
                                </h4>
                                <p className="text-[12px] text-provis-muted leading-relaxed font-light">
                                    {cert.desc}
                                </p>
                            </div>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CertificationsBanner;
