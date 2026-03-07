'use client'

import React from 'react'

interface SearchSuggestProps {
    isTransparent?: boolean;
}

export default function SearchSuggest({ isTransparent = false }: SearchSuggestProps) {
    return (
        <div className={`absolute top-full left-0 w-full mt-2 border border-provis-border-n rounded-md shadow-lg p-4 z-50 ${isTransparent ? 'bg-white/90 backdrop-blur' : 'bg-white'}`}>
            <div className="text-provis-muted text-sm font-[family-name:var(--font-dm-var)]">
                Search suggestions will appear here...
            </div>
        </div>
    )
}
