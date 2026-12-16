import { ArrowRight } from 'lucide-react';
import { HERO_BEACH_IMAGE } from '../data/travelData';
import { SafeImage } from './SafeImage';
import { ScrollReveal } from './ScrollReveal';

interface CtaBannerProps {
  onOpenSimulator: () => void;
}

export function CtaBanner({ onOpenSimulator }: CtaBannerProps) {
  return (
    <section className="relative py-20 sm:py-24 overflow-hidden bg-[#0B2545]">
      <div className="absolute inset-0">
        <SafeImage
          src={HERO_BEACH_IMAGE}
          alt="Horizonte oceânico azul cristalino ao entardecer"
          className="w-full h-full object-cover object-bottom"
          fallbackLabel="Horizonte Azul Viagens"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#071A33]/80 backdrop-blur-[1px]"
        />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <p className="text-sm font-medium text-sky-200 mb-3">
            Planejamento sem comprometer o limite do cartão
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight max-w-3xl mx-auto mb-6"
            style={{ textWrap: 'balance' }}
          >
            O próximo destino da sua vida cabe no seu planejamento mensal
          </h2>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto mb-8 leading-relaxed">
            Receba uma proposta detalhada com datas flexíveis, voos selecionados e simulação no boleto em menos de dois minutos.
          </p>
          <button
            type="button"
            onClick={onOpenSimulator}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-semibold text-[#071A33] bg-[#38BDF8] hover:bg-[#7DD3FC] active:scale-[0.98] rounded-full shadow-lg transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Simular Minha Viagem</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}
