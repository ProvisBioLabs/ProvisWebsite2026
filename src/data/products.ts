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
    },
    {
        id: '6',
        slug: 'pegaspargase',
        name: 'Pegaspargase Bulk',
        category: 'api',
        grade: 'GMP Grade',
        tagline: 'PEGylated L-Asparaginase with prolonged activity for oncology formulations.',
        shortDescription: 'PEGylated enzyme for ALL treatment workflows.',
        description: 'Pegaspargase is a PEGylated L-Asparaginase designed for improved pharmacokinetics and reduced dosing frequency in oncology applications.',
        image: 'https://placehold.co/600x400?text=Pegaspargase',
        casNumber: '130167-69-0',
        keyFeatures: ['PEGylated formulation', 'cGMP manufacturing controls', 'Consistent batch quality'],
        applications: ['Oncology Therapeutics', 'Clinical Development'],
        href: '/products/pegaspargase'
    },
    {
        id: '7',
        slug: 'streptokinase',
        name: 'Streptokinase Bulk',
        category: 'api',
        grade: 'GMP Grade',
        tagline: 'High-purity thrombolytic enzyme API for cardiovascular care.',
        shortDescription: 'Thrombolytic bulk API.',
        description: 'Streptokinase is a fibrinolytic enzyme used in thrombolytic therapies and manufactured under robust GMP controls.',
        image: 'https://placehold.co/600x400?text=Streptokinase',
        casNumber: '9002-01-1',
        keyFeatures: ['High specific activity', 'Low impurity profile', 'Scalable manufacturing'],
        applications: ['Cardiovascular Therapeutics', 'Formulation Development'],
        href: '/products/streptokinase'
    },
    {
        id: '8',
        slug: 'sodium-hyaluronate',
        name: 'Sodium Hyaluronate',
        category: 'api',
        grade: 'GMP Grade',
        tagline: 'High-purity sodium hyaluronate for orthopedics and ophthalmic applications.',
        shortDescription: 'High-purity sodium hyaluronate API.',
        description: 'Sodium hyaluronate manufactured for consistent molecular weight distribution and dependable performance in sterile formulations.',
        image: 'https://placehold.co/600x400?text=Sodium+Hyaluronate',
        casNumber: '9067-32-7',
        keyFeatures: ['Controlled viscosity grades', 'Low endotoxin levels', 'Sterile process compatibility'],
        applications: ['Orthopedics', 'Ophthalmics', 'Medical Devices'],
        href: '/products/sodium-hyaluronate'
    },
    {
        id: '9',
        slug: 'recombinant-albumin',
        name: 'Recombinant Human Albumin',
        category: 'reagent',
        grade: 'Bioprocessing Grade',
        tagline: 'Animal-origin-free recombinant albumin for media and formulation support.',
        shortDescription: 'AOF recombinant albumin excipient.',
        description: 'Recombinant human albumin for cell culture, vaccine formulation, and biologics stabilization workflows.',
        image: 'https://placehold.co/600x400?text=Recombinant+Albumin',
        aof: true,
        casNumber: '70024-90-7',
        keyFeatures: ['Animal-origin free', 'High purity', 'Excellent lot-to-lot consistency'],
        applications: ['Cell Culture', 'Vaccine Formulation', 'Protein Stabilization'],
        href: '/products/recombinant-albumin'
    },
    {
        id: '10',
        slug: 'trypsin',
        name: 'Trypsin (USP-Grade)',
        category: 'reagent',
        grade: 'USP Grade',
        tagline: 'Recombinant trypsin for controlled proteolysis and cell culture workflows.',
        shortDescription: 'USP-grade recombinant trypsin.',
        description: 'USP-grade recombinant trypsin suitable for bioprocessing and manufacturing workflows requiring controlled enzymatic activity.',
        image: 'https://placehold.co/600x400?text=Trypsin',
        aof: true,
        casNumber: '9002-07-7',
        keyFeatures: ['Recombinant source', 'USP-aligned quality', 'High activity and purity'],
        applications: ['Cell Culture', 'Protein Processing'],
        href: '/products/trypsin'
    },
    {
        id: '11',
        slug: 'carboxypeptidase-b',
        name: 'Carboxypeptidase B',
        category: 'reagent',
        grade: 'Bioprocessing Grade',
        tagline: 'Recombinant serine protease for downstream processing optimization.',
        shortDescription: 'Recombinant Carboxypeptidase B.',
        description: 'Carboxypeptidase B supports removal of C-terminal basic residues in biologics processing and analytical workflows.',
        image: 'https://placehold.co/600x400?text=Carboxypeptidase+B',
        casNumber: '9025-24-5',
        keyFeatures: ['High specificity', 'Process-ready format', 'Consistent enzyme performance'],
        applications: ['Bioprocessing', 'Protein Characterization'],
        href: '/products/carboxypeptidase-b'
    },
    {
        id: '12',
        slug: 'streptavidin',
        name: 'Streptavidin',
        category: 'reagent',
        grade: 'Research Grade',
        tagline: 'High-affinity biotin-binding protein for diagnostics and assay development.',
        shortDescription: 'High-affinity streptavidin reagent.',
        description: 'Streptavidin with strong biotin affinity for immunoassays, molecular diagnostics, and affinity purification workflows.',
        image: 'https://placehold.co/600x400?text=Streptavidin',
        keyFeatures: ['Strong biotin affinity', 'High purity', 'Assay-ready consistency'],
        applications: ['Diagnostics', 'Molecular Biology', 'Affinity Purification'],
        href: '/products/streptavidin'
    },
    {
        id: '13',
        slug: 'pngase-f-flash',
        name: 'PNGase F Flash™',
        category: 'reagent',
        grade: 'Research Grade',
        tagline: 'Rapid N-glycan removal in high-throughput glycoprotein workflows.',
        shortDescription: 'High-activity rapid deglycosylation formulation.',
        description: 'PNGase F Flash offers accelerated deglycosylation performance for antibody and glycoprotein characterization workflows.',
        image: 'https://placehold.co/600x400?text=PNGase+F+Flash',
        casNumber: '83534-39-8',
        keyFeatures: ['Fast workflow turnaround', 'High activity', 'Compatible with analytical pipelines'],
        applications: ['Glycan Profiling', 'Antibody Characterization'],
        href: '/products/pngase-f-flash'
    },
    {
        id: '14',
        slug: 'enterokinase',
        name: 'Enterokinase',
        category: 'reagent',
        grade: 'Research Grade',
        tagline: 'Sequence-specific protease for fusion-tag cleavage in recombinant proteins.',
        shortDescription: 'Sequence-specific tag cleavage enzyme.',
        description: 'Enterokinase enables controlled cleavage of fusion tags for downstream purification and characterization workflows.',
        image: 'https://placehold.co/600x400?text=Enterokinase',
        keyFeatures: ['High sequence specificity', 'Efficient cleavage performance', 'Bioprocess compatible'],
        applications: ['Protein Purification', 'Recombinant Protein Workflows'],
        href: '/products/enterokinase'
    }
];

export function getProductBySlug(slug: string): Product | undefined {
    return products.find(p => p.slug === slug);
}
