import { Mail, MapPin, Phone, Instagram, Facebook, Youtube } from 'lucide-react';

interface FooterProps {
  onOpenSimulator: () => void;
}

export function Footer({ onOpenSimulator }: FooterProps) {
  return (
    <footer className="bg-[#0B2545] text-slate-200 pt-16 pb-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#inicio"
              className="font-display text-xl font-bold text-white tracking-tight inline-block mb-3"
            >
              Horizonte Azul
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm mb-5">
              Agência especializada em roteiros sob medida com parcelamento facilitado no boleto e suporte humanizado 24 horas para viajar com tranquilidade.
            </p>
            <button
              type="button"
              onClick={onOpenSimulator}
              className="px-5 py-2.5 text-xs font-semibold text-[#071A33] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-full transition-colors cursor-pointer"
            >
              Simular minha viagem
            </button>
          </div>

          {/* Useful Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Links úteis</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#destinos" className="text-slate-300 hover:text-white transition-colors">
                  Destinos
                </a>
              </li>
              <li>
                <a href="#pacotes" className="text-slate-300 hover:text-white transition-colors">
                  Pacotes
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="text-slate-300 hover:text-white transition-colors">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#quem-somos" className="text-slate-300 hover:text-white transition-colors">
                  Quem Somos
                </a>
              </li>
              <li>
                <a href="#faq" className="text-slate-300 hover:text-white transition-colors">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Contato</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">(11) 4003-8290</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
                <span>contato@horizonteazul.com.br</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Av. Paulista, 1471 · Bela Vista, São Paulo - SP</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Redes sociais</h3>
            <div className="flex items-center gap-3">
              <a
                href="#inicio"
                aria-label="Instagram da Horizonte Azul"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-sky-500/30 flex items-center justify-center text-white transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#inicio"
                aria-label="Facebook da Horizonte Azul"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-sky-500/30 flex items-center justify-center text-white transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#inicio"
                aria-label="YouTube da Horizonte Azul"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-sky-500/30 flex items-center justify-center text-white transition-colors"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Horizonte Azul Viagens Ltda. Todos os direitos reservados.</p>
          <p>CNPJ 31.482.910/0001-44 · Cadastur 26.098412.10-8</p>
        </div>
      </div>
    </footer>
  );
}
