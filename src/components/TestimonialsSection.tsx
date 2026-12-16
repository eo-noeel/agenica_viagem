import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/travelData';
import { ScrollReveal } from './ScrollReveal';

export function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const prevTestimonial = () => {
    setStartIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const nextTestimonial = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  useEffect(() => {
    if (!autoPlay || isHovered) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [autoPlay, isHovered]);

  const visibleTestimonials = [
    TESTIMONIALS[startIndex],
    TESTIMONIALS[(startIndex + 1) % TESTIMONIALS.length],
  ];

  return (
    <section
      id="depoimentos"
      className="py-16 sm:py-24 bg-slate-50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#0284C7] mb-2">Avaliações reais</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Depoimentos de quem já viajou com a gente
              </h2>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setAutoPlay((prev) => !prev)}
                aria-label={autoPlay ? 'Pausar rotação dos depoimentos' : 'Reproduzir rotação dos depoimentos'}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 bg-white text-slate-600 hover:text-[#0B2545] hover:bg-sky-50 hover:border-sky-300 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                {autoPlay ? (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={prevTestimonial}
                aria-label="Depoimento anterior"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 bg-white text-[#0B2545] hover:bg-sky-50 hover:border-sky-300 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Próximo depoimento"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 bg-white text-[#0B2545] hover:bg-sky-50 hover:border-sky-300 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div key={startIndex} className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-slide">
          {visibleTestimonials.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-1 mb-4" aria-label={`${item.rating} de 5 estrelas`}>
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  “{item.quote}”
                </p>
              </div>

              <div className="flex items-center gap-4 pt-5 border-t border-slate-100">
                <div
                  aria-hidden="true"
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0B2545] to-[#0284C7] text-white font-display font-bold text-sm flex items-center justify-center shrink-0"
                >
                  {item.initials}
                </div>
                <div>
                  <p className="font-display text-base font-semibold text-[#0B2545]">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {item.city} <span aria-hidden="true">·</span> {item.trip}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination indicators */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {TESTIMONIALS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setStartIndex(idx)}
              aria-label={`Ver depoimento de ${t.name}`}
              className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                idx === startIndex ? 'w-8 bg-[#0284C7]' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
