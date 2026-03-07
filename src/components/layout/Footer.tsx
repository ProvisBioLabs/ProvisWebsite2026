import Link from 'next/link'
import { MapPin, Phone, Mail, Linkedin, ArrowUpRight } from 'lucide-react'

const footerLinks: Record<string, { name: string; href: string }[]> = {
    Company: [
        { name: 'About Us', href: '/about' },
        { name: 'Leadership', href: '/about#founder' },
        { name: 'Careers', href: '/careers' },
        { name: 'Contact', href: '/contact' },
    ],
    'Products & Services': [
        { name: 'Bio-APIs', href: '/products' },
        { name: 'Recombinant Bio-Reagents', href: '/products' },
        { name: 'CDMO Services', href: '/cdmo' },
        { name: 'All Products', href: '/products' },
    ],
    'Science & Innovation': [
        { name: 'Technology Platform', href: '/technology' },
        { name: 'Facilities', href: '/facilities' },
        { name: 'Quality Systems', href: '/facilities#quality' },
        { name: 'Certifications', href: '/facilities#certifications' },
    ],
    Legal: [
        { name: 'Privacy Policy', href: '/privacy-policy' },
        { name: 'Terms & Conditions', href: '/terms-and-conditions' },
        { name: 'Sitemap', href: '/sitemap.xml' },
    ],
}

import Image from 'next/image'

export default function Footer() {
    return (
        <footer className="bg-white mt-8 font-[family-name:var(--font-dm-var)]">
            {/* Main footer */}
            <div className="container py-16">
                <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-10 mb-14">

                    {/* Brand column */}
                    <div>
                        <Link href="/" className="inline-flex mb-4">
                            <Image
                                src="/images/provis-logo.png"
                                alt="Provis Biolabs Logo"
                                width={180}
                                height={48}
                                className="h-12 w-auto"
                            />
                        </Link>
                        <p className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-body leading-relaxed mb-6 max-w-[260px]">
                            Advancing life sciences with premium, animal-origin-free bioreagents and GMP-grade APIs for global biopharma.
                        </p>

                        {/* Certification badges */}
                        <div className="flex gap-2 flex-wrap mb-7">
                            {['WHO-GMP', 'ISO 9001', 'GLP', 'AOF'].map(c => (
                                <span key={c} className="font-[family-name:var(--font-outfit-var)] text-[10px] font-bold tracking-[0.05em] uppercase
                                         bg-provis-off-white border border-provis-border-n text-provis-h1 px-2.5 py-1 rounded-[6px]">
                                    {c}
                                </span>
                            ))}
                        </div>

                        {/* LinkedIn */}
                        <a href="https://www.linkedin.com/company/provis-biolabs-private-limited"
                            target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 font-[family-name:var(--font-outfit-var)] font-bold text-[13px]
                          text-provis-orange hover:text-provis-orange-lt transition-colors group">
                            <Linkedin size={16} />
                            Follow on LinkedIn
                            <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([heading, links]) => (
                        <div key={heading}>
                            <div className="font-[family-name:var(--font-outfit-var)] font-bold text-[12px] tracking-[0.1em] uppercase
                              text-provis-h1 mb-5">{heading}</div>
                            <div className="flex flex-col gap-3">
                                {links.map(l => (
                                    <Link key={l.name} href={l.href}
                                        className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-body hover:text-provis-orange
                               transition-colors">
                                        {l.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Address row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pt-8 border-t border-provis-border-n">
                    <div className="rounded-card bg-provis-off-white border border-transparent hover:border-provis-border-n transition-colors p-6">
                        <div className="font-[family-name:var(--font-outfit-var)] font-bold text-[12px] tracking-[0.08em] uppercase text-provis-orange mb-3 flex items-center gap-2">
                            <MapPin size={16} /> India Headquarters
                        </div>
                        <div className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-h1 font-medium leading-relaxed">
                            Provis Biolabs Private Limited<br />
                            <span className="text-provis-body font-normal">Hyderabad, Telangana 500072</span>
                        </div>
                        <div className="flex flex-col gap-2 mt-4">
                            <a href="tel:+919059284828" className="flex items-center gap-2.5 text-provis-body hover:text-provis-orange transition-colors font-[family-name:var(--font-dm-var)] text-[14px]">
                                <Phone size={14} className="text-provis-muted" /> +91 9059284828
                            </a>
                            <a href="mailto:bd@provisbiolabs.com" className="flex items-center gap-2.5 text-provis-body hover:text-provis-orange transition-colors font-[family-name:var(--font-dm-var)] text-[14px]">
                                <Mail size={14} className="text-provis-muted" /> bd@provisbiolabs.com
                            </a>
                        </div>
                    </div>
                    <div className="rounded-card bg-provis-off-white border border-transparent hover:border-provis-border-n transition-colors p-6">
                        <div className="font-[family-name:var(--font-outfit-var)] font-bold text-[12px] tracking-[0.08em] uppercase text-provis-orange mb-3 flex items-center gap-2">
                            <MapPin size={16} /> USA Office
                        </div>
                        <div className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-h1 font-medium leading-relaxed">
                            Provis Biolabs LLC<br />
                            <span className="text-provis-body font-normal">111 Roberts St, F #109, East Hartford, CT 06108</span>
                        </div>
                        <div className="flex flex-col gap-2 mt-4">
                            <a href="tel:+16509964951" className="flex items-center gap-2.5 text-provis-body hover:text-provis-orange transition-colors font-[family-name:var(--font-dm-var)] text-[14px]">
                                <Phone size={14} className="text-provis-muted" /> +1 (650) 996-4951
                            </a>
                            <a href="tel:+18572054517" className="flex items-center gap-2.5 text-provis-body hover:text-provis-orange transition-colors font-[family-name:var(--font-dm-var)] text-[14px]">
                                <Phone size={14} className="text-provis-muted" /> +1 (857) 205-4517
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-provis-border-n bg-provis-off-white">
                <div className="container flex flex-col md:flex-row items-center justify-between gap-4 py-5">
                    <p className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted">
                        © {new Date().getFullYear()} Provis Biolabs Private Limited. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link href="/privacy-policy" className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted hover:text-provis-orange transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms-and-conditions" className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted hover:text-provis-orange transition-colors">
                            Terms & Conditions
                        </Link>
                        <Link href="/cookie-policy" className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-muted hover:text-provis-orange transition-colors">
                            Cookie Policy
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
