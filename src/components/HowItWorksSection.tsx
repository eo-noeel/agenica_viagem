import { useState } from 'react';
import { Calculator, MapPinned, PlaneTakeoff, Check } from 'lucide-react';
import { HOW_IT_WORKS_IMAGE, HOW_IT_WORKS_STEPS } from '../data/travelData';
import { SafeImage } from './SafeImage';
import { ScrollReveal } from './ScrollReveal';

const STEP_ICONS = [Calculator, MapPinned, PlaneTakeoff];

const STEP_HIGHLIGHTS = [
  'Simulação gratuita em 2 minutos sem consulta ao SPC/Serasa para orçamento inicial.',
  'Comparativo transparente de voos e hotéis com contrato digital antes de qualquer pagamento.',
  'Carteira digital com bilhetes, seguro viagem e canal direto no WhatsApp 24 horas.',
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <ScrollReveal className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#0284C7] mb-2">Passo a passo simples</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight mb-8"
              style={{ textWrap: 'balance' }}
            >
              Como funciona a Horizonte Azul?
            </h2>

            <div className="space-y-3 mb-6">
              {HOW_IT_WORKS_STEPS.map((step, index) => {
                const Icon = STEP_ICONS[index] ?? Calculator;
                const isActive = activeStep === index;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    aria-pressed={isActive}
                    className={`w-full text-left flex items-start gap-4 p-4 rounded-2xl border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600 ${
                      isActive
                        ? 'bg-sky-50/75 border-sky-300 shadow-sm'
                        : 'bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50/60'
                    }`}
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-200 ${
                        isActive ? 'bg-[#0284C7] text-white' : 'bg-[#0B2545] text-sky-300'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0B2545] mb-1">
                        <span className="text-[#0284C7] tabular-nums mr-1.5">{step.number}</span>
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              key={activeStep}
              className="flex items-start gap-3 px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-slate-700 animate-fade-slide"
            >
              <Check className="w-4 h-4 text-[#0284C7] mt-0.5 shrink-0" aria-hidden="true" />
              <span>{STEP_HIGHLIGHTS[activeStep]}</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="lg:col-span-6">
            <div className="h-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm bg-slate-100">
              <SafeImage
                src={HOW_IT_WORKS_IMAGE}
                alt="Viajante sorrindo com mala azul marinho em aeroporto iluminado pronto para embarque"
                fallbackLabel="Embarque tranquilo Horizonte Azul"
                className="w-full h-full object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
