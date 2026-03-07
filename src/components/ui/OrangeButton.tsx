'use client'
import Link from 'next/link'
const cn = (...classes: Array<string | undefined>) => classes.filter(Boolean).join(' ')

interface Props {
    href?: string
    onClick?: () => void
    children: React.ReactNode
    variant?: 'solid' | 'outline' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    className?: string
    type?: 'button' | 'submit'
    disabled?: boolean
}

const variants: Record<string, string> = {
    solid: 'bg-provis-orange text-white hover:bg-provis-orange-lt hover:shadow-orange',
    outline: 'border-2 border-provis-orange text-provis-orange hover:bg-provis-orange-t1',
    ghost: 'text-provis-orange hover:bg-provis-orange-t1',
}
const sizes: Record<string, string> = {
    sm: 'px-4 py-2 text-[11px]',
    md: 'px-6 py-2.5 text-[13px]',
    lg: 'px-8 py-3.5 text-[14px]',
}

export default function OrangeButton({
    href, onClick, children, variant = 'solid', size = 'md', className, type = 'button', disabled
}: Props) {
    const cls = cn(
        'inline-flex items-center gap-2 rounded-pill font-[family-name:var(--font-outfit-var)] font-bold tracking-[0.02em]',
        'transition-all duration-200 focus:ring-2 focus:ring-provis-orange/30 focus:outline-none',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant], sizes[size], className
    )
    if (href) return <Link href={href} className={cls}>{children}</Link>
    return <button type={type} onClick={onClick} disabled={disabled} className={cls}>{children}</button>
}

