import React, { useState, useMemo } from 'react';
import { HelpCircle, Search, ChevronDown, ChevronUp, ThumbsUp } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portalExtras';
import { FAQ_HELPFUL_STORAGE_KEY, loadJson, saveJson } from '../data/itsmData';

export const FaqPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [helpful, setHelpful] = useState<Record<string, { count: number; voted: boolean }>>(() =>
    loadJson(FAQ_HELPFUL_STORAGE_KEY, {})
  );

  const markHelpful = (question: string) => {
    const prev = helpful[question] || { count: 0, voted: false };
    if (prev.voted) return;
    const next = { ...helpful, [question]: { count: prev.count + 1, voted: true } };
    setHelpful(next);
    saveJson(FAQ_HELPFUL_STORAGE_KEY, next);
  };

  const categories = ['Semua', ...Array.from(new Set(FAQ_ITEMS.map((item) => item.category)))];

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return FAQ_ITEMS.filter((item) => {
      const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="space-y-8">
      <div>
        <span className="font-mono text-xs font-semibold text-[#2563EB]">
          Pusat Bantuan &amp; Pertanyaan Umum
        </span>
        <h1 className="font-display text-3xl font-bold text-[#0B1F3A] mt-1">
          Frequently Asked Questions (FAQ)
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Jawaban cepat seputar pengajuan layanan, fasilitas komputer, perangkat lunak, keamanan, dan SLA Laboratorium F4112.
        </p>
      </div>

      {/* Filter & Pencarian */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari pertanyaan (backup, SLA, VM...)"
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#0B1F3A] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Daftar Accordion FAQ */}
      <div className="space-y-3">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <HelpCircle className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-semibold text-[#2563EB] block">
                      {item.category}
                    </span>
                    <h2 className="font-display text-sm sm:text-base font-bold text-[#0B1F3A]">
                      {item.question}
                    </h2>
                  </div>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-6 pb-5 pt-2 pl-14 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50 space-y-3">
                  <p>{item.answer}</p>
                  <div className="flex items-center gap-3">
                    {helpful[item.question]?.voted ? (
                      <span className="text-xs font-semibold text-[#16A34A]">
                        Terima kasih atas masukannya ({helpful[item.question].count} terbantu)
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => markHelpful(item.question)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700"
                      >
                        <ThumbsUp className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>Ini membantu</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-3">
            <p className="text-sm text-slate-500">
              Tidak ditemukan pertanyaan yang cocok dengan pencarian Anda.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Semua');
              }}
              className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B1F3A]"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
