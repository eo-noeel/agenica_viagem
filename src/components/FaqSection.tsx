import { useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { FAQ_ITEMS } from '../data/travelData';
import { ScrollReveal } from './ScrollReveal';

interface FaqSectionProps {
  onOpenSimulator?: () => void;
}

export function FaqSection({ onOpenSimulator }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredFaq = FAQ_ITEMS.filter(
    (item) =>
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery)
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-slate-50">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <p className="text-sm font-medium text-[#0284C7] mb-2">Tire suas dúvidas</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight mb-6"
              style={{ textWrap: 'balance' }}
            >
              Perguntas Frequentes
            </h2>

            {/* Interactive FAQ Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Buscar nas perguntas frequentes"
                placeholder="Buscar dúvida (ex: boleto, visto, taxas)..."
                className="w-full h-11 pl-11 pr-10 rounded-full border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>

        {filteredFaq.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center animate-fade-slide">
            <p className="font-display text-lg font-semibold text-[#0B2545] mb-2">
              Nenhuma resposta encontrada para “{searchQuery}”
            </p>
            <p className="text-sm text-slate-600 mb-5">
              Você pode limpar o filtro ou falar diretamente com um de nossos consultores no simulador.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-5 py-2.5 text-sm font-semibold text-[#0B2545] bg-slate-100 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
              >
                Limpar busca
              </button>
              {onOpenSimulator && (
                <button
                  type="button"
                  onClick={onOpenSimulator}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-full transition-colors cursor-pointer"
                >
                  Falar com consultor
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFaq.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`bg-white border rounded-2xl overflow-hidden transition-all duration-200 ${
                    isOpen
                      ? 'border-sky-300 shadow-md shadow-sky-950/5'
                      : 'border-slate-200/90 shadow-sm hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    id={`faq-trigger-${item.id}`}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-600"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-[#0B2545]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0284C7] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${item.id}`}
                      className="px-6 pb-5 pt-2 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 animate-fade-slide"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
