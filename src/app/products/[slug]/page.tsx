import { products, getProductBySlug } from '@/data/products'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, Leaf, ArrowLeft, CheckCircle2, FlaskConical } from 'lucide-react'
import OrangeButton from '@/components/ui/OrangeButton'
import FadeUp from '@/components/ui/FadeUp'
import Image from 'next/image'
import type { Metadata } from 'next'

export function generateStaticParams() {
    return products.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params
    const product = getProductBySlug(slug)
    if (!product) return {}
    return {
        title: `${product.name} — ${product.grade} | Provis Biolabs`,
        description: product.tagline,
    }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const product = getProductBySlug(slug)
    if (!product) notFound()

    const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3)

    return (
        <main className="flex-1 w-full">
        <section className="pt-[128px] pb-24 bg-white min-h-screen">
            <div className="container max-w-[960px]">

                {/* Breadcrumbs */}
                <FadeUp>
                    <nav className="flex items-center gap-1.5 mb-8 text-[13px]">
                        <Link href="/" className="text-provis-muted hover:text-provis-orange transition-colors font-[family-name:var(--font-dm-var)]">Home</Link>
                        <ChevronRight size={12} className="text-provis-muted" />
                        <Link href="/products" className="text-provis-muted hover:text-provis-orange transition-colors font-[family-name:var(--font-dm-var)]">Products</Link>
                        <ChevronRight size={12} className="text-provis-muted" />
                        <span className="text-provis-orange font-[family-name:var(--font-dm-var)] font-semibold">{product.name}</span>
                    </nav>
                </FadeUp>

                {/* Hero Header — 2 column */}
                <FadeUp>
                    <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-start mb-10">
                        <div>
                            {/* Badges row */}
                            <div className="flex items-center gap-2 mb-4 flex-wrap">
                                <span className="text-[10px] font-[family-name:var(--font-outfit-var)] font-bold tracking-[0.07em] uppercase
                                     bg-provis-orange-t1 text-provis-orange px-2.5 py-1 rounded">
                                    {product.category}
                                </span>
                                {product.badge && (
                                    <span className="text-[10px] font-[family-name:var(--font-outfit-var)] font-bold tracking-[0.07em] uppercase
                                       bg-provis-orange text-white px-2.5 py-1 rounded">
                                        {product.badge}
                                    </span>
                                )}
                                <span className="text-[10px] font-[family-name:var(--font-outfit-var)] font-bold bg-provis-orange-t1
                                     text-provis-orange px-2.5 py-1 rounded">
                                    {product.grade}
                                </span>
                                {product.aof && (
                                    <span className="flex items-center gap-1 text-[10px] font-[family-name:var(--font-outfit-var)] font-bold
                                         text-provis-orange bg-green-50 border border-green-200 px-2.5 py-1 rounded">
                                        <Leaf size={11} /> Animal Origin Free
                                    </span>
                                )}
                            </div>

                            <h1 className="font-[family-name:var(--font-outfit-var)] font-black text-[clamp(30px,5vw,46px)] text-provis-h1
                                 tracking-[-0.03em] leading-[1.1] mb-3">
                                {product.name}
                            </h1>
                            <p className="font-[family-name:var(--font-dm-var)] text-[16px] text-provis-body leading-[1.72] mb-5">
                                {product.tagline}
                            </p>

                            {/* CAS quick-reference */}
                            <div className="flex flex-wrap gap-3">
                                {product.casNumber && (
                                    <div className="flex items-center gap-2 bg-provis-h1 text-white rounded-[10px] px-4 py-2.5">
                                        <FlaskConical size={14} className="text-provis-orange" />
                                        <div>
                                            <div className="font-[family-name:var(--font-outfit-var)] font-bold text-[9px] uppercase tracking-[0.1em] text-white/60 mb-0.5">CAS Number</div>
                                            <div className="font-[family-name:var(--font-outfit-var)] font-black text-[15px] tracking-wide">{product.casNumber}</div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Product image */}
                        {product.image && (
                            <div className="hidden lg:block w-[180px] h-[180px] rounded-[20px] overflow-hidden border border-provis-border-n bg-provis-off-white shrink-0">
                                <Image src={product.image} alt={product.name} width={180} height={180} className="w-full h-full object-cover" />
                            </div>
                        )}
                    </div>
                </FadeUp>

                {/* Description + Key Features — side by side on desktop */}
                <FadeUp>
                    <div className="grid lg:grid-cols-2 gap-6 mb-8">
                        {/* Description */}
                        <div className="bg-provis-off-white rounded-section p-8">
                            <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-[17px] text-provis-h1 mb-4">Overview</h2>
                            <p className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-body leading-[1.78]">
                                {product.description}
                            </p>
                            {product.longDescription && (
                                <p className="font-[family-name:var(--font-dm-var)] text-[14px] text-provis-muted leading-[1.78] mt-4">
                                    {product.longDescription}
                                </p>
                            )}
                        </div>

                        {/* Key Features */}
                        {product.keyFeatures && product.keyFeatures.length > 0 && (
                            <div className="bg-white border border-provis-border-n rounded-section p-8">
                                <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-[17px] text-provis-h1 mb-4 flex items-center gap-2">
                                    <CheckCircle2 size={18} className="text-provis-orange" />
                                    Key Features
                                </h2>
                                <ul className="flex flex-col gap-3">
                                    {product.keyFeatures.map(feature => (
                                        <li key={feature} className="flex items-start gap-3">
                                            <span className="w-1.5 h-1.5 rounded-full bg-provis-orange shrink-0 mt-2" />
                                            <span className="font-[family-name:var(--font-dm-var)] text-[13px] text-provis-body leading-relaxed">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </FadeUp>



                {/* Applications */}
                <FadeUp>
                    <div className="mb-8">
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-[17px] text-provis-h1 mb-4">Applications</h2>
                        <div className="flex flex-wrap gap-2">
                            {product.applications.map(app => (
                                <span key={app}
                                    className="font-[family-name:var(--font-outfit-var)] font-semibold text-[12px] bg-provis-orange-t1
                             text-provis-orange px-4 py-2 rounded-pill border border-provis-border">
                                    {app}
                                </span>
                            ))}
                        </div>
                    </div>
                </FadeUp>

                {/* CTA */}
                <FadeUp>
                    <div className="bg-provis-h1 rounded-section p-8 text-center text-white mb-12">
                        <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 mb-4">
                            {product.casNumber && (
                                <span className="font-[family-name:var(--font-outfit-var)] font-bold text-[11px] tracking-[0.1em] text-provis-orange">
                                    CAS {product.casNumber}
                                </span>
                            )}
                        </div>
                        <h3 className="font-[family-name:var(--font-outfit-var)] font-bold text-[22px] mb-2">
                            Interested in {product.name}?
                        </h3>
                        <p className="font-[family-name:var(--font-dm-var)] text-[14px] opacity-70 mb-5">
                            Contact our team for pricing, CoA, and technical documentation.
                        </p>
                        <OrangeButton href={`/contact?type=products&product=${product.id}`}
                            variant="solid" size="lg">
                            Request Quote
                        </OrangeButton>
                    </div>
                </FadeUp>

                {/* Related Products */}
                {related.length > 0 && (
                    <FadeUp>
                        <h2 className="font-[family-name:var(--font-outfit-var)] font-bold text-[17px] text-provis-h1 mb-6">Related Products</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                            {related.map(p => (
                                <Link key={p.id} href={p.href}
                                    className="bg-provis-off-white rounded-card p-5 hover:shadow-card transition-all group border border-provis-border-n hover:border-provis-border">
                                    <span className="text-[9px] font-[family-name:var(--font-outfit-var)] font-bold uppercase
                                   bg-provis-orange-t1 text-provis-orange px-2 py-1 rounded">{p.category}</span>
                                    <h4 className="font-[family-name:var(--font-outfit-var)] font-bold text-[14px] text-provis-h1 mt-3 mb-1
                                 group-hover:text-provis-orange transition-colors">{p.name}</h4>
                                    {p.casNumber && (
                                        <div className="font-[family-name:var(--font-dm-var)] text-[11px] text-provis-muted mb-1">
                                            CAS: {p.casNumber}
                                        </div>
                                    )}
                                    <p className="font-[family-name:var(--font-dm-var)] text-[11px] text-provis-muted line-clamp-2">{p.tagline}</p>
                                </Link>
                            ))}
                        </div>
                    </FadeUp>
                )}

                <Link href="/products"
                    className="inline-flex items-center gap-2 font-[family-name:var(--font-outfit-var)] font-bold text-[13px]
                     text-provis-orange hover:text-provis-orange-lt transition-colors">
                    <ArrowLeft size={14} /> Back to All Products
                </Link>
            </div>
        </section>
        </main>
    )
}





