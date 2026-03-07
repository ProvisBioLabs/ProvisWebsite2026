'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';

interface NavChild { label: string; href: string; }
interface NavSection { title?: string; items: NavChild[]; }
interface NavItem { label: string; href: string; sections?: NavSection[]; }

const NAV_ITEMS: NavItem[] = [
    { label: 'Home', href: '#' },
    {
        label: 'Our Company', href: '#about',
        sections: [
            { title: 'About Provis', items: [{ label: 'About Us', href: '#about' }, { label: 'Our Founder', href: '#about' }] },
            { title: 'Commitment', items: [{ label: 'Our Practices', href: '#about' }, { label: 'Social Responsibility', href: '#about' }] },
        ],
    },
    {
        label: 'Our Technology', href: '#products',
        sections: [
            { title: 'R&D', items: [{ label: 'Research Focus', href: '#products' }, { label: 'Product Pipeline', href: '#products' }] },
            { title: 'Production', items: [{ label: 'Capabilities', href: '#products' }] },
        ],
    },
    {
        label: 'Products', href: '#products',
        sections: [
            { title: 'Active Pharmaceuticals', items: [{ label: 'Biosimilars', href: '#products' }, { label: "Bio-API's", href: '#products' }, { label: 'Synthetic Peptides', href: '#products' }] },
            { title: 'Reagents', items: [{ label: 'Recombinant Bio-Reagents', href: '#products' }] },
        ],
    },
    { label: 'CDMO Services', href: '#cdmo' },
    {
        label: 'Facilities', href: '#about',
        sections: [
            { title: 'Infrastructure', items: [{ label: 'Manufacturing Sites', href: '#about' }, { label: 'Quality Systems', href: '#about' }] },
            { title: 'Compliance', items: [{ label: 'Accreditations', href: '#about' }] },
        ],
    },
    {
        label: 'Connect With Us', href: '#footer',
        sections: [
            { title: 'Contact', items: [{ label: 'Business Enquiry', href: '#footer' }, { label: 'Partners', href: '#footer' }] },
            { title: 'Opportunities', items: [{ label: 'Careers', href: '#footer' }] },
        ],
    },
];

const Navbar: React.FC = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState<string | null>(null);
    const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
    const [scrollY, setScrollY] = useState(0);
    const menuTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        const onScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrolled = scrollY > 20;
    const shrink = Math.min(scrollY / 100, 1);
    const topPad = Math.round(18 - shrink * 8);

    const handleMouseEnter = useCallback((label: string) => {
        if (menuTimeout.current) clearTimeout(menuTimeout.current);
        setActiveMenu(label);
    }, []);

    const handleMouseLeave = useCallback(() => {
        menuTimeout.current = setTimeout(() => setActiveMenu(null), 100);
    }, []);

    return (
        <>
            <header className={`nav-header ${scrolled ? 'nav-scrolled' : ''}`}>
                {/* ── TOP TIER ─────────────────────── */}
                <div className="nav-top" style={{ paddingTop: topPad, paddingBottom: topPad }}>
                    {/* Logo */}
                    <a href="#" className="nav-logo">
                        <Image
                            src="/provis-logo.png"
                            alt="Provis Biolabs"
                            width={160} height={44} priority
                            style={{ objectFit: 'contain', height: scrolled ? 34 : 40, width: 'auto', transition: 'height 0.3s ease' }}
                        />
                    </a>

                    {/* Search */}
                    <div className="nav-search-wrap">
                        <div className="nav-search">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9898A8" strokeWidth="2" strokeLinecap="round">
                                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                            </svg>
                            <input type="search" placeholder="Search products, technologies, and more..." className="nav-search-input" />
                            <button type="submit" className="nav-search-btn" onClick={e => e.preventDefault()}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <polyline points="9 18 15 12 9 6" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* CTAs + Mobile toggle */}
                    <div className="nav-actions">
                        <a href="#footer" className="nav-btn-outline">Request Quote</a>
                        <a href="#footer" className="nav-btn-filled">Partner With Us</a>
                        <button className="nav-hamburger" onClick={() => setMobileOpen(o => !o)}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* ── BOTTOM TIER ─────────────────── */}
                <div className="nav-bottom">
                    <nav className="nav-links">
                        {NAV_ITEMS.map(item => (
                            <div
                                key={item.label}
                                className="nav-item"
                                onMouseEnter={() => handleMouseEnter(item.label)}
                                onMouseLeave={handleMouseLeave}
                            >
                                <a
                                    href={item.href}
                                    className={`nav-link ${activeMenu === item.label ? 'nav-link--active' : ''}`}
                                >
                                    {item.label}
                                    {item.sections && (
                                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"
                                            stroke="currentColor" strokeWidth="1.8"
                                            className={`nav-chevron ${activeMenu === item.label ? 'nav-chevron--open' : ''}`}>
                                            <polyline points="1 3 5 7 9 3" />
                                        </svg>
                                    )}
                                </a>

                                {item.sections && (
                                    <div
                                        className={`mega-menu ${activeMenu === item.label ? 'mega-menu--open' : ''}`}
                                        onMouseEnter={() => handleMouseEnter(item.label)}
                                        onMouseLeave={handleMouseLeave}
                                    >
                                        <div className="mega-menu-inner">
                                            {item.sections.map((section, idx) => (
                                                <div key={idx} className="mega-col">
                                                    {section.title && (
                                                        <div className="mega-section-title">{section.title}</div>
                                                    )}
                                                    {section.items.map(child => (
                                                        <a
                                                            key={child.label}
                                                            href={child.href}
                                                            className="mega-link"
                                                            onClick={() => setActiveMenu(null)}
                                                        >
                                                            <span className="mega-link-dot" />
                                                            {child.label}
                                                        </a>
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    <div className="nav-bottom-ctas">
                        <a href="#footer" className="nav-btn-outline-sm">Quote</a>
                        <a href="#footer" className="nav-btn-filled-sm">Partner With Us</a>
                    </div>
                </div>
            </header>

            {/* Mobile Drawer */}
            <div className={`drawer-overlay ${mobileOpen ? 'drawer-overlay--open' : ''}`} onClick={() => setMobileOpen(false)} />
            <div className={`drawer ${mobileOpen ? 'drawer--open' : ''}`}>
                <div className="drawer-header">
                    <Image src="/provis-logo.png" alt="Provis Biolabs" width={120} height={32} style={{ objectFit: 'contain' }} />
                    <button onClick={() => setMobileOpen(false)} className="drawer-close">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>
                <div className="drawer-search">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9898A8" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                    <input type="search" placeholder="Search..." style={{ flex: 1, border: 'none', background: 'transparent', fontSize: 14, fontFamily: 'inherit', outline: 'none' }} />
                </div>
                <nav className="drawer-nav">
                    {NAV_ITEMS.map(item => (
                        <div key={item.label}>
                            {item.sections ? (
                                <>
                                    <button className="drawer-nav-item" onClick={() => setMobileExpanded(p => p === item.label ? null : item.label)}>
                                        <span>{item.label}</span>
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8"
                                            style={{ transform: mobileExpanded === item.label ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.25s' }}>
                                            <polyline points="1 4 6 8 11 4" />
                                        </svg>
                                    </button>
                                    {mobileExpanded === item.label && (
                                        <div className="drawer-sub">
                                            {item.sections.map((s, i) => (
                                                <div key={i}>
                                                    {s.title && <div className="drawer-sub-title">{s.title}</div>}
                                                    {s.items.map(child => (
                                                        <a key={child.label} href={child.href} className="drawer-sub-link" onClick={() => setMobileOpen(false)}>
                                                            {child.label}
                                                        </a>
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <a href={item.href} className="drawer-nav-item" onClick={() => setMobileOpen(false)}>{item.label}</a>
                            )}
                        </div>
                    ))}
                </nav>
                <div className="drawer-footer">
                    <a href="#footer" className="drawer-btn-outline" onClick={() => setMobileOpen(false)}>Request Quote</a>
                    <a href="#footer" className="drawer-btn-filled" onClick={() => setMobileOpen(false)}>Partner With Us</a>
                </div>
            </div>

            <div className="nav-spacer" />

            <style>{`
                /* ── HEADER BASE ─────────────────────── */
                .nav-header {
                    position: fixed; top: 0; left: 0; right: 0;
                    z-index: 1000;
                    background: rgba(255,255,255,0.98);
                    border-bottom: 1px solid rgba(0,0,0,0.06);
                    transition: box-shadow 0.3s ease, background 0.3s ease;
                }
                .nav-scrolled {
                    background: rgba(255,255,255,0.95);
                    backdrop-filter: blur(24px) saturate(180%);
                    -webkit-backdrop-filter: blur(24px) saturate(180%);
                    box-shadow: 0 1px 0 rgba(0,0,0,0.06), 0 4px 24px rgba(0,0,0,0.04);
                }

                /* ── TOP TIER ───────────────────────── */
                .nav-top {
                    display: flex; align-items: center;
                    padding-left: 32px; padding-right: 32px;
                    gap: 20px; transition: padding 0.3s ease;
                }
                .nav-logo { display: flex; align-items: center; flex-shrink: 0; transition: opacity 0.2s; }
                .nav-logo:hover { opacity: 0.75; }

                /* Search */
                .nav-search-wrap { flex: 1; max-width: 580px; }
                .nav-search {
                    display: flex; align-items: center; gap: 10;
                    background: #F4F4F8;
                    border: 1.5px solid transparent;
                    border-radius: 10px;
                    padding: 0 14px;
                    height: 42px;
                    transition: all 0.25s ease;
                }
                .nav-search:focus-within {
                    background: #fff;
                    border-color: rgba(242,101,34,0.4);
                    box-shadow: 0 0 0 4px rgba(242,101,34,0.08);
                }
                .nav-search-input {
                    flex: 1; border: none; background: transparent;
                    font-size: 13.5px; font-family: inherit; font-weight: 500;
                    color: #1A1A2E; outline: none;
                }
                .nav-search-input::placeholder { color: #9898A8; }
                .nav-search-btn {
                    width: 28px; height: 28px; border-radius: 6px;
                    background: #F26522; border: none; cursor: pointer;
                    display: flex; align-items: center; justify-content: center;
                    color: #fff; flex-shrink: 0;
                    transition: background 0.2s;
                }
                .nav-search-btn:hover { background: #D4521A; }

                /* Actions */
                .nav-actions { display: flex; gap: 10px; align-items: center; flex-shrink: 0; }
                .nav-btn-outline {
                    display: inline-flex; align-items: center;
                    padding: 9px 18px; font-size: 13px; font-weight: 600;
                    color: #4A4A5A; letter-spacing: 0.01em;
                    border: 1.5px solid rgba(0,0,0,0.12);
                    border-radius: 8px;
                    transition: all 0.2s ease;
                }
                .nav-btn-outline:hover { border-color: #1A1A2E; color: #1A1A2E; }
                .nav-btn-filled {
                    display: inline-flex; align-items: center;
                    padding: 9px 18px; font-size: 13px; font-weight: 700;
                    background: #F26522; color: #fff; letter-spacing: 0.01em;
                    border-radius: 8px;
                    transition: background 0.2s;
                    border: 1.5px solid #F26522;
                }
                .nav-btn-filled:hover { background: #D4521A; border-color: #D4521A; }
                .nav-hamburger {
                    display: none; padding: 8px; color: #1A1A2E;
                    border-radius: 6px;
                    transition: background 0.2s;
                }
                .nav-hamburger:hover { background: #F4F4F8; }

                /* ── BOTTOM TIER ────────────────────── */
                .nav-bottom {
                    display: flex; align-items: center; justify-content: space-between;
                    padding: 0 32px;
                    border-top: 1px solid rgba(0,0,0,0.05);
                }
                .nav-links { display: flex; align-items: center; }
                .nav-item { position: relative; }
                .nav-link {
                    display: flex; align-items: center; gap: 4px;
                    padding: 12px 14px; font-size: 13px; font-weight: 600;
                    color: #6B6B7B; letter-spacing: 0.01em;
                    transition: color 0.2s; position: relative;
                    white-space: nowrap;
                }
                .nav-link:hover, .nav-link--active { color: #1A1A2E; }
                .nav-link::after {
                    content: ''; position: absolute; bottom: 0; left: 14px; right: 14px;
                    height: 2px; background: #F26522; border-radius: 2px 2px 0 0;
                    transform: scaleX(0); transition: transform 0.25s ease;
                    transform-origin: left;
                }
                .nav-link--active::after, .nav-link:hover::after { transform: scaleX(1); }
                .nav-chevron { transition: transform 0.25s ease; }
                .nav-chevron--open { transform: rotate(180deg); }

                /* Mega menu */
                .mega-menu {
                    position: absolute; top: 100%; left: 50%;
                    transform: translateX(-50%) translateY(-6px) scaleY(0.96);
                    transform-origin: top center;
                    opacity: 0; visibility: hidden; pointer-events: none;
                    transition: all 0.28s cubic-bezier(0.23, 1, 0.32, 1);
                    padding-top: 4px; z-index: 500;
                }
                .mega-menu--open {
                    transform: translateX(-50%) translateY(0) scaleY(1);
                    opacity: 1; visibility: visible; pointer-events: auto;
                }
                .mega-menu-inner {
                    background: #fff;
                    border: 1px solid rgba(0,0,0,0.08);
                    border-radius: 14px;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.1), 0 4px 16px rgba(0,0,0,0.04);
                    padding: 24px 28px; display: flex; gap: 36px; min-width: 380px;
                }
                .mega-col { flex: 1; }
                .mega-section-title {
                    font-size: 10px; font-weight: 700; letter-spacing: 0.12em;
                    text-transform: uppercase; color: #9898A8; margin-bottom: 12px;
                    padding-bottom: 10px; border-bottom: 1px solid rgba(0,0,0,0.06);
                }
                .mega-link {
                    display: flex; align-items: center; gap: 10px;
                    padding: 8px 10px; font-size: 13.5px; font-weight: 500;
                    color: #2D2D3A; border-radius: 8px;
                    transition: all 0.18s ease;
                }
                .mega-link:hover { background: rgba(242,101,34,0.06); color: #F26522; }
                .mega-link-dot {
                    width: 4px; height: 4px; border-radius: 50%;
                    background: #ccc; flex-shrink: 0;
                    transition: background 0.18s;
                }
                .mega-link:hover .mega-link-dot { background: #F26522; }

                /* Bottom-tier CTAs */
                .nav-bottom-ctas { display: flex; gap: 8px; }
                .nav-btn-outline-sm {
                    padding: 7px 14px; font-size: 12px; font-weight: 600;
                    color: #4A4A5A; border: 1.5px solid rgba(0,0,0,0.12);
                    border-radius: 6px; letter-spacing: 0.01em; transition: all 0.2s;
                }
                .nav-btn-outline-sm:hover { border-color: #1A1A2E; color: #1A1A2E; }
                .nav-btn-filled-sm {
                    padding: 7px 14px; font-size: 12px; font-weight: 700;
                    background: #F26522; color: #fff; border-radius: 6px;
                    letter-spacing: 0.01em; transition: background 0.2s;
                }
                .nav-btn-filled-sm:hover { background: #D4521A; }

                /* ── MOBILE DRAWER ─────────────────── */
                .drawer-overlay {
                    position: fixed; inset: 0; z-index: 1400;
                    background: rgba(0,0,0,0.4);
                    opacity: 0; pointer-events: none;
                    transition: opacity 0.3s;
                    backdrop-filter: blur(3px);
                }
                .drawer-overlay--open { opacity: 1; pointer-events: auto; }
                .drawer {
                    position: fixed; top: 0; right: 0; bottom: 0; width: 320px;
                    background: #fff; z-index: 1500;
                    transform: translateX(100%);
                    transition: transform 0.35s cubic-bezier(0.23, 1, 0.32, 1);
                    display: flex; flex-direction: column;
                    border-left: 1px solid rgba(0,0,0,0.06);
                }
                .drawer--open { transform: translateX(0); }
                .drawer-header {
                    display: flex; justify-content: space-between; align-items: center;
                    padding: 18px 20px; border-bottom: 1px solid rgba(0,0,0,0.06);
                }
                .drawer-close {
                    padding: 6px; border-radius: 6px; color: #1A1A2E;
                    transition: background 0.2s;
                }
                .drawer-close:hover { background: #F4F4F8; }
                .drawer-search {
                    display: flex; align-items: center; gap: 10px;
                    margin: 12px 16px; background: #F4F4F8;
                    border-radius: 8px; padding: 10px 14px;
                }
                .drawer-nav { flex: 1; overflow-y: auto; padding: 6px 0; }
                .drawer-nav-item {
                    width: 100%; display: flex; justify-content: space-between; align-items: center;
                    padding: 13px 20px; font-size: 13.5px; font-weight: 600; color: #1A1A2E;
                    border-bottom: 1px solid rgba(0,0,0,0.04);
                    font-family: inherit; cursor: pointer;
                    transition: background 0.15s;
                }
                .drawer-nav-item:hover { background: #FAFAFA; }
                .drawer-sub { background: #F9F9FC; border-bottom: 1px solid rgba(0,0,0,0.05); }
                .drawer-sub-title {
                    font-size: 10px; font-weight: 700; letter-spacing: 0.12em;
                    text-transform: uppercase; color: #9898A8;
                    padding: 12px 24px 6px;
                }
                .drawer-sub-link {
                    display: block; padding: 9px 24px;
                    font-size: 13px; font-weight: 500; color: #4A4A5A;
                    transition: color 0.15s;
                }
                .drawer-sub-link:hover { color: #F26522; }
                .drawer-footer {
                    padding: 16px 16px 28px;
                    display: flex; flex-direction: column; gap: 8px;
                    border-top: 1px solid rgba(0,0,0,0.06);
                }
                .drawer-btn-outline {
                    display: block; text-align: center; padding: 13px;
                    font-size: 13px; font-weight: 600; color: #4A4A5A;
                    border: 1.5px solid rgba(0,0,0,0.12); border-radius: 8px;
                    transition: all 0.2s;
                }
                .drawer-btn-outline:hover { border-color: #1A1A2E; color: #1A1A2E; }
                .drawer-btn-filled {
                    display: block; text-align: center; padding: 13px;
                    font-size: 13px; font-weight: 700;
                    background: #F26522; color: #fff; border-radius: 8px;
                    transition: background 0.2s;
                }
                .drawer-btn-filled:hover { background: #D4521A; }

                /* ── SPACER ────────────────────────── */
                .nav-spacer { height: 122px; }

                /* ── RESPONSIVE ────────────────────── */
                @media (min-width: 1024px) {
                    .nav-btn-outline, .nav-btn-filled { display: inline-flex; }
                    .nav-hamburger { display: none !important; }
                    .nav-bottom { display: flex; }
                }
                @media (max-width: 1023px) {
                    .nav-btn-outline, .nav-btn-filled { display: none !important; }
                    .nav-hamburger { display: flex !important; }
                    .nav-bottom { display: none !important; }
                    .nav-spacer { height: 72px; }
                }
                @media (max-width: 640px) {
                    .nav-top { padding: 0 18px; }
                    .nav-search-wrap { display: none; }
                }
            `}</style>
        </>
    );
};

export default Navbar;

