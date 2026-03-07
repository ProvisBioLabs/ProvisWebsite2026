import FadeUp from '@/components/ui/FadeUp'
import SectionLabel from '@/components/ui/SectionLabel'
import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'News & Events',
    description: 'Latest news, press releases, and upcoming events from Provis Biolabs.',
}

const newsItems = [
    {
        id: 1,
        title: 'Provis Biolabs Expands GMP Manufacturing Capacity',
        date: 'March 2026',
        category: 'Press Release',
        image: 'https://placehold.co/600x400?text=Expansion+News',
        excerpt: 'We are thrilled to announce the completion of our new ISO Class 7 clean room expansion, doubling our downstream processing capabilities.',
    },
    {
        id: 2,
        title: 'New Recombinant Albumin Product Line Launched',
        date: 'February 2026',
        category: 'Product Launch',
        image: 'https://placehold.co/600x400?text=Product+Launch',
        excerpt: 'Introducing our animal-origin-free recombinant Human Albumin, optimized as an excipient for vaccine stabilization.',
    },
    {
        id: 3,
        title: 'BioAsia 2026 Participation',
        date: 'January 2026',
        category: 'Event',
        image: 'https://placehold.co/600x400?text=BioAsia+Event',
        excerpt: 'Our team showcased our latest CDMO capabilities and L-Asparaginase API development at BioAsia 2026 in Hyderabad.',
    }
]

export default function NewsEventsPage() {
    return (
        <main className="flex-1 w-full">
        <section className="pt-[128px] pb-24 bg-white min-h-screen">
            <div className="container">
                {/* Hero */}
                <FadeUp className="mb-16">
                    <div className="pt-15">
                        <SectionLabel>Updates</SectionLabel>
                        <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(32px,5vw,52px)] text-provis-h1 tracking-[-0.03em] leading-[1.1] mb-5">
                            News & Events
                        </h1>
                        <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-provis-body leading-[1.72] max-w-2xl">
                            Stay updated with our latest company milestones, product launches, industry events, and scientific breakthroughs.
                        </p>
                    </div>
                </FadeUp>

                {/* News Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {newsItems.map((item) => (
                        <FadeUp key={item.id}>
                            <article className="border border-provis-border-n rounded-card bg-white shadow-sm overflow-hidden h-full flex flex-col hover:shadow-card transition-shadow">
                                <div className="relative h-56 w-full">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute top-4 left-4 bg-provis-orange text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                        {item.category}
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <time className="text-provis-muted text-sm font-[family-name:var(--font-dm-var)] mb-3 block">
                                        {item.date}
                                    </time>
                                    <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-xl text-provis-h1 mb-3 leading-snug">
                                        {item.title}
                                    </h3>
                                    <p className="font-[family-name:var(--font-dm-var)] text-[15px] text-provis-body leading-[1.6] mb-4 flex-grow">
                                        {item.excerpt}
                                    </p>
                                    <div className="mt-auto">
                                        <span className="text-provis-orange font-semibold text-sm cursor-pointer hover:underline">
                                            Read More →
                                        </span>
                                    </div>
                                </div>
                            </article>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
        </main>
    )
}



