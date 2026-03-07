'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

interface Product { name: string; description: string; tags: string[]; emoji: string; }

const bioApis: Product[] = [
    { name: 'L-Asparaginase Bulk', description: 'Key enzyme in leukemia therapy (ALL). High purity bulk API for pharmaceutical formulations.', tags: ['Bio-API', 'Oncology'], emoji: '💊' },
    { name: 'Pegaspargase Bulk', description: 'Pegylated form of L-asparaginase offering prolonged therapeutic activity with reduced immunogenicity.', tags: ['PEGylated', 'Bio-API'], emoji: '🧬' },
    { name: 'Streptokinase Bulk', description: 'Thrombolytic enzyme for clot-dissolving in myocardial infarction treatment.', tags: ['Bio-API', 'Cardiology'], emoji: '❤️' },
    { name: 'Sodium Hyaluronate', description: 'Provides lubrication for joint injections in knee osteoarthritis treatment.', tags: ['Bio-API', 'Orthopedics'], emoji: '🦴' },
];

const bioReagents: Product[] = [
    { name: 'Provinase®', description: 'Genetically engineered endonuclease from Serratia marcescens for nucleic acid removal.', tags: ['Endonuclease', 'GMP'], emoji: '🔬' },
    { name: 'Carboxypeptidase B', description: 'Serine protease for cleaving C-terminal lysine and arginine in biopharmaceutical processing.', tags: ['Protease', 'Bioprocessing'], emoji: '⚗️' },
    { name: 'Trypsin (USP Grade)', description: 'Recombinant enzyme essential for insulin production and cell culture applications.', tags: ['USP-Grade', 'AOF'], emoji: '🧫' },
    { name: 'Recombinant Albumin', description: 'High-purity excipient for vaccines, cell culture supplements, and drug stabilization.', tags: ['Excipient', 'AOF'], emoji: '💉' },
];

const ProductsSection: React.FC = () => {
    const ref = useRef<HTMLDivElement>(null);
    const [tab, setTab] = useState(0);

    useEffect(() => {
        if (!ref.current) return;
        const ctx = gsap.context(() => {
            gsap.set(['.ps-eye', '.ps-h', '.ps-sub'], { opacity: 0, y: 24 });
            gsap.set('.ps-card', { opacity: 0, y: 36 });

            ScrollTrigger.create({
                trigger: '.ps-head', start: 'top 80%', once: true,
                onEnter: () => {
                    gsap.to(['.ps-eye', '.ps-h', '.ps-sub'], { opacity: 1, y: 0, duration: 0.8, ease: 'power4.out', stagger: 0.1 });
                },
            });
            ScrollTrigger.create({
                trigger: '.ps-grid-wrap', start: 'top 85%', once: true,
                onEnter: () => gsap.to('.ps-card', { opacity: 1, y: 0, duration: 0.75, stagger: 0.09, ease: 'power4.out' }),
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    const products = tab === 0 ? bioApis : bioReagents;

    return (
        <section id="products" ref={ref} style={{ background: '#F4F4F8' }}>
            {/* ── Header ─────────────────────────── */}
            <div className="ps-head" style={{ padding: '72px 60px 48px', maxWidth: 1440, margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 32, flexWrap: 'wrap' }}>
                    <div>
                        <div className="ps-eye" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                            <span style={{ width: 24, height: 2, background: '#F26522', borderRadius: 2 }} />
                            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#F26522' }}>Our Products</span>
                        </div>
                        <h2 className="ps-h" style={{ fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em', color: '#3d1900' }}>
                            Premium bioreagents &{' '}
                            <span style={{ color: '#F26522' }}>bio-APIs</span>
                        </h2>
                    </div>
                    <p className="ps-sub" style={{ fontSize: 15, color: '#6B6B7B', maxWidth: 400, lineHeight: 1.65 }}>
                        Commercialized across pharmaceutical and biopharmaceutical markets worldwide with the highest quality standards.
                    </p>
                </div>

                {/* Tabs */}
                <div style={{ display: 'flex', gap: 0, marginTop: 40, background: 'rgba(255,255,255,0.6)', borderRadius: 10, padding: 4, alignSelf: 'flex-start', width: 'fit-content', border: '1px solid rgba(0,0,0,0.07)' }}>
                    {['Bio-APIs', 'Recombinant Bio-Reagents'].map((label, i) => (
                        <button
                            key={label}
                            onClick={() => setTab(i)}
                            style={{
                                padding: '9px 24px',
                                fontSize: 13, fontWeight: 700, letterSpacing: '0.01em',
                                color: tab === i ? '#3d1900' : '#9898A8',
                                background: tab === i ? '#fff' : 'transparent',
                                border: 'none', borderRadius: 8,
                                cursor: 'pointer', fontFamily: 'inherit',
                                boxShadow: tab === i ? '0 1px 8px rgba(0,0,0,0.08)' : 'none',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* ── Cards ──────────────────────────── */}
            <div className="ps-grid-wrap" style={{ padding: '0 60px 72px', maxWidth: 1440, margin: '0 auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }} className="ps-grid">
                    {products.map((product) => (
                        <div
                            key={product.name}
                            className="ps-card"
                            style={{
                                background: '#fff',
                                borderRadius: 16,
                                padding: '28px 24px',
                                border: '1px solid rgba(0,0,0,0.07)',
                                transition: 'all 0.25s ease',
                                cursor: 'pointer',
                            }}
                            onMouseEnter={e => {
                                const d = e.currentTarget as HTMLDivElement;
                                d.style.transform = 'translateY(-4px)';
                                d.style.boxShadow = '0 16px 48px rgba(0,0,0,0.1)';
                                d.style.borderColor = 'rgba(242,101,34,0.25)';
                            }}
                            onMouseLeave={e => {
                                const d = e.currentTarget as HTMLDivElement;
                                d.style.transform = '';
                                d.style.boxShadow = '';
                                d.style.borderColor = 'rgba(0,0,0,0.07)';
                            }}
                        >
                            {/* Icon */}
                            <div style={{
                                width: 52, height: 52, borderRadius: 12,
                                background: 'rgba(242,101,34,0.08)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: 24, marginBottom: 18,
                            }}>
                                {product.emoji}
                            </div>

                            {/* Name */}
                            <div style={{ fontSize: 15, fontWeight: 700, color: '#3d1900', marginBottom: 10, letterSpacing: '-0.01em', lineHeight: 1.35 }}>
                                {product.name}
                            </div>

                            {/* Description */}
                            <div style={{ fontSize: 13, color: '#6B6B7B', lineHeight: 1.65, marginBottom: 18 }}>
                                {product.description}
                            </div>

                            {/* Tags */}
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                                {product.tags.map(tag => (
                                    <span key={tag} style={{
                                        fontSize: 10, fontWeight: 700, letterSpacing: '0.07em',
                                        textTransform: 'uppercase', padding: '4px 10px',
                                        background: 'rgba(242,101,34,0.08)', color: '#F26522',
                                        borderRadius: 6,
                                    }}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                @media (max-width: 1100px) { .ps-grid { grid-template-columns: repeat(2, 1fr) !important; } }
                @media (max-width: 640px) {
                    .ps-grid { grid-template-columns: 1fr !important; }
                    .ps-head { padding: 48px 20px 36px !important; }
                    .ps-grid-wrap { padding: 0 20px 48px !important; }
                }
            `}</style>
        </section>
    );
};

export default ProductsSection;

