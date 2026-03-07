import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'provis-orange': '#f56f31',
        'provis-orange-lt': '#f7834e',
        'provis-orange-dk': '#d95c22',
        'provis-orange-t1': '#fff2eb',
        'provis-orange-t2': '#ffe4d4',
        'provis-orange-t3': '#ffd1b8',
        'provis-h1': '#3d1900',
        'provis-body': '#7a5034',
        'provis-muted': '#b89a80',
        'provis-off-white': '#fff9f5',
        'provis-cream': '#fff4ef',
        'provis-brand': '#f56f31',
        'provis-brand-dark': '#d95c22',
        'provis-black': '#3d1900',
        'provis-ink': '#3d1900',
        'provis-border': 'rgba(245, 111, 49, 0.25)',
        'provis-border-n': 'rgba(245, 111, 49, 0.14)',
      },
      borderRadius: {
        pill: '9999px',
        section: '24px',
        card: '16px',
      },
      boxShadow: {
        card: '0 2px 12px rgba(245, 111, 49, 0.08), 0 1px 3px rgba(245, 111, 49, 0.05)',
        'card-h': '0 8px 36px rgba(245, 111, 49, 0.16), 0 2px 8px rgba(245, 111, 49, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
