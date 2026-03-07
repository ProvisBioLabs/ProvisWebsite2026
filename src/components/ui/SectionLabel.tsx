'use client'
export default function SectionLabel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return (
        <div className={`flex items-center gap-2 mb-4 ${className}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-provis-orange inline-block" />
            <span className="font-[family-name:var(--font-outfit-var)] text-[11px] font-bold tracking-[0.18em] uppercase text-provis-orange">
            {children}
            </span>
        </div>
    )
}
