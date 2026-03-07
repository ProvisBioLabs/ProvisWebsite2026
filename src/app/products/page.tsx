import React from 'react';
import type { Metadata } from 'next';
import ProductsOverview from '@/components/home/ProductsOverview';
import CDMOPreview from '@/components/home/CDMOPreview';
import SectionLabel from '@/components/ui/SectionLabel';
import Image from 'next/image';

export const metadata: Metadata = {
    title: 'Products | Provis Biolabs',
    description: 'Explore our portfolio of Bio-APIs, Recombinant Bio-Reagents, Peptides, and Biosimilars.',
};

export default function ProductsPage() {
    return (
        <main className="flex-1 w-full w-full bg-[#FAFAF8] min-h-screen">
            {/* Page Header */}
            <section className="relative px-6 lg:px-16 pt-40 pb-20 overflow-hidden bg-white border-b border-provis-border-n">
                <div className="max-w-[1440px] mx-auto relative z-10 flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1">
                        <SectionLabel>Our Portfolio</SectionLabel>
                        <h1 className="text-5xl md:text-[64px] font-light leading-[1.1] text-[#3d1900] mb-6 tracking-tight" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                            Premium Quality <em className="text-provis-orange not-italic font-medium">Bio-Products</em>
                        </h1>
                        <p className="text-[#7a5034] text-[18px] leading-[1.75] font-light max-w-xl">
                            From cancer therapy enzymes to cell culture-grade recombinant proteins, our products are engineered for precision, purity, and performance. GMP-Grade and Animal Origin Free options available.
                        </p>
                    </div>
                    <div className="flex-1 w-full max-w-[600px] h-[300px] md:h-[400px] relative rounded-3xl overflow-hidden shadow-card-h border-[6px] border-white">
                        <Image
                            src="/images/Vinay_photos/Intro images/flasks-with-liquids-lab-pharmaceutical-industry-factory-production-laboratory-chemistry-concept.jpg"
                            alt="Lab flasks"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-provis-orange/10 mix-blend-overlay" />
                    </div>
                </div>
            </section>

            {/* Main Products Listing (Reusing the well-designed Overview component) */}
            <ProductsOverview />

            {/* CDMO Cross-sell */}
            <CDMOPreview />
        </main>
    );
}



