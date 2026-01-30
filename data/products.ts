import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'The Midnight Stealth',
    price: 499,
    category: 'diver',
    image: 'https://picsum.photos/id/175/800/800', 
    description: 'A full DLC-coated black diver with ceramic bezel and sapphire crystal.',
    specs: {
      movement: 'Seiko NH35 Automatic',
      caseSize: '40mm',
      crystal: 'Double Domed Sapphire',
      waterResistance: '200m'
    }
  },
  {
    id: '2',
    name: 'Azure Master',
    price: 450,
    category: 'diver',
    image: 'https://picsum.photos/id/106/800/800',
    description: 'Sunburst blue dial with mercedes hands on a jubilee bracelet.',
    specs: {
      movement: 'Seiko NH35 Automatic',
      caseSize: '40mm',
      crystal: 'Flat Sapphire',
      waterResistance: '100m'
    }
  },
  {
    id: '3',
    name: 'Vintage Explorer Build',
    price: 380,
    category: 'field',
    image: 'https://picsum.photos/id/250/800/800',
    description: 'Classic 36mm field watch styling with modern reliability.',
    specs: {
      movement: 'Seiko NH38 (No Date)',
      caseSize: '36mm',
      crystal: 'Acrylic Dome',
      waterResistance: '100m'
    }
  },
  {
    id: '4',
    name: 'Rose Gold Yacht',
    price: 550,
    category: 'diver',
    image: 'https://picsum.photos/id/146/800/800',
    description: 'Rose gold plated case with matte black ceramic bezel insert.',
    specs: {
      movement: 'Seiko NH35 Automatic',
      caseSize: '42mm',
      crystal: 'Sapphire with Cyclops',
      waterResistance: '100m'
    }
  },
   {
    id: '5',
    name: 'Panda Chrono Mod',
    price: 620,
    category: 'chronograph',
    image: 'https://picsum.photos/id/160/800/800',
    description: 'Mecha-quartz hybrid movement in a vintage inspired case.',
    specs: {
      movement: 'Seiko VK63 Mecha-Quartz',
      caseSize: '39mm',
      crystal: 'Sapphire',
      waterResistance: '50m'
    }
  },
  {
    id: '6',
    name: 'Meteorite Datejust',
    price: 750,
    category: 'dress',
    image: 'https://picsum.photos/id/364/800/800',
    description: 'Genuine meteorite dial with fluted bezel.',
    specs: {
      movement: 'Seiko NH35 Automatic',
      caseSize: '36mm',
      crystal: 'Sapphire',
      waterResistance: '100m'
    }
  }
];