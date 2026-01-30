import React, { useState, useRef } from 'react';
import { Camera, Upload, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from './Button';
import { analyzePart } from '../services/geminiService';

export const PartFinder: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [analysis, setAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMimeType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Strip the data:image/xyz;base64, prefix for the API if needed, 
        // but the service takes the raw base64 data, so we'll strip header there or here.
        // Google SDK usually expects just the base64 data payload for inlineData.
        const base64Data = base64String.split(',')[1];
        
        setSelectedImage(base64String); // Keep full string for display
        analyze(base64Data, file.type);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyze = async (base64Data: string, mime: string) => {
    setIsAnalyzing(true);
    setAnalysis('');
    const result = await analyzePart(base64Data, mime);
    setAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="bg-brand-light py-20">
       <div className="max-w-4xl mx-auto px-4">
         <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
            
            {/* Left: Upload */}
            <div className="p-8 md:w-1/2 flex flex-col justify-center border-r border-gray-100">
              <h3 className="text-2xl font-display font-bold mb-2">Part Finder</h3>
              <p className="text-gray-500 mb-6 text-sm">Broken part? Not sure what fits? Upload a photo and Gemini 3 Pro will identify it.</p>
              
              <div 
                className="border-2 border-dashed border-gray-300 rounded-xl h-64 flex flex-col items-center justify-center cursor-pointer hover:border-brand-accent hover:bg-green-50 transition-colors relative"
                onClick={() => fileInputRef.current?.click()}
              >
                {selectedImage ? (
                  <img src={selectedImage} alt="Preview" className="w-full h-full object-contain rounded-lg p-2" />
                ) : (
                  <>
                    <Camera className="text-brand-gray mb-2" size={32} />
                    <span className="text-sm font-medium text-brand-gray">Click to upload photo</span>
                  </>
                )}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleFileChange}
                />
              </div>
            </div>

            {/* Right: Results */}
            <div className="p-8 md:w-1/2 bg-brand-black text-white flex flex-col">
               <div className="flex items-center gap-2 mb-6">
                 <AlertCircle className="text-brand-accent" />
                 <span className="font-semibold tracking-wide uppercase text-xs">AI Analysis Result</span>
               </div>
               
               <div className="flex-1">
                 {isAnalyzing ? (
                   <div className="space-y-3 animate-pulse">
                     <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                     <div className="h-4 bg-gray-700 rounded w-full"></div>
                     <div className="h-4 bg-gray-700 rounded w-5/6"></div>
                   </div>
                 ) : analysis ? (
                   <div className="prose prose-invert prose-sm">
                     <p className="text-gray-300 leading-relaxed">{analysis}</p>
                     <div className="mt-6">
                       <Button variant="primary" size="sm" className="w-full">Search for this part</Button>
                     </div>
                   </div>
                 ) : (
                   <p className="text-gray-500 italic text-center mt-10">Upload an image to see the magic happen.</p>
                 )}
               </div>
            </div>

         </div>
       </div>
    </div>
  );
};