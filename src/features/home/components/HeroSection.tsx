'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const stats = [
    { value: '10+', label: 'Products Commercialized' },
    { value: '72%', label: 'Revenue CAGR' },
    { value: '81+', label: 'Scientists & Experts' },
    { value: 'AOF', label: 'Animal Origin Free' },
];

const HeroSection: React.FC = () => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!ref.current) return;
        const ctx = gsap.context(() => {
            gsap.set(['.h-badge', '.h-title', '.h-sub', '.h-ctarow', '.h-trust'], { opacity: 0, y: 32 });
            gsap.set('.h-stat', { opacity: 0, y: 24 });
            const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.15 });
            tl.to('.h-badge', { opacity: 1, y: 0, duration: 0.75 })
                .to('.h-title', { opacity: 1, y: 0, duration: 1.0 }, '-=0.45')
                .to('.h-sub', { opacity: 1, y: 0, duration: 0.85 }, '-=0.55')
                .to('.h-ctarow', { opacity: 1, y: 0, duration: 0.75 }, '-=0.5')
                .to('.h-stat', { opacity: 1, y: 0, duration: 0.65, stagger: 0.07 }, '-=0.6')
                .to('.h-trust', { opacity: 1, y: 0, duration: 0.7 }, '-=0.45');
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={ref} style={{ position: 'relative', minHeight: '88vh', display: 'flex', alignItems: 'center', overflow: 'hidden', background: '#FFFFFF' }}>
            {/* Background video */}
            <video autoPlay loop muted playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}>
                <source src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4" type="video/mp4" />
            </video>

            {/* Graduated overlay — light on left, fades right */}
            <div style={{
                position: 'absolute', inset: 0, zIndex: 1,
                background: 'linear-gradient(105deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.97) 40%, rgba(255,255,255,0.82) 65%, rgba(255,255,255,0.3) 100%)',
            }} />

            {/* Orange left accent stripe */}
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: 'linear-gradient(to bottom, #F26522, #FF8C5A)', zIndex: 2 }} />

            {/* Content */}
            <div style={{ position: 'relative', zIndex: 2, width: '100%', padding: '64px 60px 64px 64px', maxWidth: 1440, margin: '0 auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: 64, alignItems: 'center' }} className="hero-grid">

                    {/* ── LEFT ── */}
                    <div>
                        {/* Badge with pill shape */}
                        <div className="h-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(242, 101, 34, 0.08)', border: '1px solid rgba(242,101,34,0.2)', borderRadius: 100, padding: '6px 16px', marginBottom: 32 }}>
                            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#F26522', flexShrink: 0 }} />
                            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#F26522' }}>
                                WHO-GMP Certified · Animal Origin Free
                            </span>
                        </div>

                        {/* Headline */}
                        <h1 className="h-title" style={{
                            fontSize: 'clamp(52px, 7vw, 88px)',
                            fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.04em',
                            color: '#3d1900', marginBottom: 26,
                        }}>
                            Advancing<br />
                            <span style={{ color: '#F26522' }}>Life Sciences.</span><br />
                            Globally.
                        </h1>

                        {/* Sub */}
                        <p className="h-sub" style={{ fontSize: 17, lineHeight: 1.72, color: '#6B6B7B', maxWidth: 520, marginBottom: 40, fontWeight: 400 }}>
                            Scalable from R&D to Multi-kL GMP Manufacturing.
                            Provis Biolabs delivers premium bioreagents to
                            global pharmaceutical and biopharma applications.
                        </p>

                        {/* CTAs */}
                        <div className="h-ctarow" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 48 }}>
                            <a href="#products" style={{
                                display: 'inline-flex', alignItems: 'center', gap: 8,
                                padding: '14px 28px', background: '#F26522', color: '#fff',
                                fontSize: 14, fontWeight: 700, letterSpacing: '0.015em',
                                borderRadius: 10, border: '2px solid #F26522',
                                transition: 'all 0.22s ease',
                            }}
                                onMouseEnter={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.background = '#D4521A'; a.style.borderColor = '#D4521A'; a.style.transform = 'translateY(-1px)'; a.style.boxShadow = '0 8px 24px rgba(242,101,34,0.28)'; }}
                                onMouseLeave={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.background = '#F26522'; a.style.borderColor = '#F26522'; a.style.transform = ''; a.style.boxShadow = ''; }}
                            >
                                Explore Products
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
                            </a>
                            <a href="#cdmo" style={{
                                display: 'inline-flex', alignItems: 'center', gap: 8,
                                padding: '14px 28px', background: 'transparent', color: '#1A1A2E',
                                fontSize: 14, fontWeight: 700, letterSpacing: '0.015em',
                                borderRadius: 10, border: '2px solid rgba(26,26,46,0.15)',
                                transition: 'all 0.22s ease',
                            }}
                                onMouseEnter={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.borderColor = '#1A1A2E'; a.style.background = 'rgba(26,26,46,0.04)'; }}
                                onMouseLeave={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.borderColor = 'rgba(26,26,46,0.15)'; a.style.background = 'transparent'; }}
                            >
                                CDMO Services
                            </a>
                        </div>

                        {/* Trust strip */}
                        <div className="h-trust" style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
                            <span style={{ fontSize: 11, fontWeight: 600, color: '#9898A8', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Certified:</span>
                            {['WHO-GMP', 'ISO 9001', 'GLP', 'Halal & Kosher'].map(c => (
                                <span key={c} style={{ fontSize: 11, fontWeight: 700, color: '#6B6B7B', letterSpacing: '0.06em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 5 }}>
                                    <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#F26522', flexShrink: 0 }} />
                                    {c}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* ── RIGHT: Stats panel ── */}
                    <div className="h-stats-panel" style={{
                        background: 'rgba(255,255,255,0.82)',
                        border: '1px solid rgba(0,0,0,0.07)',
                        borderRadius: 20,
                        overflow: 'hidden',
                        backdropFilter: 'blur(12px)',
                        boxShadow: '0 24px 64px rgba(0,0,0,0.06)',
                    }}>
                        {stats.map((s, i) => (
                            <div key={s.label} className="h-stat" style={{
                                padding: '32px 28px',
                                borderBottom: i < stats.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none',
                                transition: 'background 0.2s ease',
                                cursor: 'default',
                            }}
                                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = 'rgba(242,101,34,0.04)'}
                                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}
                            >
                                <div style={{
                                    fontSize: 'clamp(30px, 3.5vw, 44px)',
                                    fontWeight: 800, letterSpacing: '-0.04em',
                                    color: '#3d1900', lineHeight: 1, marginBottom: 6,
                                }}>
                                    {s.value}
                                    {i === 0 && <span style={{ color: '#F26522' }}>+</span>}
                                </div>
                                <div style={{ fontSize: 12, fontWeight: 600, color: '#9898A8', letterSpacing: '0.03em', textTransform: 'uppercase' }}>
                                    {s.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 1000px) { .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; } .h-stats-panel { display: grid !important; grid-template-columns: 1fr 1fr; } }
                @media (max-width: 640px) { .hero-grid { padding: 48px 20px !important; } .h-stats-panel { grid-template-columns: 1fr !important; } }
            `}</style>
        </section>
    );
};

export default HeroSection;

