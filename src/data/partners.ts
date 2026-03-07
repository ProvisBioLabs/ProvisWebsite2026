export type GlobalPartner = {
    name: string;
    address: string;
    phone: string[];
    email: string[];
    website: string | null;
    country: string;
    logo?: string;
}

export type Region = {
    id: string;
    label: string;
    partners: GlobalPartner[];
}

export const partnerRegions: Region[] = [
    {
        id: 'asia',
        label: 'Asia',
        partners: [
            {
                name: 'i-DNA Biotechnology Pte Ltd',
                country: 'Singapore',
                address: '237 Pandan Loop, #07-08 Westech Building, Singapore 128424',
                phone: ['+(65) 9622 1086'],
                email: ['thuan@i-dna.sg'],
                website: 'www.i-dna.sg',
                logo: 'https://placehold.co/400x200?text=i-DNA',
            },
            {
                name: 'Dongil Bio',
                country: 'Republic of Korea (South Korea)',
                address: 'HANMAUM B/D 5th, Baumoe-ro 225, Seocho-gu, Seoul, Republic of Korea (06740)',
                phone: ['+82-2-571-3790'],
                email: ['js.mok@dongilbio.co.kr', 'info@dongilbio.co.kr'],
                website: 'www.dongilbio.co.kr',
                logo: 'https://placehold.co/400x200?text=Dongil+Bio',
            }
        ]
    },
    {
        id: 'europe',
        label: 'Europe',
        partners: [
            {
                name: 'Bio-Connect B.V.',
                country: 'The Netherlands',
                address: 'Begonialaan 3a 6851, TE in Huissen, The Netherlands',
                phone: ['+31 26 326 4450'],
                email: ['info@bio-connect.nl'],
                website: 'www.bio-connect.nl',
                logo: 'https://placehold.co/400x200?text=Bio-Connect',
            },
            {
                name: 'Clinisciences',
                country: 'France',
                address: '74, rue des Suisses 92000 Nanterre - France',
                phone: ['+33 9 77 40 09 09', '+33 9 77 40 10 11'],
                email: ['info@clinisciences.com'],
                website: 'https://www.clinisciences.com/en/',
                logo: 'https://placehold.co/400x200?text=Clinisciences',
            }
        ]
    },
    {
        id: 'north-america',
        label: 'North America',
        partners: [
            {
                name: 'ZAGENO Inc.',
                country: 'USA',
                address: 'Cambridge, 625 Massachusetts Ave 2nd Floor, USA',
                phone: ['+1-857-477-8479'],
                email: ['Sales@zageno.com'],
                website: 'www.go.zageno.com',
                logo: 'https://placehold.co/400x200?text=ZAGENO',
            },
            {
                name: 'Amerigo Scientific',
                country: 'USA',
                address: '500-G Wheeler Rd, Hauppauge, NY 11788, USA',
                phone: ['+1-631-629-1460', '+1-516-755-7097'],
                email: ['info@amerigoscientific.com'],
                website: "https://www.amerigoscientific.com/",
                logo: 'https://placehold.co/400x200?text=Amerigo+Scientific',
            },
            {
                name: 'Labscoop LLC',
                country: 'USA',
                address: '417 Main St, Little Rock, AR 72201, USA',
                phone: ['+1-800-316-3081'],
                email: ['support@labscoop.com'],
                website: 'www.labscoop.com',
                logo: 'https://placehold.co/400x200?text=Labscoop',
            },
            {
                name: 'Cedarlane',
                country: 'Canada',
                address: '4410 Paletta Court Burlington, Ontario L7L 5R2, Canada',
                phone: ['+1-289-288-0001', '1-800-268-5058'],
                email: ['general@cedarlanelabs.com'],
                website: 'www.cedarlanelabs.com',
                logo: 'https://placehold.co/400x200?text=Cedarlane',
            },
            {
                name: 'BioScotia Technologies Inc.',
                country: 'Canada',
                address: '5991, Spring Garden Road, Suite #740 Halifax, Nova Scotia, B3H 1Y6 Canada',
                phone: ['+1-902-702-0795'],
                email: ['contact@bioscotia.com'],
                website: 'www.bioscotia.com',
                logo: 'https://placehold.co/400x200?text=BioScotia',
            }
        ]
    }
];
