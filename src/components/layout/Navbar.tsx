/* eslint-disable react-hooks/set-state-in-effect */
'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, Search, ArrowRight } from 'lucide-react'
import { navItems } from '@/data/nav'
import SearchSuggest from './SearchSuggest'
import Image from 'next/image'

export default function Navbar() {
    const [mounted, setMounted] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [megaOpen, setMegaOpen] = useState<string | null>(null)
    const [searchOpen, setSearchOpen] = useState(false)
    const pathname = usePathname()
    const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

    const isHome = mounted && pathname === '/'
    // On home page, the nav floats over the hero video when at top; becomes a light frosted card on scroll/inner pages
    const isTransparent = isHome && !scrolled

    const scheduleMegaClose = () => { megaTimer.current = setTimeout(() => setMegaOpen(null), 200) }
    const cancelMegaClose = () => { if (megaTimer.current) { clearTimeout(megaTimer.current); megaTimer.current = null } }

    useEffect(() => { setMounted(true) }, [])

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => { setMobileOpen(false); setMegaOpen(null) }, [pathname])

    /* ── Nav link class helper ── */
    const linkCls = (label: string) =>
        `flex items-center gap-1 py-1 px-1 text-[14px] font-[family-name:var(--font-outfit-var)] font-normal tracking-wide transition-colors duration-200 border-b
        ${megaOpen === label
            ? 'text-provis-orange border-provis-orange'
            : (pathname.startsWith(navItems.find(i => i.label === label)?.href ?? '__') && navItems.find(i => i.label === label)?.href !== '/')
                ? 'text-provis-orange border-provis-orange'
                : isTransparent
                    ? 'text-[#7a5034] hover:text-provis-orange border-transparent hover:border-provis-orange/20'
                    : 'text-[#7a5034] hover:text-provis-orange border-transparent hover:border-provis-orange/30'
        }`

    const navH = scrolled ? 64 : 76

    return (
        <>
            <motion.header
                className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isTransparent ? 'bg-transparent border-b border-white/10' : 'bg-white shadow-[0_2px_20px_rgba(0,0,0,0.04)]'
                    }`}
                onMouseLeave={scheduleMegaClose}
            >
                <div
                    className="container mx-auto flex items-center justify-between gap-4 lg:gap-8 h-[76px] lg:h-[90px]"
                >
                    {/* ── Logo ── */}
                    <Link href="/" className="flex items-center shrink-0 z-10">
                        <Image
                            src="/images/provis-logo.png"
                            alt="Provis Biolabs"
                            width={160}
                            height={44}
                            className="h-9 w-auto transition-all duration-300"
                            priority
                        />
                    </Link>

                    {/* ── Desktop Nav links (centred) ── */}
                    <nav className="hidden lg:flex items-center gap-4 xl:gap-8 flex-1 justify-center">
                        {navItems.map(item => (
                            <div
                                key={item.label}
                                className="relative flex items-center"
                                onMouseEnter={() => { cancelMegaClose(); if (item.mega || item.dropdown) setMegaOpen(item.label); else setMegaOpen(null) }}
                                onMouseLeave={scheduleMegaClose}
                            >
                                <Link href={item.href} className={linkCls(item.label)}>
                                    {item.label}
                                    {(item.mega || item.dropdown) && (
                                        <ChevronDown
                                            size={12}
                                            className={`transition-transform duration-200 ${megaOpen === item.label ? 'rotate-180' : ''}`}
                                        />
                                    )}
                                </Link>
                            </div>
                        ))}
                    </nav>

                    {/* ── Desktop actions ── */}
                    <div className="hidden lg:flex items-center gap-3 shrink-0">
                        {/* Search toggle */}
                        <button
                            onClick={() => setSearchOpen(v => !v)}
                            className={`p-2 rounded-full transition-colors ${isTransparent ? 'text-[#7a5034] hover:bg-provis-orange/8' : 'text-[#7a5034] hover:text-provis-orange hover:bg-provis-orange/8'}`}
                            aria-label="Search"
                        >
                            <Search size={17} />
                        </button>

                        {/* CTA button */}
                        <Link
                            href="/contact"
                            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-[family-name:var(--font-outfit-var)] font-medium transition-all duration-200
                            ${isTransparent
                                    ? 'border border-provis-orange/40 text-provis-orange hover:bg-provis-orange/8 hover:border-provis-orange'
                                    : 'bg-provis-orange text-white hover:bg-provis-orange-lt hover:shadow-[0_8px_28px_rgba(245,111,49,0.35)]'
                                }`}
                        >
                            Partner With Us
                            <ArrowRight size={13} />
                        </Link>
                    </div>

                    {/* ── Mobile hamburger ── */}
                    <button
                        className={`flex lg:hidden p-2 -mr-2 rounded-lg transition-colors ${isTransparent ? 'text-[#7a5034]' : 'text-[#7a5034]'}`}
                        onClick={() => setMobileOpen(v => !v)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* ── Desktop search bar (slides under nav) ── */}
                <AnimatePresence>
                    {searchOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden bg-white border-t border-provis-border-n"
                        >
                            <div className="container py-4">
                                <SearchSuggest isTransparent={false} />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.header>

            {/* ── Mega / dropdown panel ── */}
            <AnimatePresence>
                {megaOpen && (
                    <motion.div
                        key={megaOpen}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="fixed left-0 w-full bg-white border-b border-provis-border-n shadow-xl z-40"
                        style={{ top: scrolled ? 76 : 90 }}
                        onMouseEnter={cancelMegaClose}
                        onMouseLeave={() => setMegaOpen(null)}
                    >
                        <div className="container py-8">
                            {/* Mega menu (Products) */}
                            {navItems.find(i => i.label === megaOpen)?.columns && (
                                <div className="grid grid-cols-[1fr_1.4fr_0.8fr_0.9fr] gap-10 items-start">
                                    {navItems.find(i => i.label === megaOpen)?.columns?.map(col => (
                                        <div key={col.heading}>
                                            <div className="text-[10px] font-[family-name:var(--font-outfit-var)] font-semibold tracking-[0.14em] uppercase text-provis-orange border-b border-provis-border-n pb-2 mb-3">
                                                {col.heading}
                                            </div>
                                            <div className="flex flex-col gap-0.5">
                                                {col.items.map(sub => (
                                                    <Link
                                                        key={sub.name}
                                                        href={sub.href}
                                                        onClick={() => setMegaOpen(null)}
                                                        className="group/item py-2 px-2 -mx-2 rounded-lg hover:bg-provis-orange/5 transition-all duration-150"
                                                    >
                                                        <div className="font-[family-name:var(--font-outfit-var)] font-medium text-[13px] text-[#7a5034] group-hover/item:text-provis-orange transition-colors">{sub.name}</div>
                                                        <div className="font-[family-name:var(--font-dm-var)] text-[12px] text-provis-muted mt-0.5 leading-snug">{sub.desc}</div>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                    {/* CTA promo column */}
                                    <div className="bg-gradient-to-br from-provis-orange/8 to-transparent rounded-2xl p-5 border border-provis-orange/15 flex flex-col h-full">
                                        <div className="text-[10px] font-[family-name:var(--font-outfit-var)] font-semibold tracking-[0.14em] uppercase text-provis-orange mb-2">Custom Solutions</div>
                                        <h4 className="font-[family-name:var(--font-outfit-var)] font-semibold text-[15px] text-[#3d1900] mb-2 leading-snug">Need a biomanufacturing partner?</h4>
                                        <p className="font-[family-name:var(--font-dm-var)] text-[12px] text-provis-body mb-5 leading-relaxed flex-1">
                                            Our CDMO services deliver end-to-end process development, GMP manufacturing, and regulatory support.
                                        </p>
                                        <div className="flex flex-col gap-2 mt-auto">
                                            <Link href="/products" onClick={() => setMegaOpen(null)} className="text-[12px] font-[family-name:var(--font-outfit-var)] font-medium text-[#7a5034] hover:text-provis-orange flex items-center gap-1 transition-colors">View All Products →</Link>
                                            <Link href="/cdmo" onClick={() => setMegaOpen(null)} className="text-[12px] font-[family-name:var(--font-outfit-var)] font-medium text-provis-orange hover:text-orange-600 flex items-center gap-1 transition-colors">Explore CDMO Services →</Link>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Simple dropdown */}
                            {navItems.find(i => i.label === megaOpen)?.dropdown && (
                                <div className="max-w-sm">
                                    <div className="text-[10px] font-[family-name:var(--font-outfit-var)] font-semibold tracking-[0.14em] uppercase text-provis-orange border-b border-provis-border-n pb-2 mb-3">{megaOpen}</div>
                                    <div className="flex flex-col gap-0.5">
                                        {navItems.find(i => i.label === megaOpen)?.dropdown?.map(sub => (
                                            <Link
                                                key={sub.name}
                                                href={sub.href}
                                                onClick={() => setMegaOpen(null)}
                                                className="group/item flex items-start gap-3 py-2.5 px-3 -mx-3 hover:bg-provis-orange/5 rounded-lg transition-all duration-150"
                                            >
                                                <div className="font-[family-name:var(--font-outfit-var)] font-medium text-[14px] text-[#2A3450] group-hover/item:text-provis-orange transition-colors">{sub.name}</div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── Subtle backdrop behind mega menu ── */}
            <AnimatePresence>
                {megaOpen && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-30 hidden lg:block"
                        style={{ top: scrolled ? 76 : 90, background: 'rgba(245,111,49,0.06)' }}
                        onClick={() => setMegaOpen(null)}
                    />
                )}
            </AnimatePresence>

            {/* ── Mobile drawer ── */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 z-40 bg-white pt-[76px] overflow-y-auto lg:hidden"
                    >
                        {/* Search */}
                        <div className="px-5 py-4 border-b border-provis-border-n">
                            <SearchSuggest isMobile onCloseMobile={() => setMobileOpen(false)} />
                        </div>

                        <div className="px-5 py-6 flex flex-col gap-1">
                            {navItems.map(item => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className="font-[family-name:var(--font-outfit-var)] font-normal text-[16px] text-[#7a5034] py-3 border-b border-provis-border-n hover:text-provis-orange transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <div className="flex flex-col gap-3 mt-8">
                                <Link href="/contact?type=quote"
                                    className="text-center border border-provis-orange/30 text-[#7a5034] py-3 rounded-full font-[family-name:var(--font-outfit-var)] font-medium text-[14px] hover:border-provis-orange/60 hover:text-provis-orange transition-colors">
                                    Request Quote
                                </Link>
                                <Link href="/contact"
                                    className="text-center bg-provis-orange text-white py-3 rounded-full font-[family-name:var(--font-outfit-var)] font-medium text-[14px] hover:bg-provis-orange-lt transition-colors">
                                    Partner With Us
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
