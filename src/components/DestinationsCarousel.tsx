import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight, Heart } from 'lucide-react';
import { DESTINATIONS } from '../data/travelData';
import { SafeImage } from './SafeImage';
import { ScrollReveal } from './ScrollReveal';

interface DestinationsCarouselProps {
  onSelectDestination: (destinationId: string) => void;
  onNotify?: (message: string) => void;
}

type RegionFilter = 'all' | 'brasil' | 'internacional' | 'favoritos';

export function DestinationsCarousel({
  onSelectDestination,
  onNotify,
}: DestinationsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [poppingId, setPoppingId] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const filteredDestinations = DESTINATIONS.filter((dest) => {
    if (regionFilter === 'brasil') return dest.id === 'noronha';
    if (regionFilter === 'internacional') return dest.id !== 'noronha';
    if (regionFilter === 'favoritos') return favorites.includes(dest.id);
    return true;
  });

  const handleFilterChange = (nextFilter: RegionFilter) => {
    setRegionFilter(nextFilter);
    setActiveIndex(0);
  };

  const handleToggleFavorite = (destId: string, destName: string) => {
    const isSaved = favorites.includes(destId);
    setFavorites((prev) =>
      isSaved ? prev.filter((id) => id !== destId) : [...prev, destId]
    );
    setPoppingId(destId);
    window.setTimeout(() => setPoppingId(null), 300);
    onNotify?.(
      isSaved
        ? `${destName} removido dos seus destinos salvos.`
        : `${destName} salvo nos seus favoritos.`
    );
  };

  const handleStep = (direction: 'prev' | 'next') => {
    if (filteredDestinations.length === 0) return;
    const nextIndex =
      direction === 'next'
        ? (activeIndex + 1) % filteredDestinations.length
        : (activeIndex - 1 + filteredDestinations.length) % filteredDestinations.length;
    setActiveIndex(nextIndex);

    if (trackRef.current) {
      const cardEl = trackRef.current.children[nextIndex] as HTMLElement | undefined;
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  };

  return (
    <section id="destinos" className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#0284C7] mb-2">Roteiros selecionados</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Visite todos esses destinos com a gente
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4 shrink-0">
              {/* Interactive Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filtrar destinos"
                className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl"
              >
                {[
                  { id: 'all' as const, label: 'Todos' },
                  { id: 'brasil' as const, label: 'Brasil' },
                  { id: 'internacional' as const, label: 'Exterior' },
                  {
                    id: 'favoritos' as const,
                    label: favorites.length > 0 ? `Salvos (${favorites.length})` : 'Salvos',
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={regionFilter === tab.id}
                    onClick={() => handleFilterChange(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer ${
                      regionFilter === tab.id
                        ? 'bg-white text-[#0B2545] shadow-sm'
                        : 'text-slate-600 hover:text-[#0B2545]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleStep('prev')}
                  aria-label="Destino anterior"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 bg-white text-[#0B2545] hover:bg-sky-50 hover:border-sky-300 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep('next')}
                  aria-label="Próximo destino"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-slate-200 bg-white text-[#0B2545] hover:bg-sky-50 hover:border-sky-300 active:scale-95 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {filteredDestinations.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-10 text-center animate-fade-slide">
            <p className="font-display text-lg font-semibold text-[#0B2545] mb-2">
              Nenhum destino salvo ainda
            </p>
            <p className="text-sm text-slate-600 mb-5">
              Clique no ícone de coração em qualquer destino para montar sua lista de viagem favorita.
            </p>
            <button
              type="button"
              onClick={() => handleFilterChange('all')}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-full transition-colors cursor-pointer"
            >
              Ver todos os destinos
            </button>
          </div>
        ) : (
          <div
            ref={trackRef}
            className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0"
          >
            {filteredDestinations.map((dest, idx) => {
              const isActive = idx === activeIndex;
              const isFav = favorites.includes(dest.id);
              const monthlyEstimate = Math.round(dest.basePricePerPerson / 24);
              return (
                <article
                  key={dest.id}
                  className={`group snap-center shrink-0 w-[85%] sm:w-[70%] md:w-auto flex flex-col bg-white rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1.5 border animate-fade-slide ${
                    isActive
                      ? 'border-sky-400 shadow-lg shadow-sky-950/8'
                      : 'border-slate-200/80 shadow-sm hover:shadow-lg hover:border-sky-200'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <SafeImage
                      src={dest.image}
                      alt={dest.imageAlt}
                      fallbackLabel={dest.name}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                    <button
                      type="button"
                      onClick={() => handleToggleFavorite(dest.id, dest.name)}
                      aria-pressed={isFav}
                      aria-label={isFav ? `Remover ${dest.name} dos salvos` : `Salvar ${dest.name}`}
                      className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer shadow-sm ${
                        isFav
                          ? 'bg-[#0284C7] text-white'
                          : 'bg-white/90 text-slate-700 hover:bg-white hover:text-[#0284C7]'
                      } ${poppingId === dest.id ? 'animate-pop' : ''}`}
                    >
                      <Heart
                        className={`w-4 h-4 ${isFav ? 'fill-white' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-2">
                      <span>{dest.region}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{dest.duration}</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#0B2545] mb-2">
                      {dest.name}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                      {dest.description}
                    </p>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                      <div>
                        <span className="block text-xs text-slate-500">Parcelas a partir de</span>
                        <span className="font-display text-base font-bold text-[#0B2545] tabular-nums">
                          24x de R$ {monthlyEstimate.toLocaleString('pt-BR')}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveIndex(idx);
                          onSelectDestination(dest.id);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0284C7] bg-sky-50 hover:bg-[#0284C7] hover:text-white rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                      >
                        <span>Simular</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Indicator buttons for quick jump */}
        {filteredDestinations.length > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6 md:hidden">
            {filteredDestinations.map((dest, idx) => (
              <button
                key={dest.id}
                type="button"
                aria-label={`Selecionar ${dest.name}`}
                onClick={() => {
                  setActiveIndex(idx);
                  const cardEl = trackRef.current?.children[idx] as HTMLElement | undefined;
                  cardEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                }}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-7 bg-[#0284C7]' : 'w-2.5 bg-slate-300'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
