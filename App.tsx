import React, { useState } from 'react';
import { Search, Heart, ShoppingCart, User, Menu, Bike, Settings, Package, Truck, Shield, RefreshCw, Star, Wand2 } from 'lucide-react';
import { Button } from './components/Button';
import { VirtualMechanic } from './components/VirtualMechanic';
import { DreamBikeGenerator } from './components/DreamBikeGenerator';
import { PartFinder } from './components/PartFinder';
import { CustomizerModal } from './components/CustomizerModal';
import { Recommendations } from './components/Recommendations';
import { BikeConfigurator } from './components/BikeConfigurator';
import { Product } from './types';

const App = () => {
  const [isCustomizerOpen, setCustomizerOpen] = useState(false);
  const [selectedProductImage, setSelectedProductImage] = useState("https://picsum.photos/800/600");

  // Moved products to top level for sharing with Recommendations
  const products: Product[] = [
    { id: 1, name: "Aero Swift X1", category: 'Bikes', price: 2499, rating: 4.9, image: "https://picsum.photos/seed/bike1/600/400", description: "Top tier road bike." },
    { id: 2, name: "Mountain King", category: 'Bikes', price: 3200, rating: 5.0, image: "https://picsum.photos/seed/bike2/600/400", description: "Rugged MTB." },
    { id: 3, name: "Urban Commuter", category: 'Bikes', price: 850, rating: 4.7, image: "https://picsum.photos/seed/bike3/600/400", description: "City slicker." },
    { id: 4, name: "Carbon Fork Gen2", category: 'Parts', price: 350, rating: 4.8, image: "https://picsum.photos/seed/part1/600/400", description: "Lightweight fork." },
    { id: 5, name: "Gravel Grinder Pro", category: 'Bikes', price: 1800, rating: 4.6, image: "https://picsum.photos/seed/bike4/600/400", description: "All terrain beast." },
    { id: 6, name: "Aero Helmet", category: 'Accessories', price: 150, rating: 4.9, image: "https://picsum.photos/seed/acc1/600/400", description: "Safety first." },
  ];

  const categories = [
    { name: 'Bicycles', icon: <Bike size={32} />, image: "https://picsum.photos/seed/cat1/800/600" },
    { name: 'Parts', icon: <Settings size={32} />, image: "https://picsum.photos/seed/cat2/800/600" },
    { name: 'Accessories', icon: <Package size={32} />, image: "https://picsum.photos/seed/cat3/800/600" },
  ];

  const handleOpenCustomizer = (img: string) => {
    setSelectedProductImage(img);
    setCustomizerOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-brand-black bg-[#F7F7F7]">
      
      {/* 1. Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <div className="bg-brand-black text-white p-1 rounded">
               <Bike size={24} />
             </div>
             <span className="font-display font-bold text-xl tracking-tight">VeloVista</span>
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium text-brand-gray">
            {['Bicycles', 'Parts', 'Accessories', 'Offers', 'Blog'].map((item) => (
              <a key={item} href="#" className="hover:text-brand-accent transition-colors">{item}</a>
            ))}
          </nav>

          <div className="flex items-center gap-6 text-brand-black">
            <Search className="cursor-pointer hover:text-brand-accent transition-colors" size={20} />
            <Heart className="cursor-pointer hover:text-brand-accent transition-colors" size={20} />
            <div className="relative cursor-pointer hover:text-brand-accent transition-colors">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-brand-accent text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">2</span>
            </div>
            <User className="hidden sm:block cursor-pointer hover:text-brand-accent transition-colors" size={20} />
            <Menu className="md:hidden cursor-pointer" size={24} />
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative h-[80vh] bg-gray-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/cyclist/1920/1080" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        </div>
        <div className="relative z-10 text-center max-w-3xl px-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
            Go Further.<br/>Faster. Better.
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 font-light">
            Premium engineering meets minimalist design. Experience the ride you deserve.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="primary">Shop Bicycles</Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brand-black">Explore Accessories</Button>
          </div>
        </div>
      </section>

      {/* AI Recommendations Section (New) */}
      <Recommendations products={products} />

      {/* Bike Configurator Section (New) */}
      <BikeConfigurator />

      {/* 3. Categories */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-display font-bold mb-8">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div key={cat.name} className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300">
              <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <div className="mb-2 text-brand-accent opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  {cat.icon}
                </div>
                <h3 className="text-3xl font-display font-bold">{cat.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Trending Gear</h2>
              <p className="text-brand-gray">Top picks for this season.</p>
            </div>
            <a href="#" className="text-brand-accent font-medium hover:underline">View all</a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product) => (
              <div key={product.id} className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-105" />
                  
                  {/* Nano Banana Trigger */}
                  <button 
                    onClick={() => handleOpenCustomizer(product.image)}
                    className="absolute top-2 right-2 bg-white/90 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:text-brand-accent"
                    title="Customize with AI"
                  >
                    <Wand2 size={16} />
                  </button>

                  <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <Button size="sm" className="w-full shadow-lg">Add to Cart</Button>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <div className="flex items-center text-yellow-400 text-sm">
                      <Star size={14} fill="currentColor" /> {product.rating}
                    </div>
                  </div>
                  <p className="text-brand-gray">${product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Features Section */}
      <DreamBikeGenerator />
      <PartFinder />

      {/* 5. Benefits */}
      <section className="py-16 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: Truck, title: "Fast Shipping", text: "Free delivery over $100" },
            { icon: Settings, title: "Expert Support", text: "24/7 Virtual Mechanic" },
            { icon: Shield, title: "Secure Payment", text: "Encrypted transactions" },
            { icon: RefreshCw, title: "Easy Returns", text: "30-day money back" },
          ].map((item, idx) => (
             <div key={idx} className="flex flex-col items-center gap-3">
               <div className="p-4 bg-gray-50 rounded-full text-brand-black mb-2">
                 <item.icon size={24} />
               </div>
               <h4 className="font-semibold">{item.title}</h4>
               <p className="text-sm text-brand-gray">{item.text}</p>
             </div>
          ))}
        </div>
      </section>

      {/* 6. Newsletter */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold mb-4">Join the Peloton</h2>
          <p className="text-brand-gray mb-8">Get exclusive offers, maintenance tips, and early access to new drops.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-5 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-accent"
            />
            <Button>Subscribe</Button>
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="bg-brand-black text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Bike className="text-brand-accent" size={24} />
                <span className="font-display font-bold text-xl">VeloVista</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Elevating the cycling experience through design, technology, and passion.
              </p>
            </div>
            {/* Links would go here, simplifying for code length */}
            <div>
               <h4 className="font-bold mb-4">Shop</h4>
               <ul className="space-y-2 text-gray-400 text-sm">
                 <li><a href="#" className="hover:text-white">Bikes</a></li>
                 <li><a href="#" className="hover:text-white">Parts</a></li>
                 <li><a href="#" className="hover:text-white">Sale</a></li>
               </ul>
            </div>
            <div>
               <h4 className="font-bold mb-4">Company</h4>
               <ul className="space-y-2 text-gray-400 text-sm">
                 <li><a href="#" className="hover:text-white">About</a></li>
                 <li><a href="#" className="hover:text-white">Blog</a></li>
                 <li><a href="#" className="hover:text-white">Careers</a></li>
               </ul>
            </div>
             <div>
               <h4 className="font-bold mb-4">Contact</h4>
               <ul className="space-y-2 text-gray-400 text-sm">
                 <li>support@velovista.com</li>
                 <li>1-800-VELO-PRO</li>
               </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            © 2024 VeloVista. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Global AI Components */}
      <VirtualMechanic />
      <CustomizerModal 
        isOpen={isCustomizerOpen} 
        onClose={() => setCustomizerOpen(false)} 
        baseImage={selectedProductImage} 
      />

    </div>
  );
};

export default App;