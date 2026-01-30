import React, { useState } from 'react';
import { X, Wand2, Loader2, Sparkles } from 'lucide-react';
import { Button } from './Button';
import { editBikeImage } from '../services/geminiService';

interface CustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  baseImage: string; // The URL of the product image
}

export const CustomizerModal: React.FC<CustomizerModalProps> = ({ isOpen, onClose, baseImage }) => {
  const [instruction, setInstruction] = useState('');
  const [currentImage, setCurrentImage] = useState(baseImage);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleEdit = async () => {
    if (!instruction) return;
    setIsLoading(true);

    try {
      // Need to convert current image to base64 for the API
      // Since we are likely using a picsum URL or similar, we fetch it first
      const response = await fetch(currentImage);
      const blob = await response.blob();
      
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64data = (reader.result as string).split(',')[1];
        const result = await editBikeImage(base64data, blob.type, instruction);
        if (result) {
          setCurrentImage(result);
        }
        setIsLoading(false);
        setInstruction(''); // Clear input after success
      };
      reader.readAsDataURL(blob);

    } catch (e) {
      console.error("Failed to process image for editing", e);
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[600px]">
        
        {/* Image Area */}
        <div className="relative w-full md:w-2/3 bg-gray-100 flex items-center justify-center p-4">
           <img 
            src={currentImage} 
            alt="Bike Customizer" 
            className="max-h-full max-w-full object-contain mix-blend-multiply" 
           />
           {isLoading && (
             <div className="absolute inset-0 bg-white/50 flex items-center justify-center">
               <Loader2 className="animate-spin text-brand-black w-12 h-12" />
             </div>
           )}
           <div className="absolute top-4 left-4 bg-black/10 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-brand-black/70">
             Gemini 2.5 Flash Image Editor
           </div>
        </div>

        {/* Controls */}
        <div className="w-full md:w-1/3 bg-white p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-display font-bold">Custom Shop</h3>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 space-y-4">
             <div className="bg-green-50 p-4 rounded-xl border border-green-100">
               <div className="flex items-start gap-3">
                 <Sparkles className="text-brand-accent mt-1 flex-shrink-0" size={18} />
                 <p className="text-sm text-brand-black">
                   Use AI to visualize changes. Try: <br/>
                   <span className="italic text-gray-500">"Make the frame neon pink"</span> <br/>
                   <span className="italic text-gray-500">"Add a basket to the front"</span> <br/>
                   <span className="italic text-gray-500">"Change background to a desert"</span>
                 </p>
               </div>
             </div>
             
             <div className="mt-auto">
               <label className="block text-sm font-medium mb-2">Edit Instruction</label>
               <textarea 
                  value={instruction}
                  onChange={(e) => setInstruction(e.target.value)}
                  className="w-full p-3 border border-gray-200 rounded-xl h-32 resize-none focus:ring-2 focus:ring-brand-accent focus:outline-none"
                  placeholder="What would you like to change?"
               />
             </div>
          </div>

          <div className="mt-6 space-y-3">
            <Button 
              onClick={handleEdit} 
              disabled={isLoading || !instruction} 
              className="w-full flex items-center gap-2 justify-center"
            >
              <Wand2 size={18} /> Apply Edits
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setCurrentImage(baseImage)}
              className="w-full"
            >
              Reset Original
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
};