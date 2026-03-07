'use client';

import React from 'react';

interface ProvidersProps {
    children: React.ReactNode;
}

const Providers: React.FC<ProvidersProps> = ({ children }) => {
    return <div className="contents">{children}</div>;
};

export default Providers;

