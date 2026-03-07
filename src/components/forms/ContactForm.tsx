'use client'

import React, { useState } from 'react'
import OrangeButton from '@/components/ui/OrangeButton'

export default function ContactForm() {
    const [status, setStatus] = useState<'' | 'success' | 'error'>('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('success')
        setTimeout(() => setStatus(''), 5000)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-card shadow-sm border border-provis-border-n">
            {status === 'success' && (
                <div className="p-4 bg-green-50 text-green-700 rounded-md border border-green-200">
                    Thank you for your message. We will get back to you shortly.
                </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="firstName" className="block text-[14px] font-bold text-provis-h1 mb-2 font-[family-name:var(--font-outfit-var)]">First Name *</label>
                    <input type="text" id="firstName" required className="w-full px-4 py-3 rounded-md border border-provis-border-n focus:border-provis-orange focus:ring-1 focus:ring-provis-orange outline-none transition-colors" />
                </div>
                <div>
                    <label htmlFor="lastName" className="block text-[14px] font-bold text-provis-h1 mb-2 font-[family-name:var(--font-outfit-var)]">Last Name *</label>
                    <input type="text" id="lastName" required className="w-full px-4 py-3 rounded-md border border-provis-border-n focus:border-provis-orange focus:ring-1 focus:ring-provis-orange outline-none transition-colors" />
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="email" className="block text-[14px] font-bold text-provis-h1 mb-2 font-[family-name:var(--font-outfit-var)]">Email Address *</label>
                    <input type="email" id="email" required className="w-full px-4 py-3 rounded-md border border-provis-border-n focus:border-provis-orange focus:ring-1 focus:ring-provis-orange outline-none transition-colors" />
                </div>
                <div>
                    <label htmlFor="phone" className="block text-[14px] font-bold text-provis-h1 mb-2 font-[family-name:var(--font-outfit-var)]">Phone Number</label>
                    <input type="tel" id="phone" className="w-full px-4 py-3 rounded-md border border-provis-border-n focus:border-provis-orange focus:ring-1 focus:ring-provis-orange outline-none transition-colors" />
                </div>
            </div>

            <div>
                <label htmlFor="interest" className="block text-[14px] font-bold text-provis-h1 mb-2 font-[family-name:var(--font-outfit-var)]">Area of Interest *</label>
                <select id="interest" required className="w-full px-4 py-3 rounded-md border border-provis-border-n focus:border-provis-orange focus:ring-1 focus:ring-provis-orange outline-none transition-colors bg-white">
                    <option value="">Select an option</option>
                    <option value="bio-apis">Bio-APIs</option>
                    <option value="reagents">Recombinant Bio-Reagents</option>
                    <option value="cdmo">CDMO Services</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                </select>
            </div>

            <div>
                <label htmlFor="message" className="block text-[14px] font-bold text-provis-h1 mb-2 font-[family-name:var(--font-outfit-var)]">Message *</label>
                <textarea id="message" required rows={5} className="w-full px-4 py-3 rounded-md border border-provis-border-n focus:border-provis-orange focus:ring-1 focus:ring-provis-orange outline-none transition-colors resize-y"></textarea>
            </div>

            <OrangeButton className="w-full">
                Send Message
            </OrangeButton>
        </form>
    )
}
