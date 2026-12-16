import { ShieldCheck, CreditCard, Headphones, CalendarCheck } from 'lucide-react';

const TRUST_SEALS = [
  {
    icon: CreditCard,
    title: 'Parcelamento facilitado',
    detail: 'Até 24x no boleto programado',
  },
  {
    icon: ShieldCheck,
    title: 'Compra 100% Segura',
    detail: 'Registro Cadastur verificado',
  },
  {
    icon: Headphones,
    title: 'Atendimento 24h',
    detail: 'Suporte em português no exterior',
  },
  {
    icon: CalendarCheck,
    title: 'Planejamento flexível',
    detail: 'Roteiro ajustado ao seu ritmo',
  },
];

export function TrustBar() {
  return (
    <section aria-label="Selos de confiança" className="bg-[#0B2545] text-white py-8 sm:py-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TRUST_SEALS.map((seal) => {
            const Icon = seal.icon;
            return (
              <div key={seal.title} className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-sky-300" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-white tracking-wide">
                    {seal.title}
                  </p>
                  <p className="text-xs text-sky-200/85 mt-0.5">{seal.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
