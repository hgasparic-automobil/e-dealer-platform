export type Brand = 'citroen' | 'peugeot';

export type Dealer = {
  id: string;
  brand: Brand;
  name: string;
  slug: string;
  city: string;
  phone: string;
  hours: string;
};

export const dealers: Dealer[] = [
  {
    id: 'ck',
    brand: 'citroen',
    name: 'A.C. KRIVAK d.o.o. REKA',
    slug: 'ac-krivak-reka',
    city: 'Reka',
    phone: '',
    hours: ''
  },
  {
    id: 'pd',
    brand: 'peugeot',
    name: 'Peugeot Demo Dealer',
    slug: 'peugeot-demo',
    city: 'Zagreb',
    phone: '',
    hours: ''
  }
];

export const banners = {
  citroen: {
    title: 'Discover Citroën',
    subtitle: 'National campaign preview'
  },
  peugeot: {
    title: 'Discover Peugeot',
    subtitle: 'National campaign preview'
  }
};

export const permissions = {
  centralAdmin: [
    'editGlobalBanner',
    'editDealerDetails',
    'editLocalBanner',
    'publish'
  ],
  dealerEditor: [
    'editDealerDetails',
    'editLocalBanner'
  ],
  viewer: []
};
