import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { DESTINATIONS, PACKAGES, type PackageTierId } from '../data/travelData';

interface SimulationModalProps {
  isOpen: boolean;
  initialDestinationId?: string;
  initialPackageId?: PackageTierId;
  initialTravelers?: number;
  onClose: () => void;
  onSubmitted?: (message: string) => void;
}

type PaymentMethod = 'boleto24' | 'cartao12' | 'pix';

export function SimulationModal({
  isOpen,
  initialDestinationId,
  initialPackageId,
  initialTravelers,
  onClose,
  onSubmitted,
}: SimulationModalProps) {
  const [destinationId, setDestinationId] = useState(initialDestinationId || DESTINATIONS[0].id);
  const [packageId, setPackageId] = useState<PackageTierId>(initialPackageId || 'familiar');
  const [travelers, setTravelers] = useState(initialTravelers || 2);
  const [nights, setNights] = useState(6);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('boleto24');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialDestinationId) setDestinationId(initialDestinationId);
  }, [initialDestinationId]);

  useEffect(() => {
    if (initialPackageId) setPackageId(initialPackageId);
  }, [initialPackageId]);

  useEffect(() => {
    if (initialTravelers) setTravelers(initialTravelers);
  }, [initialTravelers]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedDestination =
    DESTINATIONS.find((d) => d.id === destinationId) ?? DESTINATIONS[0];
  const selectedPackage =
    PACKAGES.find((p) => p.id === packageId) ?? PACKAGES[1];

  const nightsFactor = nights / 6;
  const rawTotal =
    selectedDestination.basePricePerPerson *
    selectedPackage.multiplier *
    nightsFactor *
    travelers;

  const totalAmount =
    paymentMethod === 'pix' ? Math.round(rawTotal * 0.92) : Math.round(rawTotal);

  const installmentCount = paymentMethod === 'boleto24' ? 24 : paymentMethod === 'cartao12' ? 12 : 1;
  const installmentValue = Math.round(totalAmount / installmentCount);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Por favor, informe seu nome completo.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Informe um e-mail válido para receber a proposta.');
      return;
    }
    if (trimmedPhone.length < 10) {
      setError('Informe um telefone/WhatsApp com DDD.');
      return;
    }

    setError('');
    setSubmitted(true);
    onSubmitted?.(`Proposta para ${selectedDestination.name} enviada para ${trimmedEmail}.`);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071A33]/70 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sim-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto animate-fade-slide">
        <div className="flex items-center justify-between px-6 py-5 bg-[#0B2545] text-white">
          <div>
            <h2 id="sim-modal-title" className="font-display text-xl font-bold">
              Simule sua Viagem
            </h2>
            <p className="text-xs text-sky-200 mt-0.5">
              Estimativa instantânea sem compromisso
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Fechar simulador"
            className="w-10 h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-sky-50 text-[#0284C7] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl font-bold text-[#0B2545] mb-2">
              Simulação registrada com sucesso
            </h3>
            <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
              Obrigado, <strong>{name}</strong>. Um consultor da Horizonte Azul enviará o roteiro completo para{' '}
              <strong>{selectedDestination.name}</strong> ({selectedPackage.name}) no seu WhatsApp e e-mail{' '}
              <strong>{email}</strong>.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 max-w-sm mx-auto mb-6 text-sm text-slate-700 tabular-nums">
              <div className="flex justify-between py-1">
                <span>Viajantes / Noites:</span>
                <strong>
                  {travelers} {travelers === 1 ? 'pessoa' : 'pessoas'} · {nights} noites
                </strong>
              </div>
              <div className="flex justify-between py-1">
                <span>Condição estimada:</span>
                <strong>
                  {installmentCount === 1
                    ? `À vista R$ ${totalAmount.toLocaleString('pt-BR')}`
                    : `${installmentCount}x de R$ ${installmentValue.toLocaleString('pt-BR')}`}
                </strong>
              </div>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="px-7 py-3 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-full transition-colors cursor-pointer"
            >
              Voltar para a página
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="sim-dest"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Destino desejado
                </label>
                <select
                  id="sim-dest"
                  value={destinationId}
                  onChange={(e) => setDestinationId(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  {DESTINATIONS.map((dest) => (
                    <option key={dest.id} value={dest.id}>
                      {dest.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sim-pkg"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Categoria do pacote
                </label>
                <select
                  id="sim-pkg"
                  value={packageId}
                  onChange={(e) => setPackageId(e.target.value as PackageTierId)}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  {PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="sim-travelers"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Viajantes: <span className="tabular-nums text-[#0284C7]">{travelers}</span>
                </label>
                <input
                  id="sim-travelers"
                  type="range"
                  min={1}
                  max={6}
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                  className="w-full accent-[#0284C7] cursor-pointer"
                />
              </div>

              <div>
                <label
                  htmlFor="sim-nights"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Duração: <span className="tabular-nums text-[#0284C7]">{nights} noites</span>
                </label>
                <input
                  id="sim-nights"
                  type="range"
                  min={4}
                  max={14}
                  value={nights}
                  onChange={(e) => setNights(Number(e.target.value))}
                  className="w-full accent-[#0284C7] cursor-pointer"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-2">
                Forma de pagamento preferida
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { id: 'boleto24' as const, label: 'Boleto em 24x' },
                  { id: 'cartao12' as const, label: 'Cartão em 12x' },
                  { id: 'pix' as const, label: 'PIX (-8% à vista)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                      paymentMethod === opt.id
                        ? 'bg-[#0B2545] text-white border-[#0B2545]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Estimate Box */}
            <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-600">
                  Estimativa total ({travelers} {travelers === 1 ? 'viajante' : 'viajantes'} · {nights} noites)
                </p>
                <p className="font-display text-2xl font-bold text-[#0B2545] tabular-nums mt-0.5">
                  {installmentCount === 1
                    ? `R$ ${totalAmount.toLocaleString('pt-BR')} à vista`
                    : `${installmentCount}x de R$ ${installmentValue.toLocaleString('pt-BR')}`}
                </p>
              </div>
              <p className="text-xs text-slate-500 tabular-nums">
                Total: R$ {totalAmount.toLocaleString('pt-BR')}
              </p>
            </div>

            {/* Contact inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div>
                <label htmlFor="sim-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  Nome completo
                </label>
                <input
                  id="sim-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full h-11 px-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
              <div>
                <label htmlFor="sim-email" className="block text-xs font-semibold text-slate-700 mb-1">
                  E-mail
                </label>
                <input
                  id="sim-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@email.com"
                  className="w-full h-11 px-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
              <div>
                <label htmlFor="sim-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                  WhatsApp
                </label>
                <input
                  id="sim-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(11) 99999-9999"
                  className="w-full h-11 px-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-full transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-7 py-3 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-full shadow-sm transition-colors cursor-pointer"
              >
                Receber Proposta Detalhada
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
