import React, { useState } from 'react';
import { Wand2, Image as ImageIcon, Download, Loader2 } from 'lucide-react';
import { Button } from './Button';
import { generateDreamBike } from '../services/geminiService';
import { AspectRatio, ImageSize } from '../types';

export const DreamBikeGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.Landscape169);
  const [size, setSize] = useState<ImageSize>(ImageSize.Size1K);

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setGeneratedImage(null);
    
    const result = await generateDreamBike(prompt, aspectRatio, size);
    
    setGeneratedImage(result);
    setIsLoading(false);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Controls */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Wand2 className="text-brand-accent" size={24} />
                <h2 className="text-3xl font-display font-bold text-brand-black">Dream Bike Visualizer</h2>
              </div>
              <p className="text-brand-gray">
                Describe your perfect ride. Our AI powered by <span className="font-semibold text-brand-black">Gemini 3 Pro Image</span> will build it for you in seconds.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-brand-black mb-2">Your Vision</label>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., A futuristic carbon fiber road bike in matte black with neon green accents, set against a cyberpunk city background..."
                  className="w-full h-32 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-accent focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                   <label className="block text-sm font-medium text-brand-black mb-2">Aspect Ratio</label>
                   <select 
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg"
                   >
                     {Object.entries(AspectRatio).map(([key, value]) => (
                       <option key={key} value={value}>{key} ({value})</option>
                     ))}
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-medium text-brand-black mb-2">Resolution</label>
                   <select 
                    value={size}
                    onChange={(e) => setSize(e.target.value as ImageSize)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg"
                   >
                     {Object.entries(ImageSize).map(([key, value]) => (
                       <option key={key} value={value}>{value}</option>
                     ))}
                   </select>
                </div>
              </div>

              <Button 
                onClick={handleGenerate} 
                disabled={isLoading || !prompt}
                className="w-full"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={20} /> Generating...
                  </>
                ) : (
                  <>Generate Design</>
                )}
              </Button>
            </div>
          </div>

          {/* Preview Area */}
          <div className="relative bg-gray-100 rounded-2xl aspect-video flex items-center justify-center overflow-hidden border border-gray-200 shadow-inner group">
            {generatedImage ? (
              <>
                <img 
                  src={generatedImage} 
                  alt="Generated Bike" 
                  className="w-full h-full object-cover"
                />
                <a 
                  href={generatedImage} 
                  download="dream-bike.png"
                  className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-full shadow-lg hover:bg-white transition-opacity opacity-0 group-hover:opacity-100"
                >
                  <Download size={20} className="text-brand-black" />
                </a>
              </>
            ) : (
              <div className="text-center text-gray-400">
                {isLoading ? (
                   <Loader2 className="w-12 h-12 animate-spin mx-auto mb-2 text-brand-accent" />
                ) : (
                   <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                )}
                <p className="text-sm font-medium">{isLoading ? "Creating your masterpiece..." : "Your dream bike will appear here"}</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};