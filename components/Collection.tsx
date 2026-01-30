import { ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface CollectionProps {
  addToCart: (product: Product) => void;
}

// Helper to cast categories safely
const getCategory = (cat: string): 'diver' | 'chronograph' | 'dress' | 'field' => cat as any;

const watches: Product[] = [
  {
    id: '1',
    name: "Classic Blue",
    description: "Timeless elegance with a striking blue dial and fluted bezel.",
    image: "https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 450,
    category: getCategory('dress'),
    specs: {
      movement: 'Seiko NH35 Automatic',
      caseSize: '36mm',
      crystal: 'Sapphire',
      waterResistance: '100m'
    }
  },
  {
    id: '2',
    name: "Wimbledon",
    description: "Sophisticated two-tone with Roman numeral markers.",
    image: "https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 520,
    category: getCategory('dress'),
    specs: {
      movement: 'Seiko NH35 Automatic',
      caseSize: '40mm',
      crystal: 'Sapphire',
      waterResistance: '100m'
    }
  },
  {
    id: '3',
    name: "Black Rhodium",
    description: "Modern monochromatic design with rhodium accents.",
    image: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 480,
    category: getCategory('dress'),
    specs: {
      movement: 'Seiko NH35 Automatic',
      caseSize: '40mm',
      crystal: 'Sapphire',
      waterResistance: '100m'
    }
  },
  {
    id: '4',
    name: "Everose Gold",
    description: "Luxurious rose gold tone with champagne dial.",
    image: "https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 550,
    category: getCategory('dress'),
    specs: {
      movement: 'Seiko NH35 Automatic',
      caseSize: '36mm',
      crystal: 'Sapphire',
      waterResistance: '100m'
    }
  },
  {
    id: '5',
    name: "Arabic Ice",
    description: "Ice blue dial with eastern arabic numerals.",
    image: "https://images.pexels.com/photos/9978707/pexels-photo-9978707.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 495,
    category: getCategory('dress'),
    specs: {
      movement: 'Seiko NH35 Automatic',
      caseSize: '40mm',
      crystal: 'Sapphire',
      waterResistance: '100m'
    }
  },
  {
    id: '6',
    name: "Olive Palm",
    description: "Distinctive olive green palm motif dial.",
    image: "https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 510,
    category: getCategory('dress'),
    specs: {
      movement: 'Seiko NH35 Automatic',
      caseSize: '36mm',
      crystal: 'Sapphire',
      waterResistance: '100m'
    }
  },
  {
    id: '7',
    name: "Tiffany Blue",
    description: "Vibrant turquoise dial on a stainless oyster bracelet.",
    image: "https://images.pexels.com/photos/9561297/pexels-photo-9561297.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 475,
    category: getCategory('dress'),
    specs: {
      movement: 'Seiko NH35 Automatic',
      caseSize: '36mm',
      crystal: 'Sapphire',
      waterResistance: '100m'
    }
  },
  {
    id: '8',
    name: "Onyx Black",
    description: "Deep glossy black dial with minimal indices.",
    image: "https://images.pexels.com/photos/380782/pexels-photo-380782.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: 460,
    category: getCategory('dress'),
    specs: {
      movement: 'Seiko NH35 Automatic',
      caseSize: '40mm',
      crystal: 'Sapphire',
      waterResistance: '100m'
    }
  }
];

export function Collection({ addToCart }: CollectionProps) {
  return (
    <section id="collection" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm tracking-[0.3em] font-light">CURATED COLLECTION</span>
          <h2 className="text-4xl md:text-5xl font-light text-white mt-4 mb-6">
            Datejust Modifications
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Each timepiece is meticulously assembled by hand, ensuring unparalleled quality and attention to detail.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[95%] mx-auto">
          {watches.map((watch) => (
            <div
              key={watch.id}
              className="group relative bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 overflow-hidden hover:border-amber-500/50 transition-all duration-500 flex flex-col"
            >
              <div className="aspect-square overflow-hidden relative">
                <img
                  src={watch.image}
                  alt={watch.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                    <div className="p-6 w-full">
                      <button 
                        onClick={() => addToCart(watch)}
                        className="w-full bg-amber-500 text-black py-3 text-xs tracking-widest hover:bg-amber-400 transition-colors flex items-center justify-center space-x-2 font-medium"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>ADD TO CART</span>
                      </button>
                    </div>
                  </div>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-light text-white truncate pr-2">{watch.name}</h3>
                  <span className="text-amber-500 text-lg font-light">${watch.price}</span>
                </div>
                <p className="text-gray-400 text-xs mb-4 line-clamp-2 flex-1">{watch.description}</p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="text-[10px] text-amber-500 border border-amber-500/30 px-2 py-1">
                    {watch.specs.movement.split(' ')[1]}
                  </span>
                  <span className="text-[10px] text-amber-500 border border-amber-500/30 px-2 py-1">
                    {watch.specs.caseSize}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}