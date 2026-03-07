'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const highlights = [
    { num: '01', title: 'R&D to GMP', desc: 'Scalable from research-grade to Multi-kL GMP manufacturing with full compliance.' },
    { num: '02', title: 'Animal Origin Free', desc: 'AOF products ensuring maximum safety, compliance, and global regulatory acceptance.' },
    { num: '03', title: 'WHO-GMP Certified', desc: 'Meeting the highest global quality and regulatory standards for pharmaceuticals.' },
    { num: '04', title: 'Global Presence', desc: 'Commercial operations in the USA and expanding worldwide to key pharma markets.' },
];

const AboutSection: React.FC = () => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!ref.current) return;
        const ctx = gsap.context(() => {
            gsap.set(['.ab-eye', '.ab-h', '.ab-p', '.ab-link'], { opacity: 0, y: 24 });
            gsap.set('.ab-img', { opacity: 0, x: -30 });
            gsap.set('.ab-card', { opacity: 0, y: 32 });

            ScrollTrigger.batch(['.ab-eye', '.ab-h', '.ab-p', '.ab-link'], {
                start: 'top 82%', once: true,
                onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out', stagger: 0.08 }),
            });
            ScrollTrigger.create({
                trigger: '.ab-img', start: 'top 85%', once: true,
                onEnter: () => gsap.to('.ab-img', { opacity: 1, x: 0, duration: 1, ease: 'power4.out' }),
            });
            ScrollTrigger.create({
                trigger: '.ab-cards-row', start: 'top 85%', once: true,
                onEnter: () => gsap.to('.ab-card', { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, ease: 'power4.out' }),
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section id="about" ref={ref} style={{ background: '#FFFFFF' }}>
            {/* ── Hero two-col ─────────────────────── */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '60vh' }} className="ab-layout">

                {/* Left: Visual */}
                <div className="ab-img" style={{
                    background: 'linear-gradient(140deg, #FAFAFA 0%, #F0F0F4 100%)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    position: 'relative', overflow: 'hidden', minHeight: 440,
                    borderRight: '1px solid rgba(0,0,0,0.06)',
                }}>
                    {/* Decorative rings */}
                    {[300, 220, 140].map((size, i) => (
                        <div key={size} style={{
                            position: 'absolute',
                            width: size, height: size,
                            border: `1px solid rgba(242,101,34,${0.08 + i * 0.06})`,
                            borderRadius: '50%',
                        }} />
                    ))}
                    <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                        <div style={{
                            width: 80, height: 80, borderRadius: 20, background: '#fff',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 16px', fontSize: 40,
                            boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                        }}>
                            🔬
                        </div>
                        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#9898A8' }}>
                            Cutting-Edge
                        </div>
                    </div>
                    {/* Est tag */}
                    <div style={{
                        position: 'absolute', top: 24, left: 24,
                        background: '#F26522', color: '#fff',
                        fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
                        textTransform: 'uppercase', padding: '6px 14px', borderRadius: 6,
                    }}>
                        Est. 2019
                    </div>
                    {/* Stat pill */}
                    <div style={{
                        position: 'absolute', bottom: 24, right: 24,
                        background: '#fff', border: '1px solid rgba(0,0,0,0.07)',
                        borderRadius: 12, padding: '12px 20px',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                    }}>
                        <div style={{ fontSize: 22, fontWeight: 800, color: '#3d1900', letterSpacing: '-0.03em' }}>10<span style={{ color: '#F26522' }}>+</span></div>
                        <div style={{ fontSize: 11, fontWeight: 600, color: '#9898A8', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Products</div>
                    </div>
                </div>

                {/* Right: Text */}
                <div style={{ padding: '72px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div className="ab-eye" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
                        <span style={{ width: 24, height: 2, background: '#F26522', borderRadius: 2 }} />
                        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F26522' }}>About Us</span>
                    </div>
                    <h2 className="ab-h" style={{ fontSize: 'clamp(28px, 3.5vw, 46px)', fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.03em', color: '#3d1900', marginBottom: 22 }}>
                        Pioneering premium <br />
                        <span style={{ color: '#F26522' }}>bioreagents</span> for<br />
                        global pharma
                    </h2>
                    <p className="ab-p" style={{ fontSize: 15.5, lineHeight: 1.72, color: '#6B6B7B', marginBottom: 14, maxWidth: 460 }}>
                        Provis Biolabs is a fast-growing biotechnology company specializing in premium bioreagents for global pharmaceutical applications. Since 2019, we&apos;ve commercialized 10 products across 20+ countries.
                    </p>
                    <p className="ab-p" style={{ fontSize: 15.5, lineHeight: 1.72, color: '#6B6B7B', marginBottom: 40, maxWidth: 460 }}>
                        Our capabilities span R&D to GMP manufacturing, backed by WHO-GMP, GLP, ISO 9001:2015, Halal, and Kosher certifications.
                    </p>
                    <a className="ab-link" href="#products" style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8, alignSelf: 'flex-start',
                        padding: '13px 26px', background: '#3d1900', color: '#fff',
                        fontSize: 13, fontWeight: 700, letterSpacing: '0.02em',
                        borderRadius: 10, border: '2px solid #3d1900',
                        transition: 'all 0.22s ease',
                    }}
                        onMouseEnter={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.background = '#F26522'; a.style.borderColor = '#F26522'; }}
                        onMouseLeave={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.background = '#3d1900'; a.style.borderColor = '#3d1900'; }}
                    >
                        Know More
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
                    </a>
                </div>
            </div>

            {/* ── Capability cards ─────────────────── */}
            <div className="ab-cards-row" style={{ borderTop: '1px solid rgba(0,0,0,0.06)', background: '#FAFAFA', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }}>
                {highlights.map((h, i) => (
                    <div key={h.title} className="ab-card" style={{
                        padding: '36px 32px',
                        borderRight: i < 3 ? '1px solid rgba(0,0,0,0.06)' : 'none',
                        transition: 'background 0.25s',
                        cursor: 'default',
                    }}
                        onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = '#fff'}
                        onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}
                    >
                        <div style={{
                            display: 'inline-flex', width: 36, height: 36,
                            borderRadius: 8, background: 'rgba(242,101,34,0.08)',
                            alignItems: 'center', justifyContent: 'center',
                            fontSize: 11, fontWeight: 800, color: '#F26522',
                            letterSpacing: '0.02em', marginBottom: 16,
                        }}>{h.num}</div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: '#3d1900', marginBottom: 8, letterSpacing: '-0.01em' }}>{h.title}</div>
                        <div style={{ fontSize: 13.5, color: '#6B6B7B', lineHeight: 1.6 }}>{h.desc}</div>
                    </div>
                ))}
            </div>

            <style>{`
                @media (max-width: 900px) {
                    .ab-layout { grid-template-columns: 1fr !important; }
                    .ab-cards-row { grid-template-columns: 1fr 1fr !important; }
                    .ab-layout > div:last-child { padding: 48px 24px !important; }
                }
                @media (max-width: 580px) { .ab-cards-row { grid-template-columns: 1fr !important; } }
            `}</style>
        </section>
    );
};

export default AboutSection;


