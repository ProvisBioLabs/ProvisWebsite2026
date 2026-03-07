'use client';

import React from 'react';
import Image from 'next/image';

const Footer: React.FC = () => {
    const quickLinks = [
        { label: 'About Us', href: '#about' },
        { label: 'Products', href: '#products' },
        { label: 'CDMO Services', href: '#cdmo' },
        { label: 'Careers', href: '#footer' },
    ];
    const productLinks = [
        { label: 'Biosimilars', href: '#products' },
        { label: "Bio-API's", href: '#products' },
        { label: 'Bio-Reagents', href: '#products' },
        { label: 'Synthetic Peptides', href: '#products' },
    ];

    return (
        <footer id="footer" style={{ background: '#fff9f5' }}>

            {/* ── CTA Banner ─────────────────────────── */}
            <div style={{
                background: '#fff',
                borderRadius: 20,
                margin: '0 40px',
                marginTop: -32,
                padding: '48px 52px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 32,
                boxShadow: '0 8px 40px rgba(245,111,49,0.10)',
                border: '1px solid rgba(245,111,49,0.12)',
                flexWrap: 'wrap',
            }} className="footer-cta-card">
                <div>
                    <h2 style={{ fontSize: 'clamp(22px, 2.5vw, 34px)', fontWeight: 800, letterSpacing: '-0.03em', color: '#3d1900', marginBottom: 10, lineHeight: 1.1 }}>
                        Ready to partner with <span style={{ color: '#F26522' }}>Provis Biolabs?</span>
                    </h2>
                    <p style={{ fontSize: 15, color: '#6B6B7B', lineHeight: 1.65 }}>
                        Explore CDMO partnerships, product licensing, and biomanufacturing solutions.
                    </p>
                </div>
                <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
                    <a href="#footer" style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        padding: '13px 26px', border: '1.5px solid rgba(245,111,49,0.35)',
                        color: '#7a5034', fontSize: 13, fontWeight: 600,
                        borderRadius: 10, transition: 'all 0.2s',
                    }}
                        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = '#f56f31'; (e.currentTarget as HTMLAnchorElement).style.color = '#f56f31'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(245,111,49,0.35)'; (e.currentTarget as HTMLAnchorElement).style.color = '#7a5034'; }}
                    >
                        Request Quote
                    </a>
                    <a href="mailto:info@provisbiolabs.com" style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        padding: '13px 26px', background: '#F26522', color: '#fff',
                        fontSize: 13, fontWeight: 700, borderRadius: 10,
                        transition: 'all 0.2s',
                    }}
                        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#D4521A'; (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-1px)'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#F26522'; (e.currentTarget as HTMLAnchorElement).style.transform = ''; }}
                    >
                        Contact Us
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
                    </a>
                </div>
            </div>

            {/* ── Main Footer Body ───────────────────── */}
            <div style={{ padding: '64px 40px 40px', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', gap: 48, maxWidth: 1440, margin: '0 auto' }} className="footer-grid">

                {/* Brand */}
                <div>
                    <div style={{ marginBottom: 18 }}>
                        <Image src="/provis-logo.png" alt="Provis Biolabs" width={140} height={36} style={{ objectFit: 'contain' }} />
                    </div>
                    <p style={{ fontSize: 14, color: '#6B6B7B', lineHeight: 1.7, maxWidth: 300, marginBottom: 24 }}>
                        A fast-growing biotechnology company specializing in premium bioreagents for global pharmaceutical and biopharmaceutical applications.
                    </p>
                    <a
                        href="https://www.linkedin.com/company/provis-biolabs-private-limited"
                        target="_blank" rel="noopener noreferrer"
                        style={{
                            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                            width: 38, height: 38, borderRadius: 10,
                            background: '#E8E8F0', color: '#6B6B7B',
                            transition: 'all 0.2s',
                        }}
                        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#0077B5'; (e.currentTarget as HTMLAnchorElement).style.color = '#fff'; }}
                        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#E8E8F0'; (e.currentTarget as HTMLAnchorElement).style.color = '#6B6B7B'; }}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                            <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
                        </svg>
                    </a>
                </div>

                {/* Company */}
                <div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#b89a80', marginBottom: 20 }}>Company</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                        {quickLinks.map(link => (
                            <a key={link.label} href={link.href} style={{ fontSize: 14, color: '#7a5034', transition: 'color 0.2s' }}
                                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = '#f56f31'}
                                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = '#7a5034'}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Products */}
                <div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#b89a80', marginBottom: 20 }}>Products</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                        {productLinks.map(link => (
                            <a key={link.label} href={link.href} style={{ fontSize: 14, color: '#7a5034', transition: 'color 0.2s' }}
                                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = '#f56f31'}
                                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = '#7a5034'}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Contact */}
                <div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#b89a80', marginBottom: 20 }}>Contact (USA)</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                            <span style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(242,101,34,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F26522" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                            </span>
                            <div style={{ fontSize: 13, color: '#7a5034', lineHeight: 1.65 }}>
                                Provis Biolabs LLC<br />
                                111 Roberts St, F #109<br />
                                East Hartford, CT 06108, USA
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                            <span style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(242,101,34,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F26522" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19 19 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z" /></svg>
                            </span>
                            <span style={{ fontSize: 13, color: '#7a5034' }}>+1 (650) 996-4951</span>
                        </div>
                        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                            <span style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(242,101,34,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#F26522" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                            </span>
                            <a href="mailto:info@provisbiolabs.com" style={{ fontSize: 13, color: '#6B6B7B', transition: 'color 0.2s' }}
                                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = '#F26522'}
                                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = '#6B6B7B'}
                            >
                                info@provisbiolabs.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Bottom bar ─────────────────────────── */}
            <div style={{ borderTop: '1px solid rgba(245,111,49,0.14)', padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, maxWidth: 1440, margin: '0 auto' }}>
                <span style={{ fontSize: 12, color: '#b89a80' }}>
                    © {new Date().getFullYear()} Provis Biolabs. All Rights Reserved.
                </span>
                <div style={{ display: 'flex', gap: 24 }}>
                    {['Privacy Policy', 'Cookie Policy', 'Terms & Conditions'].map(link => (
                        <a key={link} href={link === 'Cookie Policy' ? '/cookie-policy' : '#'} style={{ fontSize: 12, color: '#b89a80', transition: 'color 0.2s' }}
                            onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = '#7a5034'}
                            onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = '#b89a80'}
                        >
                            {link}
                        </a>
                    ))}
                </div>
            </div>

            <style>{`
                @media (max-width: 1100px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
                @media (max-width: 600px) {
                    .footer-grid { grid-template-columns: 1fr !important; padding: 48px 20px 32px !important; }
                    .footer-cta-card { margin: 0 16px !important; padding: 32px 24px !important; }
                }
            `}</style>
        </footer>
    );
};

export default Footer;

