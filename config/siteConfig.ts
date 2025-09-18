// config/siteConfig.ts

export const siteConfig = {
  theme: {
    accentColor: '#D4AF37', // Tlmená zlatá
    fontSerif: "'Cormorant Garamond', serif",
    fontSans: "'Inter', sans-serif",
  },
  hero: {
    backgroundUrl: '/assets/nove-pozadie.webp', // Aktualizované na nové pozadie
    cacheBustVersion: 'v=final-4.0', // Aktualizovaná verzia pre cache busting
    titleId: 'heroTitle',
    subtitleId: 'heroSubtitle',
    button: {
      textId: 'heroButton',
      url: 'https://services.bookio.com/papi-hair-design/widget?lang=sk',
    }
  },
  company: {
    name: 'Papi Hair Design PRO',
    descriptionId: 'footer_companyDescription',
    phone: '+421949459624',
    email: 'papihairdesign@gmail.com',
    address: 'Trieda SNP 61, Kosice, Slovakia',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Trieda+SNP+61,+Kosice,+Slovakia',
  },
  socials: {
    instagram: 'https://www.instagram.com/papi_hair_design/',
  },
  links: {
      eshop: 'http://www.goldhaircare.sk/affiliate/2208',
      booking: 'https://services.bookio.com/papi-hair-design/widget?lang=sk',
  }
};