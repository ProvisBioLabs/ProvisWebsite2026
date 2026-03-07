export interface Product {
    id: string;
    slug: string;
    name: string;
    category: 'api' | 'reagent' | 'cdmo';
    grade: string;
    tagline: string;
    shortDescription: string;
    description: string;
    longDescription?: string;
    image: string;
    aof?: boolean;
    badge?: string;
    casNumber?: string;
    keyFeatures?: string[];
    applications: string[];
    href: string;
}

export const products: Product[] = [
    {
        id: '1',
        slug: 'l-asparaginase',
        name: 'L-Asparaginase Bulk',
        category: 'api',
        grade: 'GMP Grade',
        tagline: 'High-purity oncology therapeutic enzyme for the treatment of Acute Lymphoblastic Leukemia.',
        shortDescription: 'High-purity oncology therapeutic enzyme.',
        description: 'L-Asparaginase is a crucial enzyme used primarily in the treatment of Acute Lymphoblastic Leukemia (ALL). Our product is manufactured under strict cGMP guidelines.',
        image: 'https://placehold.co/600x400?text=L-Asparaginase',
        casNumber: '9015-68-3',
        keyFeatures: ['High purity >99%', 'Low endotoxin levels', 'Manufactured under WHO-GMP'],
        applications: ['Oncology Therapeutics', 'Clinical Research'],
        href: '/products/l-asparaginase'
    },
    {
        id: '2',
        slug: 'provinase',
        name: 'Provinase®',
        category: 'reagent',
        grade: 'Bioprocessing Grade',
        tagline: 'Flagship endonuclease for efficient bioprocessing and DNA removal.',
        shortDescription: 'Flagship endonuclease for bioprocessing.',
        description: 'Provinase is our proprietary, highly active endonuclease designed to digest all forms of DNA and RNA, reducing viscosity and improving downstream purification efficiency.',
        image: 'https://placehold.co/600x400?text=Provinase',
        aof: true,
        badge: 'Bestseller',
        casNumber: '9025-65-4',
        keyFeatures: ['Animal-origin free (AOF)', 'Works across wide pH and temperature ranges', 'Complete nucleic acid digestion'],
        applications: ['Viral Vector Purification', 'Recombinant Protein Production', 'Vaccine Manufacturing'],
        href: '/products/provinase'
    },
    {
        id: '3',
        slug: 'biosimilars',
        name: 'Biosimilars',
        category: 'api',
        grade: 'GMP Grade',
        tagline: 'Next-generation biosimilar pipeline targeting critical therapeutic areas.',
        shortDescription: 'Next-generation biosimilar pipeline.',
        description: 'Our biosimilar program focuses on delivering high-quality, accessible alternatives to complex biologic medicines, leveraging our advanced fermentation and purification platforms.',
        image: 'https://placehold.co/600x400?text=Biosimilars',
        casNumber: 'N/A',
        keyFeatures: ['Comprehensive comparability studies', 'State-of-the-art analytical characterization'],
        applications: ['Therapeutics', 'Clinical Trials'],
        href: '/products/biosimilars'
    },
    {
        id: '4',
        slug: 'pngase-f',
        name: 'PNGase F',
        category: 'reagent',
        grade: 'Research Grade',
        tagline: 'Gold standard enzyme for N-glycan release in glycoprotein analysis.',
        shortDescription: 'Standard N-glycan release enzyme.',
        description: 'PNGase F (Peptide-N-Glycosidase F) is an amidase that cleaves between the innermost GlcNAc and asparagine residues of high mannose, hybrid, and complex oligosaccharides.',
        image: 'https://placehold.co/600x400?text=PNGase+F',
        casNumber: '83534-39-8',
        keyFeatures: ['High specific activity', 'Glycerol-free formulation available', 'Optimal for mass spectrometry workflows'],
        applications: ['Glycobiology', 'Mass Spectrometry', 'Protein Characterization'],
        href: '/products/pngase-f'
    },
    {
        id: '5',
        slug: 'synthetic-peptides',
        name: 'Synthetic Peptides',
        category: 'api',
        grade: 'GMP & Research Grade',
        tagline: 'Custom peptide synthesis and development services from mg to kg scale.',
        shortDescription: 'Custom peptide synthesis and development.',
        description: 'We offer comprehensive synthetic peptide services including custom synthesis, library generation, and process development for GMP manufacturing of peptide APIs.',
        image: 'https://placehold.co/600x400?text=Peptides',
        keyFeatures: ['Solid-phase and liquid-phase synthesis', 'Complex modifications (cyclization, tagging)', 'Stringent analytical QC (HPLC, MS)'],
        applications: ['Drug Discovery', 'Diagnostics', 'Cosmeceuticals'],
        href: '/products/synthetic-peptides'
    }
];

export function getProductBySlug(slug: string): Product | undefined {
    return products.find(p => p.slug === slug);
}
