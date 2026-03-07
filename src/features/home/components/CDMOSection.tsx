'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const capabilities = [
    { step: '01', title: 'Full-Scale Manufacturing', desc: 'From early-stage development to commercial production at Multi-kL GMP scale.' },
    { step: '02', title: 'Quality Compliance', desc: 'WHO-GMP, ISO 9001:2015, and GLP certified processes — audit-ready at all times.' },
    { step: '03', title: 'Accelerated Timelines', desc: 'Streamlined gene-to-product pipeline with expert project management at each stage.' },
];

const CDMOSection: React.FC = () => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!ref.current) return;
        const ctx = gsap.context(() => {
            gsap.set(['.cd-eye', '.cd-h', '.cd-p', '.cd-cta'], { opacity: 0, y: 24 });
            gsap.set('.cd-cap', { opacity: 0, x: 30 });
            gsap.set('.cd-img-wrap', { opacity: 0, y: 20 });

            ScrollTrigger.create({
                trigger: '.cd-left', start: 'top 80%', once: true,
                onEnter: () => {
                    gsap.to(['.cd-eye', '.cd-h', '.cd-p', '.cd-cta'], { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out', stagger: 0.1 });
                },
            });
            ScrollTrigger.create({
                trigger: '.cd-right', start: 'top 80%', once: true,
                onEnter: () => {
                    gsap.to('.cd-img-wrap', { opacity: 1, y: 0, duration: 0.9, ease: 'power4.out' });
                    gsap.to('.cd-cap', { opacity: 1, x: 0, duration: 0.75, stagger: 0.1, ease: 'power4.out', delay: 0.2 });
                },
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    return (
        <section id="cdmo" ref={ref} style={{ background: '#FFFFFF', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '65vh' }} className="cd-layout">

                {/* ── LEFT: Text ── */}
                <div className="cd-left" style={{ padding: '80px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderRight: '1px solid rgba(0,0,0,0.06)' }}>
                    <div className="cd-eye" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
                        <span style={{ width: 24, height: 2, background: '#F26522', borderRadius: 2 }} />
                        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F26522' }}>CDMO Services</span>
                    </div>
                    <h2 className="cd-h" style={{ fontSize: 'clamp(28px, 3.5vw, 46px)', fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.03em', color: '#3d1900', marginBottom: 22 }}>
                        From gene to{' '}
                        <span style={{ color: '#F26522' }}>finished product</span>
                    </h2>
                    <p className="cd-p" style={{ fontSize: 15.5, lineHeight: 1.72, color: '#6B6B7B', marginBottom: 40, maxWidth: 450 }}>
                        Comprehensive contract development and manufacturing services — from early-stage development to full-scale commercial production. Expert team, state-of-the-art facilities.
                    </p>
                    <a className="cd-cta" href="#footer" style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8, alignSelf: 'flex-start',
                        padding: '13px 26px', background: '#F26522', color: '#fff',
                        fontSize: 13, fontWeight: 700, letterSpacing: '0.02em',
                        borderRadius: 10, border: '2px solid #F26522',
                        transition: 'all 0.22s ease',
                    }}
                        onMouseEnter={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.background = '#D4521A'; a.style.borderColor = '#D4521A'; a.style.boxShadow = '0 8px 24px rgba(242,101,34,0.25)'; a.style.transform = 'translateY(-1px)'; }}
                        onMouseLeave={e => { const a = e.currentTarget as HTMLAnchorElement; a.style.background = '#F26522'; a.style.borderColor = '#F26522'; a.style.boxShadow = ''; a.style.transform = ''; }}
                    >
                        Learn More
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
                    </a>
                </div>

                {/* ── RIGHT: Image + Capabilities ── */}
                <div className="cd-right" style={{ display: 'flex', flexDirection: 'column' }}>
                    {/* Image placeholder */}
                    <div className="cd-img-wrap" style={{
                        flex: 1, background: 'linear-gradient(140deg, #F4F4F8 0%, #EBEBF0 100%)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        minHeight: 260, position: 'relative', overflow: 'hidden',
                        borderBottom: '1px solid rgba(0,0,0,0.06)',
                    }}>
                        {/* Decorative circles */}
                        <div style={{ position: 'absolute', width: 280, height: 280, border: '1px solid rgba(242,101,34,0.12)', borderRadius: '50%' }} />
                        <div style={{ position: 'absolute', width: 180, height: 180, border: '1px solid rgba(242,101,34,0.18)', borderRadius: '50%' }} />
                        <div style={{
                            position: 'relative', zIndex: 1,
                            width: 80, height: 80, borderRadius: 20,
                            background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 40, boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                        }}>🏭</div>
                        {/* Tag */}
                        <div style={{
                            position: 'absolute', bottom: 20, right: 20,
                            background: '#3d1900', color: '#fff',
                            fontSize: 11, fontWeight: 700, letterSpacing: '0.1em',
                            textTransform: 'uppercase', padding: '7px 16px', borderRadius: 8,
                        }}>Multi-kL GMP</div>
                    </div>

                    {/* Capability steps */}
                    <div style={{ background: '#FAFAFA' }}>
                        {capabilities.map((cap, i) => (
                            <div key={cap.title} className="cd-cap" style={{
                                display: 'flex', gap: 20, alignItems: 'flex-start',
                                padding: '22px 32px',
                                borderBottom: i < capabilities.length - 1 ? '1px solid rgba(0,0,0,0.06)' : 'none',
                                transition: 'background 0.2s',
                                cursor: 'default',
                            }}
                                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = '#fff'}
                                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = 'transparent'}
                            >
                                <div style={{
                                    width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                                    background: 'rgba(242,101,34,0.08)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: 11, fontWeight: 800, color: '#F26522',
                                }}>{cap.step}</div>
                                <div>
                                    <div style={{ fontSize: 14, fontWeight: 700, color: '#3d1900', marginBottom: 4, letterSpacing: '-0.01em' }}>{cap.title}</div>
                                    <div style={{ fontSize: 13, color: '#6B6B7B', lineHeight: 1.6 }}>{cap.desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 900px) {
                    .cd-layout { grid-template-columns: 1fr !important; }
                    .cd-left { padding: 48px 24px !important; }
                    .cd-right .cd-cap { padding: 18px 24px !important; }
                }
            `}</style>
        </section>
    );
};

export default CDMOSection;

