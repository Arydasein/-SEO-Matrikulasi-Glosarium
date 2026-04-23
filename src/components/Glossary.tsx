import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { GLOSSARY_TERMS } from '../constants';
import { Category } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORIES: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'konsep', label: 'Konsep Dasar' },
  { id: 'keyword', label: 'Riset Kata Kunci' },
  { id: 'onpage', label: 'On-Page SEO' },
  { id: 'technical', label: 'Technical SEO' },
  { id: 'offpage', label: 'Off-Page SEO' },
  { id: 'metrik', label: 'Metrik & Analitik' },
];

export default function Glossary() {
  const [activeCat, setActiveCat] = useState<Category | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTerms = useMemo(() => {
    return GLOSSARY_TERMS.filter((t) => {
      const matchCat = activeCat === 'all' || t.cat === activeCat;
      const q = searchQuery.toLowerCase();
      const matchQ =
        !q ||
        t.term.toLowerCase().includes(q) ||
        t.def.toLowerCase().includes(q) ||
        t.analogy.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [activeCat, searchQuery]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-12 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block px-3 py-1 mb-4 text-xs font-medium tracking-wider text-primary uppercase bg-primary/10 border border-primary/20 rounded-full"
        >
          Materi Matrikulasi
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
        >
          Glosarium SEO untuk Pemula
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 max-w-lg mx-auto"
        >
          Pelajari {GLOSSARY_TERMS.length} istilah fundamental SEO lengkap dengan analogi sehari-hari sebelum bootcamp dimulai.
        </motion.p>
      </div>

      <div className="sticky top-0 z-10 bg-[#0f1117]/80 backdrop-blur-md py-4 mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
              <input
                type="text"
                placeholder="Cari istilah..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-900/50 border border-gray-800 rounded-xl focus:outline-none focus:border-primary/50 transition-colors text-sm"
              />
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeCat === cat.id
                    ? 'bg-primary/20 text-primary border border-primary/30'
                    : 'bg-gray-900/50 text-gray-400 border border-gray-800 hover:border-gray-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 text-xs text-gray-500">
          {filteredTerms.length} istilah ditemukan.
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredTerms.map((term) => (
            <motion.div
              layout
              key={term.term}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="group p-5 bg-gray-900/30 border border-gray-800 rounded-2xl hover:border-gray-700 transition-all flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-gray-100 leading-tight group-hover:text-primary transition-colors">
                  {term.term}
                </h3>
                <span className={`flex-shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getCategoryStyles(term.cat)}`}>
                  {term.catLabel}
                </span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                {term.def}
              </p>
              <div className="mt-auto p-3 bg-gray-900/50 rounded-xl border border-gray-800/50 italic text-xs text-gray-400">
                <span className="block not-italic text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-1">
                  Analogi
                </span>
                {term.analogy}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredTerms.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          Tidak ada istilah yang ditemukan. Coba kata kunci lain.
        </div>
      )}
    </div>
  );
}

function getCategoryStyles(cat: Category) {
  switch (cat) {
    case 'konsep': return 'bg-primary/10 text-primary border-primary/20';
    case 'keyword': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
    case 'onpage': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
    case 'technical': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    case 'offpage': return 'bg-coral-500/10 text-coral-400 border-coral-500/20';
    case 'metrik': return 'bg-teal-500/10 text-teal-400 border-teal-500/20';
    default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
  }
}
