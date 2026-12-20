export type MenuCategory = 'All' | 'Signature Shakes' | 'Donuts';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  note: string;
  image: string;
  imageAlt: string;
  /** Optional crop styling so shared diptych photo highlights the exact tray */
  imageClassName?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export const BUSINESS = {
  name: 'Velvet Cafe & Grill',
  shortName: 'Velvet',
  city: 'Hasilpur, Punjab, Pakistan',
  address: 'Chonawala Road, opposite Grid Station, Hasilpur, 63000',
  phoneDisplay: '0320 1201111',
  phoneHref: 'tel:+923201201111',
  whatsappNumber: '923201201111',
  hoursShort: 'Open 24 Hours',
  hoursFull: 'Open 24 hours, 7 days a week',
  mapsQuery: 'Velvet Cafe & Grill, Chonawala Road, opposite Grid Station, Hasilpur, 63000, Pakistan',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Velvet+Cafe+%26+Grill,+Chonawala+Road,+opposite+Grid+Station,+Hasilpur,+63000,+Pakistan',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Velvet+Cafe+%26+Grill,+Chonawala+Road,+opposite+Grid+Station,+Hasilpur,+63000,+Pakistan',
} as const;

export const ASSETS = {
  heroExterior: '/assets/aistudio/966320277_18109024421356870_6087179701396297144_n_40270035.jpg',
  interiorNature: '/assets/aistudio/955675917_18109147118356870_3961074149394904893_n_6cfd9ca3.jpg',
  brickWallLogo: '/assets/aistudio/755949246_122103145179403096_3644677434955737789_n_844f363b.jpg',
  donutsPair: '/assets/aistudio/958174112_18109354949356870_6753601185201784155_n_f3f9e1bf.jpg',
  chocolateShake: '/assets/aistudio/966320370_18109562432356870_7556362815381980271_n_ac968349.jpg',
  vanillaShake: '/assets/aistudio/966320101_18109562480356870_9149928868879329920_n_d0eda7bb.jpg',
  oreoShake: '/assets/aistudio/966321730_18109562441356870_7290736504613976081_n_3c589bb1.jpg',
  strawberryShake: '/assets/aistudio/966320409_18109562459356870_3788703041636357350_n_4d6c84d0.jpg',
  nutellaShake: '/assets/aistudio/966320414_18109562450356870_2766072244392534292_n_9a0e50ec.jpg',
  pistachioShake: '/assets/aistudio/966320485_18109562471356870_3756045369235795937_n_3126d559.jpg',
  lotusShake: '/assets/aistudio/966320727_18109562534356870_9090170773301717724_n_d1be0dbb.jpg',
} as const;

export const MENU_CATEGORIES: MenuCategory[] = ['All', 'Signature Shakes', 'Donuts'];

/** Exact menu items and Rs. prices sourced from the attached Velvet Cafe & Grill menu photos. */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'lotus-shake',
    name: 'Lotus Shake',
    category: 'Signature Shakes',
    price: 790,
    note: 'Caramelized Lotus Biscoff shake drizzled with spiced biscuit butter and crunchy crumbs.',
    image: ASSETS.lotusShake,
    imageAlt: 'Lotus Shake at Velvet Cafe & Grill — Rs. 790',
  },
  {
    id: 'nutella-shake',
    name: 'Nutella Shake',
    category: 'Signature Shakes',
    price: 720,
    note: 'Rich, creamy hazelnut-cocoa blend finished with dark chocolate swirl.',
    image: ASSETS.nutellaShake,
    imageAlt: 'Nutella Shake at Velvet Cafe & Grill — Rs. 720',
  },
  {
    id: 'pistachio-shake',
    name: 'Pistachio Shake',
    category: 'Signature Shakes',
    price: 720,
    note: 'Smooth roasted pistachio shake layered with golden-green pistachio glaze.',
    image: ASSETS.pistachioShake,
    imageAlt: 'Pistachio Shake at Velvet Cafe & Grill — Rs. 720',
  },
  {
    id: 'strawberry-shake',
    name: 'Strawberry Shake',
    category: 'Signature Shakes',
    price: 690,
    note: 'Chilled ripe strawberry blend swirled with tangy berry compote.',
    image: ASSETS.strawberryShake,
    imageAlt: 'Strawberry Shake at Velvet Cafe & Grill — Rs. 690',
  },
  {
    id: 'oreo-shake',
    name: 'Oreo Shake',
    category: 'Signature Shakes',
    price: 650,
    note: 'Crushed chocolate sandwich cookies topped with whipped cream and Oreo crumbs.',
    image: ASSETS.oreoShake,
    imageAlt: 'Oreo Shake at Velvet Cafe & Grill — Rs. 650',
  },
  {
    id: 'chocolate-shake',
    name: 'Chocolate Shake',
    category: 'Signature Shakes',
    price: 590,
    note: 'Deep cocoa classic crowned with whipped cream and chocolate fudge drizzle.',
    image: ASSETS.chocolateShake,
    imageAlt: 'Chocolate Shake at Velvet Cafe & Grill — Rs. 590',
  },
  {
    id: 'vanilla-shake',
    name: 'Vanilla Shake',
    category: 'Signature Shakes',
    price: 590,
    note: 'Silky vanilla bean shake streaked with warm golden caramel swirl.',
    image: ASSETS.vanillaShake,
    imageAlt: 'Vanilla Shake at Velvet Cafe & Grill — Rs. 590',
  },
  {
    id: 'strawberry-coated-donut',
    name: 'Strawberry Coated Donut',
    category: 'Donuts',
    price: 450,
    note: 'Freshly glazed strawberry donut topped with dark chocolate chips and rainbow sprinkles.',
    image: ASSETS.donutsPair,
    imageAlt: 'Strawberry Coated Donut at Velvet Cafe & Grill — Rs. 450',
    imageClassName: 'object-[14%_58%] scale-[1.55] origin-[16%_60%]',
  },
  {
    id: 'chocolate-coated-donut',
    name: 'Chocolate Coated Donut',
    category: 'Donuts',
    price: 450,
    note: 'Glossy dark chocolate glazed donut finished with white chocolate chips and sprinkles.',
    image: ASSETS.donutsPair,
    imageAlt: 'Chocolate Coated Donut at Velvet Cafe & Grill — Rs. 450',
    imageClassName: 'object-[86%_58%] scale-[1.55] origin-[84%_60%]',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'brick-sign',
    src: ASSETS.brickWallLogo,
    alt: 'Warm backlit Velvet Cafe | Grill logo mounted on exposed brick wall',
    title: 'Velvet Cafe | Grill',
    caption: 'Warm backlit brass signage inside our Chonawala Road space.',
  },
  {
    id: 'interior-nature',
    src: ASSETS.interiorNature,
    alt: 'Indoor lounge seating surrounded by lush green plants, wooden lattice, and woven pendant lighting',
    title: 'Lush Indoor Seating',
    caption: 'Woven warm pendants, running water features, and greenery for late-night evenings.',
  },
  {
    id: 'night-facade',
    src: ASSETS.heroExterior,
    alt: 'Glowing red neon Velvet Cafe Grill storefront illuminated with fairy lights at night',
    title: 'Open All Night',
    caption: 'Our glowing entrance on Chonawala Road, opposite Grid Station, welcoming guests 24/7.',
  },
  {
    id: 'donuts-tray',
    src: ASSETS.donutsPair,
    alt: 'Freshly prepared trays of Strawberry Coated and Chocolate Coated Donuts at Velvet Cafe & Grill',
    title: 'Freshly Coated Donuts',
    caption: 'Strawberry Coated & Chocolate Coated Donuts — Rs. 450 each.',
  },
];

export function formatRs(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
