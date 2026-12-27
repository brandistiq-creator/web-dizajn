export const featuredProjects = [
  {
    name: 'Paušal PRO',
    category: 'SaaS / poslovna platforma',
    description: 'Moderna web prezentacija digitalnog alata za organizaciju poslovanja paušalnih obrta.',
    tone: 'mint',
    label: 'SaaS',
    images: [
      '/images/portfolio/pausal-pro-01.webp',
      '/images/portfolio/pausal-pro-02.webp',
      '/images/portfolio/pausal-pro-03.webp',
    ],
    imageAlts: ['Naslovna stranica Paušal PRO', 'Pregled radnog prostora Paušal PRO', 'Završni dio web stranice Paušal PRO'],
  },
  {
    name: 'Digitalna sigurnost',
    category: 'Edukativna web platforma',
    description: 'Web platforma koja objedinjuje praktičnu edukaciju, digitalne sadržaje i sigurnosne teme.',
    tone: 'blue',
    label: 'Edukacija',
    images: [
      '/images/portfolio/digitalna-sigurnost-01.webp',
      '/images/portfolio/digitalna-sigurnost-02.webp',
      '/images/portfolio/digitalna-sigurnost-03.webp',
    ],
    imageAlts: ['Naslovna stranica Digitalna sigurnost', 'Prezentacija edukativnog izdanja', 'Podnožje web stranice Digitalna sigurnost'],
  },
  {
    name: 'DriveQ',
    category: 'Poslovna web prezentacija',
    description: 'Premium web prezentacija privatnog prijevoza s jasnim prikazom usluge i jednostavnim kontaktom.',
    tone: 'dark',
    label: 'Mobilnost',
    images: [
      '/images/portfolio/driveq-02.webp',
      '/images/portfolio/driveq-01.webp',
      '/images/portfolio/driveq-03.webp',
    ],
    imageAlts: ['Predstavljanje usluge DriveQ', 'Naslovna stranica DriveQ', 'Prikaz vozila i usluga DriveQ'],
  },
  {
    name: 'Pro in Mont',
    category: 'Poslovna web prezentacija',
    description: 'Profesionalna prezentacija građevinske tvrtke, njezinih usluga i područja djelovanja.',
    tone: 'gold',
    label: 'Građevina',
    images: [
      '/images/portfolio/pro-in-mont-01.webp',
      '/images/portfolio/pro-in-mont-02.webp',
      '/images/portfolio/pro-in-mont-03.webp',
    ],
    imageAlts: ['Prikaz usluga Pro in Mont', 'Naslovna stranica Pro in Mont', 'Predstavljanje tvrtke i usluga Pro in Mont'],
  },
];

const normalize = (value = '') => value.toLocaleLowerCase('hr').replace(/[^a-z0-9čćžšđ]/g, '');

export function buildPortfolio(cmsProjects = []) {
  const featuredNames = new Set(featuredProjects.map((project) => normalize(project.name)));
  const additionalProjects = cmsProjects
    .filter((item) => item.title && !featuredNames.has(normalize(item.title)))
    .map((item) => ({
      name: item.title,
      category: item.clientType || 'Web projekt',
      description: item.summary || 'Web projekt izrađen prema potrebama i ciljevima klijenta.',
      tone: 'cms',
      label: item.clientType || 'Projekt',
      images: item.galleryUrls?.filter(Boolean).length ? item.galleryUrls.filter(Boolean) : [item.imageUrl].filter(Boolean),
      imageAlts: [],
      websiteUrl: item.websiteUrl,
    }));
  return [...featuredProjects, ...additionalProjects];
}
