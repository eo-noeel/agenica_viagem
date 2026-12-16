import { CalendarRange, LockKeyhole, MessageSquareHeart, PiggyBank } from 'lucide-react';
import { ADVANTAGES } from '../data/travelData';
import { ScrollReveal } from './ScrollReveal';

const ADVANTAGE_ICONS = {
  flexibilidade: CalendarRange,
  seguranca: LockKeyhole,
  suporte: MessageSquareHeart,
  economia: PiggyBank,
} as const;

export function AdvantagesGrid() {
  return (
    <section className="py-14 sm:py-20 bg-sky-50/70 border-y border-sky-100">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADVANTAGES.map((adv) => {
              const Icon = ADVANTAGE_ICONS[adv.id as keyof typeof ADVANTAGE_ICONS] ?? CalendarRange;
              return (
                <div
                  key={adv.id}
                  className="bg-white border border-sky-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-sky-50 text-[#0284C7] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B2545] mb-2">
                    {adv.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{adv.description}</p>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
