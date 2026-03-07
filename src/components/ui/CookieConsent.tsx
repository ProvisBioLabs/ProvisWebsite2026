'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function CookieConsent() {
    const [show, setShow] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            setShow(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie-consent', 'accepted');
        setShow(false);
    };

    const handleDecline = () => {
        localStorage.setItem('cookie-consent', 'declined');
        setShow(false);
    };

    if (!mounted) return null;

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="fixed bottom-0 left-0 right-0 z-[9999] bg-white border-t border-gray-100 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] p-5 md:p-6"
                >
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 md:gap-8">
                        <div className="flex-1 text-[13.5px] md:text-sm text-gray-600 leading-relaxed font-medium">
                            <div className="flex items-center gap-2 mb-2">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F26522" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
                                    <path d="M8.5 8.5v.01" />
                                    <path d="M16 12.5v.01" />
                                    <path d="M12 16v.01" />
                                    <path d="M11 12.5v.01" />
                                </svg>
                                <h3 className="text-base font-bold text-gray-900 tracking-tight">We value your privacy</h3>
                            </div>
                            <p>
                                We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking &quot;Accept All&quot;, you consent to our use of cookies as described in our{' '}
                                <Link href="/cookie-policy" className="text-[#F26522] hover:text-[#D4521A] underline underline-offset-2 transition-colors font-semibold">
                                    Cookie Policy
                                </Link>.
                            </p>
                        </div>
                        <div className="flex shrink-0 items-stretch gap-3 w-full md:w-auto mt-2 md:mt-0">
                            <button
                                onClick={handleDecline}
                                className="flex-1 md:flex-none px-6 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-700 font-semibold text-[13.5px] tracking-wide hover:border-gray-300 hover:bg-gray-100 transition-all focus:outline-none focus:ring-2 focus:ring-gray-200 active:scale-95"
                            >
                                Decline All
                            </button>
                            <button
                                onClick={handleAccept}
                                className="flex-1 md:flex-none px-8 py-3 rounded-xl border border-[#F26522] bg-[#F26522] text-white font-semibold text-[13.5px] tracking-wide hover:bg-[#D4521A] hover:border-[#D4521A] transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-[#F26522] focus:ring-offset-2 active:scale-95"
                            >
                                Accept All
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
