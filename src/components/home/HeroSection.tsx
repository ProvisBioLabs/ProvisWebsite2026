'use client';

import React from 'react';
import Link from 'next/link';
import FadeUp from '@/components/ui/FadeUp';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const HeroSection: React.FC = () => {
    return (
        <section className="relative min-h-screen w-full flex items-center justify-center pt-40 pb-20 mt-10 overflow-hidden">
            {/* Background Video (Full Screen) */}
            <div className="absolute inset-0 z-0">
                <video autoPlay loop muted playsInline poster="/images/Vinay_photos/NEW_FACILITY_IMAGES/DSC05514.JPG" className="absolute inset-0 w-full h-full object-cover">
                    <source src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4" type="video/mp4" />
                </video>
                {/* Premium White/Orange Glassmorphism Overlay */}
                <div className="absolute inset-0 bg-white/75 backdrop-blur-[2px]" />
                <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-provis-orange/15" />
            </div>

            <div className="relative z-10 w-full px-6 lg:px-16 max-w-[1500px] mx-auto flex flex-col items-center text-center">

                <FadeUp>
                    <div className="inline-flex items-center justify-center gap-3 bg-white/95 backdrop-blur-md border border-provis-orange/20 rounded-full px-6 py-2.5 mb-10 shadow-sm">
                        <span className="w-2.5 h-2.5 rounded-full bg-provis-orange animate-pulse shadow-[0_0_12px_rgba(245,111,49,0.8)]" />
                        <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-provis-orange font-[family-name:var(--font-dm-var)]">
                            USA Operations Active
                        </span>
                    </div>
                </FadeUp>

                <FadeUp delay={0.1}>
                    <h1 className="text-[52px] sm:text-[68px] lg:text-[88px] font-light leading-[1.05] text-[#3d1900] mb-8 tracking-tight max-w-[900px] mx-auto" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                        <em className="text-provis-orange not-italic font-medium">Pioneering</em> Bioscience<br />
                        for a <span className="font-semibold text-[#3d1900]">Healthier</span> World
                    </h1>
                </FadeUp>

                <FadeUp delay={0.2} className="w-full">
                    <p className="text-[18px] lg:text-[20px] leading-[1.8] text-[#7a5034] max-w-[700px] mx-auto mb-16 font-light">
                        Delivering premium bioreagents, Bio-APIs, and CDMO services to pharmaceutical innovators from our GMP-certified facility to your pipeline.
                    </p>
                </FadeUp>

                <FadeUp delay={0.3} className="w-full">
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24 px-4 w-full">
                        <Link href="/products" className="flex items-center justify-center gap-2 px-10 py-5 bg-provis-orange text-white text-[15px] font-bold tracking-wide rounded-full hover:bg-provis-orange-dk transition-all shadow-card hover:-translate-y-1 w-full sm:w-auto min-h-[56px] min-w-[220px]">
                            Explore Products
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
                        </Link>
                        <Link href="/cdmo" className="flex items-center justify-center px-10 py-5 bg-white/90 backdrop-blur-md text-[#3d1900] text-[15px] font-bold tracking-wide rounded-full hover:bg-white border border-[#f5d4bc] transition-all shadow-card hover:-translate-y-1 w-full sm:w-auto min-h-[56px] min-w-[220px]">
                            CDMO Services
                        </Link>
                    </div>
                </FadeUp>

                {/* Minimal Stats */}
                <FadeUp delay={0.4} className="w-full relative z-20">
                    <div className="flex flex-row flex-wrap items-center justify-center gap-10 md:gap-32 border-t border-[#f5d4bc]/80 pt-12 px-6 lg:px-12 bg-white/40 backdrop-blur-sm rounded-3xl mx-auto max-w-[800px] shadow-sm">
                        <div className="text-center">
                            <div className="text-[44px] lg:text-[56px] font-medium text-[#3d1900] leading-none mb-3" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                                <AnimatedCounter target={10} duration={2} />+
                            </div>
                            <div className="text-[11px] lg:text-[12px] text-provis-orange font-bold tracking-[0.15em] uppercase font-[family-name:var(--font-dm-var)] drop-shadow-sm">Products Launched</div>
                        </div>
                        <div className="text-center">
                            <div className="text-[44px] lg:text-[56px] font-medium text-[#3d1900] leading-none mb-3" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                                <AnimatedCounter target={20} duration={2} />+
                            </div>
                            <div className="text-[11px] lg:text-[12px] text-provis-orange font-bold tracking-[0.15em] uppercase font-[family-name:var(--font-dm-var)] drop-shadow-sm">Countries Served</div>
                        </div>
                    </div>
                </FadeUp>

            </div>
        </section>
    );
};

export default HeroSection;
