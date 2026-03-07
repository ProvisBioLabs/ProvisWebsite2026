import React from 'react';
import type { Metadata } from 'next';

import HeroSection from '@/components/home/HeroSection';
import AboutStrip from '@/components/home/AboutStrip';
import ProductsOverview from '@/components/home/ProductsOverview';
import CDMOPreview from '@/components/home/CDMOPreview';
import CertificationsBanner from '@/components/home/CertificationsBanner';
import GlobalReach from '@/components/home/GlobalReach';

export const metadata: Metadata = {
  title: 'Provis Biolabs — Enabling Life Sciences Innovation',
  description: 'Provis Biolabs delivers premium bioreagents, Bio-APIs, and CDMO services to global pharmaceutical and biopharmaceutical innovators.',
};

export default function HomePage() {
  return (
    <main className="flex-1 w-full">
      <HeroSection />
      <AboutStrip />
      <ProductsOverview />
      <CDMOPreview />
      <CertificationsBanner />
      <GlobalReach />
    </main>
  );
}



