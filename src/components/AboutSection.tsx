import { useState } from 'react';
import { ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const MILESTONES = [
  {
    year: '2018',
    title: 'Fundação em São Paulo',
    detail: 'Nascemos com o propósito de tornar roteiros nacionais e internacionais acessíveis por meio de planejamento financeiro claro.',
  },
  {
    year: '2021',
    title: 'Expansão para atendimento 24h',
    detail: 'Estruturamos nossa central própria de plantão em português para acompanhar cada viajante em conexões e hospedagens.',
  },
  {
    year: '2026',
    title: 'Mais de 4.200 viajantes embarcados',
    detail: 'Mantemos 98,4% de aprovação pós-viagem e parcerias diretas com mais de 180 hotéis e companhias aéreas.',
  },
];

export function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="quem-somos" className="py-16 sm:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Illustrative travel artwork (mala, praia, horizonte azul) */}
          <ScrollReveal className="lg:col-span-5">
            <div className="rounded-2xl border border-sky-100 bg-gradient-to-b from-sky-50 to-white p-6 sm:p-8 shadow-sm">
              <svg
                viewBox="0 0 420 340"
                className="w-full h-auto"
                role="img"
                aria-label="Ilustração de uma mala azul-marinho pronta para viagem diante de uma praia ensolarada"
              >
                <defs>
                  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#BAE6FD" />
                    <stop offset="100%" stopColor="#E0F2FE" />
                  </linearGradient>
                  <linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0284C7" />
                    <stop offset="100%" stopColor="#0B2545" />
                  </linearGradient>
                  <linearGradient id="sandGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FEF3C7" />
                    <stop offset="100%" stopColor="#FDE68A" />
                  </linearGradient>
                </defs>

                {/* Sky backdrop */}
                <rect x="16" y="16" width="388" height="308" rx="20" fill="url(#skyGrad)" />

                {/* Sun */}
                <circle cx="315" cy="86" r="34" fill="#FDE047" opacity="0.95" />
                <circle cx="315" cy="86" r="46" fill="#FEF08A" opacity="0.35" />

                {/* Distant clouds */}
                <path
                  d="M64 82 C64 72 76 66 86 70 C92 60 110 60 116 70 C126 70 132 78 130 86 L64 86 Z"
                  fill="#FFFFFF"
                  opacity="0.85"
                />
                <path
                  d="M196 64 C196 57 205 52 213 55 C218 47 232 47 237 55 C244 55 249 61 247 67 L196 67 Z"
                  fill="#FFFFFF"
                  opacity="0.75"
                />

                {/* Ocean horizon */}
                <path d="M16 184 L404 184 L404 246 L16 246 Z" fill="url(#seaGrad)" />
                <path
                  d="M28 202 Q90 196 150 202 T280 202 T392 202"
                  fill="none"
                  stroke="#7DD3FC"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.65"
                />
                <path
                  d="M52 220 Q120 214 190 220 T340 220"
                  fill="none"
                  stroke="#BAE6FD"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.45"
                />

                {/* Beach sand */}
                <path d="M16 238 Q180 226 404 244 L404 304 Q404 324 384 324 L36 324 Q16 324 16 304 Z" fill="url(#sandGrad)" />

                {/* Sailboat in distance */}
                <path d="M294 176 L312 176 L306 184 L298 184 Z" fill="#FFFFFF" />
                <path d="M303 148 L303 175 L318 175 Z" fill="#FFFFFF" />
                <path d="M301 154 L301 175 L290 175 Z" fill="#E0F2FE" />

                {/* Palm leaves silhouette on left */}
                <path
                  d="M16 240 Q42 156 54 114"
                  fill="none"
                  stroke="#0F3A68"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path d="M54 114 Q28 96 18 118 Q38 116 54 114 Z" fill="#0B2545" />
                <path d="M54 114 Q76 86 106 102 Q78 110 54 114 Z" fill="#0B2545" />
                <path d="M54 114 Q86 112 108 134 Q78 128 54 114 Z" fill="#133C73" />
                <path d="M54 114 Q36 126 24 148 Q46 134 54 114 Z" fill="#133C73" />

                {/* Navy Suitcase */}
                <g transform="translate(132, 166)">
                  {/* Handle */}
                  <rect x="44" y="-32" width="38" height="36" rx="6" fill="none" stroke="#334155" strokeWidth="5" />
                  {/* Wheels */}
                  <circle cx="26" cy="128" r="8" fill="#0F172A" />
                  <circle cx="100" cy="128" r="8" fill="#0F172A" />
                  {/* Case body */}
                  <rect x="8" y="2" width="110" height="122" rx="16" fill="#0B2545" />
                  <rect x="16" y="10" width="94" height="106" rx="10" fill="#133C73" />
                  {/* Ribs */}
                  <line x1="38" y1="24" x2="38" y2="102" stroke="#0B2545" strokeWidth="4" strokeLinecap="round" />
                  <line x1="63" y1="24" x2="63" y2="102" stroke="#0B2545" strokeWidth="4" strokeLinecap="round" />
                  <line x1="88" y1="24" x2="88" y2="102" stroke="#0B2545" strokeWidth="4" strokeLinecap="round" />
                  {/* Sky-blue luggage tag */}
                  <rect x="74" y="14" width="28" height="18" rx="4" fill="#38BDF8" />
                  <circle cx="80" cy="23" r="2.5" fill="#0B2545" />
                </g>

                {/* Boarding Pass / Passport beside suitcase */}
                <g transform="translate(248, 224) rotate(-8)">
                  <rect x="0" y="0" width="66" height="44" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <rect x="0" y="0" width="66" height="12" rx="4" fill="#0284C7" />
                  <line x1="10" y1="22" x2="42" y2="22" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="10" y1="31" x2="54" y2="31" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
                </g>
              </svg>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="lg:col-span-7">
            <p className="text-sm font-medium text-[#0284C7] mb-2">Quem Somos</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight mb-5"
              style={{ textWrap: 'balance' }}
            >
              Consultoria humana que transforma planos em embarques reais
            </h2>

            <p className="text-base text-slate-600 leading-relaxed mb-4">
              A Horizonte Azul nasceu para resolver duas dores comuns de quem sonha em viajar: a dificuldade de pagar tudo à vista e a insegurança de lidar com imprevistos longe de casa.
            </p>
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              Combinamos negociação direta com hotéis e companhias aéreas, contratos transparentes em reais e uma equipe de consultores experientes que acompanha você desde a escolha do destino até a volta.
            </p>

            <div className="flex flex-wrap items-center gap-6 py-4 px-5 rounded-xl bg-slate-50 border border-slate-200/80 mb-7">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#0B2545]">
                <ShieldCheck className="w-5 h-5 text-[#0284C7] shrink-0" aria-hidden="true" />
                <span>Cadastur 26.098412.10-8</span>
              </div>
              <span className="hidden sm:inline text-slate-300" aria-hidden="true">
                |
              </span>
              <div className="text-sm text-slate-600 tabular-nums">
                <strong className="font-semibold text-[#0B2545]">+4.200</strong> viajantes embarcados desde 2018
              </div>
            </div>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#0B2545] bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              <span>{expanded ? 'Ocultar Nossa História' : 'Conheça Nossa História'}</span>
              {expanded ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {expanded && (
              <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-5">
                {MILESTONES.map((item) => (
                  <div key={item.year} className="bg-slate-50 rounded-xl p-4 border border-slate-200/70">
                    <span className="font-display text-sm font-bold text-[#0284C7] tabular-nums">
                      {item.year}
                    </span>
                    <h3 className="font-display text-base font-semibold text-[#0B2545] mt-1 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
