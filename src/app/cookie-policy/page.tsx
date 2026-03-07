import React from 'react';
import Link from 'next/link';

export default function CookiePolicyPage() {
    return (
        <main className="flex-1 w-full min-h-screen bg-[#FAFAFA] pt-32 pb-24 px-6 md:px-12">
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-black/5 p-8 md:p-16">
                <div className="mb-12 border-b border-black/5 pb-8">
                    <h1 className="text-4xl md:text-5xl font-bold text-[#1A1A2E] tracking-tight mb-4">
                        Cookie Policy
                    </h1>
                    <p className="text-[#6B6B7B] text-lg font-medium">
                        Last updated: March 2026
                    </p>
                </div>

                <div className="space-y-10 text-[#4A4A5A] leading-relaxed">
                    <section>
                        <h2 className="text-2xl font-bold text-[#1A1A2E] mb-4">1. Introduction</h2>
                        <p className="mb-4">
                            Provis Biolabs (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) uses cookies and similar tracking technologies on our website. This Cookie Policy explains what cookies are, how we use them, and your rights regarding their use.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#1A1A2E] mb-4">2. What are Cookies?</h2>
                        <p className="mb-4">
                            Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide information to the owners of the site.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#1A1A2E] mb-4">3. How We Use Cookies</h2>
                        <p className="mb-4">We use different types of cookies for various purposes:</p>

                        <div className="space-y-6 mt-6">
                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                <h3 className="text-lg font-bold text-[#F26522] mb-2">Essential Cookies</h3>
                                <p>These cookies are necessary for the website to function properly. They enable core functionalities such as security, network management, and accessibility. You may disable these by changing your browser settings, but this may affect how the website functions.</p>
                            </div>

                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                <h3 className="text-lg font-bold text-[#F26522] mb-2">Performance & Analytics Cookies</h3>
                                <p>These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular and see how visitors move around the site.</p>
                            </div>

                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                <h3 className="text-lg font-bold text-[#F26522] mb-2">Functional Cookies</h3>
                                <p>These cookies enable the website to provide enhanced functionality and personalization. They may be set by us or by third-party providers whose services we have added to our pages.</p>
                            </div>

                            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                                <h3 className="text-lg font-bold text-[#F26522] mb-2">Targeting Cookies</h3>
                                <p>These cookies may be set through our site by our advertising partners. They may be used by those companies to build a profile of your interests and show you relevant adverts on other sites.</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#1A1A2E] mb-4">4. Your Choices</h2>
                        <p className="mb-4">
                            You have the right to decide whether to accept or reject non-essential cookies. You can exercise your cookie preferences through the banner that appears when you first visit our site or by modifying your browser settings.
                        </p>
                        <p>
                            If you choose to reject cookies, you may still use our website, though your access to some functionality and areas of our website may be restricted.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#1A1A2E] mb-4">5. Contact Us</h2>
                        <p className="mb-4">
                            If you have any questions about our use of cookies or other technologies, please contact us at:
                        </p>
                        <div className="bg-provis-orange-t1 text-provis-h1 p-6 rounded-xl inline-block mt-2">
                            <p className="font-medium">Provis Biolabs</p>
                            <p className="text-provis-body mt-1">
                                Email: <a href="mailto:info@provisbiolabs.com" className="hover:text-provis-orange transition-colors underline underline-offset-4">info@provisbiolabs.com</a>
                            </p>
                        </div>
                    </section>

                    <div className="pt-8 mt-12 border-t border-black/5 flex justify-between items-center">
                        <Link href="/" className="inline-flex items-center gap-2 text-[#F26522] font-semibold hover:gap-3 transition-all">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m15 18-6-6 6-6" />
                            </svg>
                            Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}




