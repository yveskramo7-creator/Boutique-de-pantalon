import heroEditorialImg from '../assets/images/hero_chic_pantalon_1796207159552.jpg';
import cargoTurquieImg from '../assets/images/pant_cargo_turquie_1796207159914.jpg';
import denimChineImg from '../assets/images/pant_jean_chine_1796207160500.jpg';
import chinoSecondeImg from '../assets/images/pant_vintage_seconde_1796207162779.jpg';
import customSashikoImg from '../assets/images/pant_custom_sashiko_1796207161989.jpg';
import customCarpenterImg from '../assets/images/pant_custom_carpenter_1796207162620.jpg';

export type CategoryId = 'all' | 'neufs' | 'tissus' | 'seconde-main' | 'custom';

export type SizeFilterId = 'all' | '38-S' | '40-M' | '42-L' | '44-XL' | '46';

export type BadgeTone = 'import' | 'tissu' | 'seconde' | 'custom';

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  badge: string;
  badgeTone: BadgeTone;
  price: number;
  image: string;
  imageAlt: string;
  sizes: string[];
  sizeGroups: Exclude<SizeFilterId, 'all'>[];
  fabric: string;
  cut: string;
  origin: string;
  description: string;
  isUnique?: boolean;
}

export interface CartItem {
  productId: string;
  name: string;
  badge: string;
  image: string;
  size: string;
  price: number;
  qty: number;
}

export const HERO_IMAGE = heroEditorialImg;

export const WHATSAPP_NUMBER = '+2250584211043';

export const CATEGORY_FILTERS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'neufs', label: 'Neufs Turquie/Chine' },
  { id: 'tissus', label: 'Tissus' },
  { id: 'seconde-main', label: 'Seconde Main' },
  { id: 'custom', label: 'Custom' },
];

export const SIZE_FILTERS: { id: SizeFilterId; label: string }[] = [
  { id: 'all', label: 'Toutes tailles' },
  { id: '38-S', label: '38 / S' },
  { id: '40-M', label: '40 / M' },
  { id: '42-L', label: '42 / L' },
  { id: '44-XL', label: '44 / XL' },
  { id: '46', label: '46' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'tailleur-bleu-nuit',
    name: 'Pantalon Tailleur Bleu Nuit',
    category: 'tissus',
    badge: 'Tissu • Coupe Droite',
    badgeTone: 'tissu',
    price: 6000,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_11.20.55_25e7f613.jpeg',
    imageAlt: 'Pantalon tissu tailleur bleu nuit coupe droite plié sur parquet clair',
    sizes: ['38', '40', '42', '44', '46'],
    sizeGroups: ['38-S', '40-M', '42-L', '44-XL', '46'],
    fabric: 'Coton-laine froid 240g',
    cut: 'Coupe droite structurée',
    origin: 'Atelier Tissu Sélection',
    description:
      'Un pantalon tissu au tombé net et intemporel. Poche arrière boutonnée, pli cassé précis et ceinture à passants renforcés pour un style urbain chic du bureau à la soirée.',
  },
  {
    id: 'serge-lilas-istanbul',
    name: 'Pantalon Sergé Perle Istanbul',
    category: 'neufs',
    badge: 'Neuf • Turquie',
    badgeTone: 'import',
    price: 6500,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_11.20.55__1__e479854e.jpeg',
    imageAlt: 'Pantalon neuf en sergé fin gris lilas perle importé de Turquie',
    sizes: ['38', '40', '42', '44'],
    sizeGroups: ['38-S', '40-M', '42-L', '44-XL'],
    fabric: 'Sergé diagonal coton-stretch',
    cut: 'Coupe droite fuselée',
    origin: 'Import direct Turquie',
    description:
      'Confection turque haut de gamme en sergé fin texturé lilas-perle. Finitions intérieures propres, poche arrière passepoilée et tenue impeccable toute la journée.',
  },
  {
    id: 'fluide-cordon-mineral',
    name: 'Pantalon Fluide Cordon Minéral',
    category: 'tissus',
    badge: 'Tissu • Décontracté',
    badgeTone: 'tissu',
    price: 5500,
    image: '/assets/aistudio/WhatsApp_Image_2026-12-02_at_11.20.55__2__b308c580.jpeg',
    imageAlt: 'Pantalon tissu fluide gris minéral avec cordon de serrage à la taille',
    sizes: ['S', 'M', 'L', 'XL'],
    sizeGroups: ['38-S', '40-M', '42-L', '44-XL'],
    fabric: 'Lin & coton respirant',
    cut: 'Coupe relaxed confort',
    origin: 'Collection Tissu Léger',
    description:
      'Pensé pour la chaleur d’Abidjan : taille élastiquée avec cordon tressé embouts métal, tissu léger gris minéral et poche arrière boutonnée pour allier allure et aisance.',
  },
  {
    id: 'cargo-noir-ankara',
    name: 'Cargo Utilitaire Noir Ankara',
    category: 'neufs',
    badge: 'Neuf • Turquie',
    badgeTone: 'import',
    price: 7000,
    image: cargoTurquieImg,
    imageAlt: 'Pantalon cargo noir mat neuf importé de Turquie à poches rabats',
    sizes: ['S', 'M', 'L', 'XL'],
    sizeGroups: ['38-S', '40-M', '42-L', '44-XL'],
    fabric: 'Twill coton lourd 310g',
    cut: 'Coupe ample streetwear',
    origin: 'Import direct Turquie',
    description:
      'Silhouette streetwear structurée avec grandes poches cargo à soufflets sur les côtés. Toile de coton épaisse noir mat résistante qui garde son volume au fil des ports.',
  },
  {
    id: 'denim-brut-selection',
    name: 'Denim Droit Indigo Brut',
    category: 'neufs',
    badge: 'Neuf • Chine',
    badgeTone: 'import',
    price: 6000,
    image: denimChineImg,
    imageAlt: 'Jean denim brut indigo coupe droite neuf importé de Chine',
    sizes: ['38', '40', '42', '44', '46'],
    sizeGroups: ['38-S', '40-M', '42-L', '44-XL', '46'],
    fabric: 'Denim 13 oz 100% coton',
    cut: 'Coupe droite classique',
    origin: 'Import direct Chine',
    description:
      'Denim brut indigo profond sélectionné pour son grammage solide, ses rivets en laiton vieilli et sa coupe droite facile à associer avec des sneakers comme des mocassins.',
  },
  {
    id: 'chino-kaki-archive',
    name: 'Chino Plissé Kaki Archive',
    category: 'seconde-main',
    badge: 'Seconde Main • Grade A',
    badgeTone: 'seconde',
    price: 5000,
    image: chinoSecondeImg,
    imageAlt: 'Pantalon chino plissé kaki olive seconde main grade A',
    sizes: ['40', '42', '44'],
    sizeGroups: ['40-M', '42-L', '44-XL'],
    fabric: 'Coton sergé lavé patiné',
    cut: 'Coupe droite à pinces',
    origin: 'Sélection Seconde Main Grade A',
    description:
      'Pièce seconde main minutieusement triée, lavée et repassée à la vapeur. Pinces avant, revers propre en bas de jambe et patine kaki authentique sans défaut.',
  },
  {
    id: 'custom-sashiko-01',
    name: 'Pantalon Reworked Sashiko N°01',
    category: 'custom',
    badge: 'Pièce unique • Custom',
    badgeTone: 'custom',
    price: 7500,
    image: customSashikoImg,
    imageAlt: 'Pantalon custom anthracite unique avec broderies sashiko blanches à la main',
    sizes: ['40', '42', 'L'],
    sizeGroups: ['40-M', '42-L'],
    fabric: 'Coton anthracite + fil sashiko',
    cut: 'Coupe droite atelier',
    origin: 'Atelier Custom MR CHIC PANTALON',
    description:
      'Pièce unique retravaillée à la main dans notre atelier : empiècement latéral ton sur ton et surpiqûres blanches inspirées du sashiko japonais. Ajustement longueur offert.',
    isUnique: true,
  },
  {
    id: 'custom-carpenter-02',
    name: 'Carpenter Bi-Matière Sable N°02',
    category: 'custom',
    badge: 'Pièce unique • Custom',
    badgeTone: 'custom',
    price: 7000,
    image: customCarpenterImg,
    imageAlt: 'Pantalon custom carpenter beige sable avec empiècements denim brut et rivets',
    sizes: ['38', '40', 'M'],
    sizeGroups: ['38-S', '40-M'],
    fabric: 'Canvas sable + denim indigo',
    cut: 'Coupe workwear ample',
    origin: 'Atelier Custom MR CHIC PANTALON',
    description:
      'Upcycling haut de gamme combinant une toile canvas sable épaisse et des renforts genoux en denim brut rivetés métal. Exemplaire numéroté, aucune réédition identique.',
    isUnique: true,
  },
];

export const PILLARS: {
  id: Exclude<CategoryId, 'all'>;
  index: string;
  title: string;
  origin: string;
  summary: string;
}[] = [
  {
    id: 'neufs',
    index: '01',
    title: 'Neufs Importés Turquie & Chine',
    origin: 'Arrivages directs vérifiés',
    summary:
      'Cargos en twill épais d’Istanbul, sergés stretch et denims bruts sélectionnés pièce par pièce pour leur grammage et la propreté des coutures.',
  },
  {
    id: 'tissus',
    index: '02',
    title: 'Pantalons Tissus',
    origin: 'Tailleur & confort quotidien',
    summary:
      'Coupes droites impeccables à pli cassé ou modèles fluides à cordon en lin-coton pour rester élégant sous le climat ivoirien.',
  },
  {
    id: 'seconde-main',
    index: '03',
    title: 'Seconde Main Sélectionnée',
    origin: 'Tri Grade A uniquement',
    summary:
      'Zéro compromis sur l’état : chaque pantalon vintage est inspecté, nettoyé à la vapeur et retenu uniquement pour sa coupe et sa matière durable.',
  },
  {
    id: 'custom',
    index: '04',
    title: 'Atelier Pièces Uniques Custom',
    origin: 'Séries numérotées à la main',
    summary:
      'Surpiqûres sashiko, empiècements bi-matière et rivets posés en atelier. Des pantalons de caractère que personne d’autre ne portera.',
  },
];

export const SIZE_GUIDE_ROWS = [
  { fr: '38', intl: 'S', waist: '74 – 78 cm', hips: '92 – 96 cm', fit: 'Ajustée / Droite' },
  { fr: '40', intl: 'M', waist: '79 – 83 cm', hips: '97 – 101 cm', fit: 'Standard équilibrée' },
  { fr: '42', intl: 'L', waist: '84 – 88 cm', hips: '102 – 106 cm', fit: 'Droite / Relaxed' },
  { fr: '44', intl: 'XL', waist: '89 – 94 cm', hips: '107 – 112 cm', fit: 'Confort / Streetwear' },
  { fr: '46', intl: 'XXL', waist: '95 – 100 cm', hips: '113 – 118 cm', fit: 'Ample structurée' },
];

export function formatFCFA(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')} FCFA`;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  deliveryArea: string
): string {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const lines: string[] = [
    'Bonjour MR CHIC PANTALON, je souhaite passer commande :',
    '',
  ];

  items.forEach((item, index) => {
    const subtotal = item.price * item.qty;
    lines.push(`${index + 1}. ${item.name} (${item.badge})`);
    lines.push(`   • Taille : ${item.size}`);
    lines.push(`   • Quantité : ${item.qty}`);
    lines.push(`   • Sous-total : ${formatFCFA(subtotal)}`);
    lines.push('');
  });

  if (deliveryArea.trim()) {
    lines.push(`Zone de livraison : ${deliveryArea.trim()}`);
  }
  lines.push(`Total commande : ${formatFCFA(total)}`);
  lines.push('');
  lines.push('Merci de confirmer la disponibilité et le créneau de livraison.');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
