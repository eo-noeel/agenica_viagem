import { useState } from 'react';
import { ArrowRight, Minus, Plus, Users, MapPin } from 'lucide-react';
import { DESTINATIONS, HERO_BEACH_IMAGE } from '../data/travelData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onOpenSimulator: (destinationId?: string, travelers?: number) => void;
}

export function HeroSection({ onOpenSimulator }: HeroSectionProps) {
  const [quickDestId, setQuickDestId] = useState(DESTINATIONS[0].id);
  const [quickTravelers, setQuickTravelers] = useState(2);

  const selectedDest = DESTINATIONS.find((d) => d.id === quickDestId) ?? DESTINATIONS[0];
  const monthlyEstimate = Math.round((selectedDest.basePricePerPerson * quickTravelers) / 24);

  return (
    <section
      id="inicio"
      className="relative min-h-[640px] lg:min-h-[720px] flex items-center pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden bg-[#0B2545]"
    >
      {/* Background Photograph with subtle Ken Burns motion */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="w-full h-full animate-hero-bg">
          <SafeImage
            src={HERO_BEACH_IMAGE}
            alt="Praia paradisíaca com mar azul-turquesa cristalino, areia branca e coqueiros ao amanhecer"
            className="w-full h-full object-cover object-center"
            fallbackLabel="Praia paradisíaca Horizonte Azul"
          />
        </div>
        {/* Measured navy gradient scrim for >= 4.5:1 contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071A33]/92 via-[#0B2545]/78 to-[#0B2545]/40"
        />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <p
            className="text-sm font-medium text-sky-200 tracking-wide mb-4 animate-fade-slide"
            style={{ animationDelay: '40ms' }}
          >
            Horizonte Azul Viagens · Parcelamento facilitado
          </p>

          <h1
            className="font-display font-bold text-white tracking-tight leading-[1.12] mb-6 animate-fade-slide"
            style={{
              fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)',
              textWrap: 'balance',
              animationDelay: '110ms',
            }}
          >
            Viaje para o destino dos seus sonhos sem preocupações financeiras
          </h1>

          <p
            className="text-base sm:text-lg text-slate-100/95 leading-relaxed max-w-xl mb-8 animate-fade-slide"
            style={{ animationDelay: '180ms' }}
          >
            Parcele sua viagem no boleto programado em até 24 vezes ou no cartão sem comprometer o orçamento, com roteiros sob medida e suporte 24 horas do planejamento ao retorno.
          </p>

          <div
            className="flex flex-wrap items-center gap-4 mb-10 animate-fade-slide"
            style={{ animationDelay: '240ms' }}
          >
            <button
              type="button"
              onClick={() => onOpenSimulator(quickDestId, quickTravelers)}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-semibold text-white bg-[#0284C7] hover:bg-[#0EA5E9] active:scale-[0.98] rounded-full shadow-lg shadow-sky-950/30 transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Simule Agora</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>

            <a
              href="#destinos"
              className="inline-flex items-center justify-center px-6 py-4 text-sm font-semibold text-white/95 hover:text-white border border-white/35 hover:border-white/75 rounded-full transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Ver destinos disponíveis
            </a>
          </div>
        </div>

        {/* Interactive Quick Trip Planner Bar */}
        <div
          className="bg-white/95 backdrop-blur-md border border-white/80 rounded-2xl p-4 sm:p-5 shadow-2xl shadow-sky-950/25 max-w-4xl animate-fade-slide"
          style={{ animationDelay: '300ms' }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-4">
              <label
                htmlFor="hero-dest-select"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-1"
              >
                <MapPin className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                <span>Escolha o destino</span>
              </label>
              <select
                id="hero-dest-select"
                value={quickDestId}
                onChange={(e) => setQuickDestId(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-[#0B2545] focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
              >
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.duration})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-1">
                <Users className="w-3.5 h-3.5 text-[#0284C7]" aria-hidden="true" />
                <span>Viajantes</span>
              </span>
              <div className="flex items-center justify-between h-10 px-2 rounded-xl border border-slate-200 bg-slate-50">
                <button
                  type="button"
                  onClick={() => setQuickTravelers((v) => Math.max(1, v - 1))}
                  aria-label="Diminuir viajantes"
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-[#0B2545] hover:bg-white transition-colors cursor-pointer disabled:opacity-40"
                  disabled={quickTravelers <= 1}
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="text-sm font-semibold text-[#0B2545] tabular-nums">
                  {quickTravelers} {quickTravelers === 1 ? 'pessoa' : 'pessoas'}
                </span>
                <button
                  type="button"
                  onClick={() => setQuickTravelers((v) => Math.min(6, v + 1))}
                  aria-label="Aumentar viajantes"
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-[#0B2545] hover:bg-white transition-colors cursor-pointer disabled:opacity-40"
                  disabled={quickTravelers >= 6}
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="md:col-span-3 md:pl-2">
              <span className="block text-xs font-semibold text-slate-500 mb-0.5">
                Parcela estimada (24x)
              </span>
              <p className="font-display text-lg font-bold text-[#0B2545] tabular-nums">
                R$ {monthlyEstimate.toLocaleString('pt-BR')}
                <span className="text-xs font-normal text-slate-500">/mês</span>
              </p>
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="button"
                onClick={() => onOpenSimulator(quickDestId, quickTravelers)}
                className="w-full py-2.5 px-4 text-xs sm:text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#133C73] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                Personalizar
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
