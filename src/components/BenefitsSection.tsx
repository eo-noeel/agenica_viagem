import { Check, ArrowRight } from 'lucide-react';
import { BENEFITS_IMAGE, BENEFITS_LIST } from '../data/travelData';
import { SafeImage } from './SafeImage';
import { ScrollReveal } from './ScrollReveal';

interface BenefitsSectionProps {
  onOpenSimulator: () => void;
}

export function BenefitsSection({ onOpenSimulator }: BenefitsSectionProps) {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <ScrollReveal className="lg:col-span-6">
            <div className="h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm bg-slate-100">
              <SafeImage
                src={BENEFITS_IMAGE}
                alt="Casal brasileiro sorrindo enquanto caminha por passarela de madeira à beira-mar"
                fallbackLabel="Viajantes aproveitando o litoral"
                className="w-full h-full object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#0284C7] mb-2">Tranquilidade em cada etapa</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Viajar bem começa com um pagamento que cabe no seu mês
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-8">
              Organizamos passagens, hospedagem e assistência para que sua única preocupação seja aproveitar cada passeio ao lado de quem importa.
            </p>

            <ul className="space-y-4 mb-8">
              {BENEFITS_LIST.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3.5">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-sky-100 text-[#0284C7] flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span className="text-sm sm:text-base text-slate-700 font-medium leading-snug">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>

            <div>
              <button
                type="button"
                onClick={onOpenSimulator}
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#133C73] rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2545]"
              >
                <span>Fazer uma simulação gratuita</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
