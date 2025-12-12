
import { Gradient, Quote } from './types';

export const GRADIENTS: Gradient[] = [
  { from: 'from-indigo-500', via: 'via-purple-500', to: 'to-pink-500', name: 'Cosmic Fusion' },
  { from: 'from-blue-600', via: 'via-cyan-500', to: 'to-green-400', name: 'Ocean Breeze' },
  { from: 'from-orange-500', via: 'via-red-500', to: 'to-yellow-500', name: 'Solar Flare' },
  { from: 'from-slate-900', via: 'via-slate-800', to: 'to-slate-900', name: 'Midnight' },
  { from: 'from-violet-600', via: 'via-fuchsia-500', to: 'to-rose-400', name: 'Berry Sorbet' },
  { from: 'from-emerald-500', via: 'via-teal-600', to: 'to-cyan-700', name: 'Emerald Isle' },
  { from: 'from-amber-400', via: 'via-orange-500', to: 'to-red-600', name: 'Deep Autumn' },
  { from: 'from-purple-800', via: 'via-indigo-900', to: 'to-black', name: 'Eclipse' }
];

export const INITIAL_QUOTE: Quote = {
  text: "The only way to do great work is to love what you do.",
  author: "Steve Jobs",
  category: "Excellence"
};