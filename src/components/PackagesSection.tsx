import { useState } from 'react';
import { Check, Compass, Crown, Users } from 'lucide-react';
import { PACKAGES, type PackageTierId } from '../data/travelData';
import { ScrollReveal } from './ScrollReveal';

interface PackagesSectionProps {
  onSelectPackage: (packageId: PackageTierId, travelersCount?: number) => void;
}

type PaymentPreview = 'boleto24' | 'cartao12' | 'pix';

const PACKAGE_ICONS = {
  economico: Compass,
  familiar: Users,
  premium: Crown,
} as const;

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  const [travelers, setTravelers] = useState<number>(2);
  const [paymentPreview, setPaymentPreview] = useState<PaymentPreview>('boleto24');

  return (
    <section id="pacotes" className="py-16 sm:py-24 bg-slate-50">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#0284C7] mb-2">Opções para cada perfil</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight mb-3"
                style={{ textWrap: 'balance' }}
              >
                Conheça nossos pacotes
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Simule abaixo a quantidade de viajantes e a forma de pagamento para comparar os valores estimados.
              </p>
            </div>

            {/* Interactive Pricing Controls */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div
                role="group"
                aria-label="Quantidade de viajantes"
                className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl shadow-xs"
              >
                {[1, 2, 4].map((count) => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setTravelers(count)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer tabular-nums ${
                      travelers === count
                        ? 'bg-[#0B2545] text-white'
                        : 'text-slate-600 hover:text-[#0B2545]'
                    }`}
                  >
                    {count === 1 ? '1 Viajante' : `${count} Viajantes`}
                  </button>
                ))}
              </div>

              <div
                role="group"
                aria-label="Forma de pagamento"
                className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl shadow-xs"
              >
                {[
                  { id: 'boleto24' as const, label: 'Boleto 24x' },
                  { id: 'cartao12' as const, label: 'Cartão 12x' },
                  { id: 'pix' as const, label: 'PIX (-8%)' },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setPaymentPreview(mode.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      paymentPreview === mode.id
                        ? 'bg-[#0284C7] text-white'
                        : 'text-slate-600 hover:text-[#0B2545]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PACKAGES.map((pkg, idx) => {
            const Icon = PACKAGE_ICONS[pkg.id];
            const isHighlighted = Boolean(pkg.highlighted);

            const baseTotal = pkg.monthlyFrom * pkg.installments * travelers;
            const finalTotal = paymentPreview === 'pix' ? Math.round(baseTotal * 0.92) : baseTotal;
            const installments =
              paymentPreview === 'boleto24' ? 24 : paymentPreview === 'cartao12' ? 12 : 1;
            const perInstallment = Math.round(finalTotal / installments);

            return (
              <ScrollReveal key={pkg.id} delayMs={idx * 70} className="flex">
                <article
                  className={`w-full rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 ${
                    isHighlighted
                      ? 'bg-[#0B2545] text-white shadow-lg hover:shadow-2xl shadow-sky-950/15'
                      : 'bg-white text-slate-900 border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-sky-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          isHighlighted ? 'bg-sky-500/20 text-sky-300' : 'bg-sky-50 text-[#0284C7]'
                        }`}
                      >
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          isHighlighted ? 'text-sky-200' : 'text-slate-500'
                        }`}
                      >
                        {pkg.subtitle}
                      </span>
                    </div>

                    <h3
                      className={`font-display text-2xl font-bold mb-2 ${
                        isHighlighted ? 'text-white' : 'text-[#0B2545]'
                      }`}
                    >
                      {pkg.name}
                    </h3>

                    <p
                      className={`text-sm leading-relaxed mb-6 ${
                        isHighlighted ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      {pkg.description}
                    </p>

                    <div
                      key={`${travelers}-${paymentPreview}`}
                      className={`py-4 mb-6 border-y animate-fade-slide ${
                        isHighlighted ? 'border-white/15' : 'border-slate-100'
                      }`}
                    >
                      <span
                        className={`block text-xs mb-1 ${
                          isHighlighted ? 'text-sky-200' : 'text-slate-500'
                        }`}
                      >
                        Estimativa para {travelers} {travelers === 1 ? 'viajante' : 'viajantes'}
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span
                          className={`font-display text-2xl sm:text-3xl font-bold tabular-nums ${
                            isHighlighted ? 'text-white' : 'text-[#0B2545]'
                          }`}
                        >
                          {installments === 1
                            ? `R$ ${finalTotal.toLocaleString('pt-BR')}`
                            : `${installments}x R$ ${perInstallment.toLocaleString('pt-BR')}`}
                        </span>
                        <span
                          className={`text-xs ${
                            isHighlighted ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {installments === 1 ? 'à vista' : 'total grupo'}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check
                            className={`w-4 h-4 mt-0.5 shrink-0 ${
                              isHighlighted ? 'text-sky-300' : 'text-[#0284C7]'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={`text-sm leading-snug ${
                              isHighlighted ? 'text-slate-100' : 'text-slate-700'
                            }`}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.id, travelers)}
                    className={`w-full py-3.5 px-6 rounded-full text-sm font-semibold transition-all duration-150 active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isHighlighted
                        ? 'bg-[#0EA5E9] hover:bg-[#38BDF8] text-[#071A33] focus-visible:outline-white'
                        : 'bg-[#0B2545] hover:bg-[#133C73] text-white focus-visible:outline-[#0B2545]'
                    }`}
                  >
                    Saiba Mais
                  </button>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
