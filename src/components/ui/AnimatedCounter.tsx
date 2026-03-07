'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface AnimatedCounterProps {
    target: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    className?: string;
}

export default function AnimatedCounter({
    target,
    duration = 2,
    prefix = "",
    suffix = "",
    className = ""
}: AnimatedCounterProps) {
    const [count, setCount] = useState(0)
    const ref = useRef<HTMLSpanElement>(null)
    const isInView = useInView(ref, { once: true, margin: "-50px" })

    useEffect(() => {
        if (isInView) {
            let start = 0
            const end = target
            const totalDuration = duration * 1000
            const incrementTime = 16 // 60fps
            const step = (end / totalDuration) * incrementTime

            const timer = setInterval(() => {
                start += step
                if (start >= end) {
                    setCount(end)
                    clearInterval(timer)
                } else {
                    setCount(Math.floor(start))
                }
            }, incrementTime)

            return () => clearInterval(timer)
        }
    }, [isInView, target, duration])

    return (
        <span ref={ref} className={className}>
            {prefix}{count}{suffix}
        </span>
    )
}
