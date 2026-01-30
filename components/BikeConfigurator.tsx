import React, { useState, useEffect } from 'react';
import { Layers, Zap, Disc, Check, Camera, RotateCcw, Loader2, ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { visualizeConfig } from '../services/geminiService';
import { BikeConfig } from '../types';

export const BikeConfigurator: React.FC = () => {
  const [config, setConfig] = useState<BikeConfig>({
    type: 'Road',
    color: 'Matte Black',
    wheels: 'Standard Alloy',
    drivetrain: 'Mechanical 11-Speed',
    accessories: []
  });
  
  const [visualizedImage, setVisualizedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [price, setPrice] = useState(2500);

  // Pricing logic
  useEffect(() => {
    let base = 0;
    // Base Price
    if (config.type === 'Road') base += 2500;
    if (config.type === 'MTB') base += 2800;
    if (config.type === 'Urban') base += 1200;

    // Components
    if (config.wheels.includes('Carbon')) base += 1200;
    if (config.drivetrain.includes('Electronic')) base += 1500;
    
    // Accessories
    base += config.accessories.length * 85;

    setPrice(base);
  }, [config]);

  const handleOptionChange = (key: keyof BikeConfig, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const toggleAccessory = (acc: string) => {
    setConfig(prev => {
      const exists = prev.accessories.includes(acc);
      return {
        ...prev,
        accessories: exists 
          ? prev.accessories.filter(a => a !== acc)
          : [...prev.accessories, acc]
      };
    });
  };

  const handleVisualize = async () => {
    setIsGenerating(true);
    const img = await visualizeConfig(config);
    setVisualizedImage(img);
    setIsGenerating(false);
  };

  return (
    <section className="py-20 bg-white" id="configurator">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
            <h2 className="text-4xl font-display font-bold text-brand-black mb-2">Build Your Ride</h2>
            <p className="text-brand-gray">Customize every detail. Visualize with AI. Order your unique machine.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col lg:flex-row min-h-[600px]">
            
            {/* Left: Visualization */}
            <div className="lg:w-3/5 bg-gray-50 relative p-8 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-gray-100">
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white shadow-inner flex items-center justify-center">
                    {visualizedImage ? (
                         <img src={visualizedImage} alt="Custom Config" className="w-full h-full object-contain mix-blend-multiply animate-fade-in" />
                    ) : (
                        <div className="text-center text-gray-400 p-8">
                            <Layers size={48} className="mx-auto mb-4 opacity-30" />
                            <p className="text-lg font-medium">Configure your specs and click "Visualize"</p>
                        </div>
                    )}
                    
                    {/* Overlay Loader */}
                    {isGenerating && (
                        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center z-10">
                            <Loader2 className="w-12 h-12 text-brand-accent animate-spin mb-3" />
                            <p className="text-sm font-semibold tracking-wider uppercase">Rendering Prototype...</p>
                        </div>
                    )}
                </div>

                <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4">
                    <Button 
                        onClick={handleVisualize} 
                        disabled={isGenerating}
                        className="shadow-xl"
                    >
                        <Camera size={18} className="mr-2" />
                        {visualizedImage ? "Update Preview" : "Visualize Configuration"}
                    </Button>
                </div>
            </div>

            {/* Right: Controls */}
            <div className="lg:w-2/5 p-8 flex flex-col h-full bg-white">
                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-8">
                    
                    {/* 1. Frame */}
                    <div>
                        <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-brand-black text-white text-xs flex items-center justify-center">1</span> 
                            Frame & Style
                        </h4>
                        <div className="grid grid-cols-3 gap-2 mb-4">
                            {['Road', 'MTB', 'Urban'].map(t => (
                                <button
                                    key={t}
                                    onClick={() => handleOptionChange('type', t)}
                                    className={`py-3 px-2 rounded-lg text-sm font-medium border-2 transition-all ${
                                        config.type === t 
                                        ? 'border-brand-accent bg-green-50 text-brand-black' 
                                        : 'border-gray-100 hover:border-gray-200 text-gray-600'
                                    }`}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                        <div className="grid grid-cols-4 gap-3">
                            {['Matte Black', 'Pearl White', 'Inferno Red', 'Neon Green'].map(c => (
                                <button
                                    key={c}
                                    onClick={() => handleOptionChange('color', c)}
                                    title={c}
                                    className={`h-10 rounded-full border-2 transition-all relative ${
                                        config.color === c ? 'border-brand-accent scale-110 ring-2 ring-offset-2 ring-brand-accent' : 'border-transparent'
                                    }`}
                                    style={{ 
                                        backgroundColor: c.toLowerCase().replace('matte ', '').replace('pearl ', '').replace('inferno ', '').replace('neon ', '')
                                    }}
                                >
                                    {config.color === c && <Check size={14} className="text-white absolute inset-0 m-auto drop-shadow-md" />}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* 2. Components */}
                    <div>
                        <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-brand-black text-white text-xs flex items-center justify-center">2</span>
                            Performance
                        </h4>
                        
                        <div className="space-y-3">
                            <label className="text-sm font-medium text-gray-700">Wheelset</label>
                            <div className="grid grid-cols-1 gap-2">
                                {['Standard Alloy', 'Carbon Deep Dish (+$1200)', 'Gravel Ready'].map(w => (
                                    <button
                                        key={w}
                                        onClick={() => handleOptionChange('wheels', w)}
                                        className={`p-3 rounded-lg text-left text-sm border transition-all flex justify-between ${
                                            config.wheels === w 
                                            ? 'border-brand-accent bg-green-50' 
                                            : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                    >
                                        <span>{w.split(' (')[0]}</span>
                                        {w.includes('+$') && <span className="text-brand-accent font-semibold">{w.match(/\(\+\$\d+\)/)?.[0]}</span>}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-3 mt-4">
                            <label className="text-sm font-medium text-gray-700">Drivetrain</label>
                            <div className="grid grid-cols-1 gap-2">
                                {['Mechanical 11-Speed', 'Electronic 12-Speed (+$1500)'].map(d => (
                                    <button
                                        key={d}
                                        onClick={() => handleOptionChange('drivetrain', d)}
                                        className={`p-3 rounded-lg text-left text-sm border transition-all flex justify-between ${
                                            config.drivetrain === d 
                                            ? 'border-brand-accent bg-green-50' 
                                            : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                    >
                                        <span>{d.split(' (')[0]}</span>
                                        {d.includes('+$') && <span className="text-brand-accent font-semibold">{d.match(/\(\+\$\d+\)/)?.[0]}</span>}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 3. Accessories */}
                    <div>
                        <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                             <span className="w-6 h-6 rounded-full bg-brand-black text-white text-xs flex items-center justify-center">3</span>
                             Extras (+$85 ea)
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {['Bottle Cage', 'Computer Mount', 'Lights', 'Saddle Bag'].map(acc => (
                                <button
                                    key={acc}
                                    onClick={() => toggleAccessory(acc)}
                                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                                        config.accessories.includes(acc)
                                        ? 'bg-brand-black text-white border-brand-black'
                                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                                    }`}
                                >
                                    {acc} {config.accessories.includes(acc) && '✓'}
                                </button>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Footer Price */}
                <div className="pt-6 mt-6 border-t border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-gray-500">Total Build Price</span>
                        <span className="text-3xl font-display font-bold text-brand-black">${price.toLocaleString()}</span>
                    </div>
                    <Button size="lg" className="w-full group">
                        Pre-Order Build 
                        <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};