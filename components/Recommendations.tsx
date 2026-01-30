import React, { useEffect, useState } from 'react';
import { Sparkles, Star } from 'lucide-react';
import { Product, RecommendedProduct } from '../types';
import { getPersonalizedRecommendations } from '../services/geminiService';
import { Button } from './Button';

interface RecommendationsProps {
    products: Product[];
}

export const Recommendations: React.FC<RecommendationsProps> = ({ products }) => {
    const [recommendations, setRecommendations] = useState<RecommendedProduct[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Simulation: In a real app, this comes from a database or local storage.
    const userHistory = "User viewed 'Carbon Fork Gen2'. User previously purchased 'Road Helmet'. User searched for 'Lightweight mountain bikes'.";

    useEffect(() => {
        let mounted = true;
        const fetchRecs = async () => {
            const results = await getPersonalizedRecommendations(userHistory, products);
            if (mounted) {
                setRecommendations(results);
                setIsLoading(false);
            }
        };
        fetchRecs();
        return () => { mounted = false; };
    }, [products]);

    if (!isLoading && recommendations.length === 0) return null;

    return (
        <section className="py-12 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="text-brand-accent fill-brand-accent" size={20} />
                    <h2 className="text-2xl font-display font-bold">Recommended For You</h2>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="h-64 bg-gray-50 rounded-xl animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {recommendations.map(product => (
                            <div key={product.id} className="flex bg-white rounded-xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition-shadow">
                                <img src={product.image} alt={product.name} className="w-24 h-24 object-cover rounded-lg bg-gray-50 mix-blend-multiply" />
                                <div className="ml-4 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-semibold text-brand-black">{product.name}</h3>
                                        <div className="flex items-center text-xs font-bold text-brand-black bg-gray-100 px-1.5 py-0.5 rounded">
                                            <Star size={10} className="fill-brand-black mr-1" /> {product.rating}
                                        </div>
                                    </div>
                                    <p className="text-xs text-brand-accent font-medium mt-1 mb-2">
                                        Why: {product.matchReason}
                                    </p>
                                    <div className="mt-auto flex justify-between items-center">
                                        <span className="font-bold text-gray-900">${product.price}</span>
                                        <Button size="sm" variant="outline" className="text-xs px-3 py-1 h-8">View</Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};