export const navItems = [
    {
        label: 'About',
        href: '/about',
        dropdown: [
            { name: 'Company', href: '/about' },
            { name: 'Our Founder', href: '/founder' },
        ],
    },
    {
        label: 'Products',
        href: '/products',
        mega: true,
        columns: [
            {
                heading: 'Bio-APIs',
                items: [
                    { name: 'L-Asparaginase Bulk', href: '/products/l-asparaginase', desc: 'Oncology therapeutic enzyme' },
                    { name: 'Pegaspargase Bulk', href: '/products/pegaspargase', desc: 'PEGylated L-Asparaginase' },
                    { name: 'Streptokinase Bulk', href: '/products/streptokinase', desc: 'Cardiovascular thrombolytic' },
                    { name: 'Sodium Hyaluronate', href: '/products/sodium-hyaluronate', desc: 'Joint injection grade' },
                ],
            },
            {
                heading: 'Recombinant Bio-Reagents',
                items: [
                    { name: 'Provinase®', href: '/products/provinase', desc: 'Flagship endonuclease' },
                    { name: 'Recombinant Human Albumin', href: '/products/recombinant-albumin', desc: 'Vaccine stabilizer' },
                    { name: 'Trypsin (USP-Grade)', href: '/products/trypsin', desc: 'Cell culture enzyme' },
                    { name: 'Carboxypeptidase B', href: '/products/carboxypeptidase-b', desc: 'Serine protease' },
                    { name: 'Streptavidin', href: '/products/streptavidin', desc: 'Biotin-binding protein' },
                    { name: 'PNGase F', href: '/products/pngase-f', desc: 'Standard N-glycan release' },
                    { name: 'PNGase F Flash™', href: '/products/pngase-f-flash', desc: 'Ultra-fast N-glycan release' },
                    { name: 'Enterokinase', href: '/products/enterokinase', desc: 'Tag cleavage enzyme' },
                ],
            },
            {
                heading: 'More',
                items: [
                    { name: 'Biosimilars', href: '/products/biosimilars', desc: 'Pipeline products' },
                    { name: 'Peptides', href: '/products/synthetic-peptides', desc: 'Custom peptide synthesis' },
                    { name: 'All Products →', href: '/products', desc: 'View complete catalog' },
                ],
            },
        ],
    },
    { label: 'Science & Technology', href: '/science' },
    { label: 'CDMO', href: '/cdmo' },
    { label: 'Facilities', href: '/facilities' },
    { label: 'News & Events', href: '/news-events' },
    {
        label: 'Connect With Us',
        href: '/contact',
        dropdown: [
            { name: 'Business Enquiry', href: '/contact', desc: 'Product & commercial enquiries' },
            { name: 'Partners', href: '/partners', desc: 'Distribution & technology partnerships' },
            { name: 'Careers', href: '/careers', desc: 'Join our team of 81+ scientists' },
        ],
    },
]
