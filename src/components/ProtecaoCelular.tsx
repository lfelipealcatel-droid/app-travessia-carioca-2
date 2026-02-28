import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Smartphone, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight, 
  Clock, 
  MapPin, 
  Star, 
  Zap, 
  History, 
  QrCode,
  AlertCircle,
  Wrench,
  Battery,
  Layers,
  Wallet,
  Smartphone as PhoneIcon
} from 'lucide-react';
import { useApp } from '../AppContext';
import { 
  PROTECTION_PLANS, 
  PARTNER_STORES, 
  cn 
} from '../lib/utils';
import confetti from 'canvas-confetti';

interface ProtecaoCelularProps {
  onClose: () => void;
}

type View = 'landing' | 'plans' | 'active-plan' | 'history' | 'generate-voucher';

const ProtecaoCelular: React.FC<ProtecaoCelularProps> = ({ onClose }) => {
  const { user, protectionSubscription, benefitUsage, subscribeToProtection, useProtectionBenefit, payWithBalance } = useApp();
  const [view, setView] = useState<View>(protectionSubscription ? 'active-plan' : 'landing');
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [selectedBenefit, setSelectedBenefit] = useState<string | null>(null);

  const activePlan = PROTECTION_PLANS.find(p => p.id === protectionSubscription?.planId);

  const handleSubscribe = (planId: string) => {
    const plan = PROTECTION_PLANS.find(p => p.id === planId);
    if (plan) {
      const success = payWithBalance(plan.price, `Assinatura: ${plan.name}`);
      
      if (!success) {
        alert('Saldo insuficiente na carteira. Adicione saldo para assinar o plano.');
        return;
      }

      subscribeToProtection(planId);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      });
      setView('active-plan');
    }
  };

  const handleUseBenefit = (benefitName: string) => {
    setSelectedBenefit(benefitName);
    setView('generate-voucher');
  };

  const confirmBenefitUsage = (storeName: string) => {
    if (selectedBenefit) {
      useProtectionBenefit(selectedBenefit, storeName);
      setView('active-plan');
      setSelectedBenefit(null);
    }
  };

  return (
    <div className="fixed inset-0 z-[150] bg-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex items-center gap-4 bg-white sticky top-0 z-10">
        <button onClick={() => {
          if (view === 'landing' || view === 'active-plan') onClose();
          else if (view === 'plans') setView('landing');
          else if (view === 'history') setView('active-plan');
          else if (view === 'generate-voucher') setView('active-plan');
        }} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-black text-gray-900">Proteção do Celular</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-8 pb-32">
        {view === 'landing' && (
          <div className="space-y-8">
            {/* Hero */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-800 rounded-[40px] p-8 text-white text-center space-y-4 shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md border border-white/20">
                  <ShieldCheck size={40} className="text-blue-200" />
                </div>
                <h3 className="text-3xl font-black">Seu celular sempre novo</h3>
                <p className="text-blue-100">Planos de assistência e proteção para o seu dia a dia no terminal.</p>
              </div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
            </div>

            {/* Services Covered */}
            <div className="space-y-4">
              <h4 className="font-bold text-gray-900 text-lg">O que cobrimos?</h4>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Layers, label: 'Películas', desc: 'Troca e aplicação' },
                  { icon: PhoneIcon, label: 'Capinhas', desc: 'Proteção extra' },
                  { icon: Wrench, label: 'Telas', desc: 'Reparo de display' },
                  { icon: Battery, label: 'Baterias', desc: 'Troca técnica' },
                ].map((service, i) => (
                  <div key={i} className="bg-gray-50 p-4 rounded-3xl border border-gray-100 space-y-2">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                      <service.icon size={20} />
                    </div>
                    <p className="font-bold text-gray-900 text-sm">{service.label}</p>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">{service.desc}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Zap, label: 'Conector', desc: 'Carga e dados' },
                  { icon: ShieldCheck, label: 'Limpeza', desc: 'Técnica interna' },
                ].map((service, i) => (
                  <div key={i} className="bg-gray-50 p-4 rounded-3xl border border-gray-100 space-y-2">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                      <service.icon size={20} />
                    </div>
                    <p className="font-bold text-gray-900 text-sm">{service.label}</p>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Why choose us */}
            <div className="bg-blue-50 p-6 rounded-[32px] border border-blue-100 space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-blue-600" size={24} />
                <h4 className="font-bold text-gray-900">Benefícios Reais</h4>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Não é um seguro burocrático. É um plano de assistência direta em lojas credenciadas próximas aos terminais que você já frequenta.
              </p>
            </div>

            <button 
              onClick={() => setView('plans')}
              className="w-full py-5 bg-blue-600 text-white rounded-3xl font-bold text-lg shadow-xl shadow-blue-200 active:scale-95 transition-transform"
            >
              Ver Planos Disponíveis
            </button>
          </div>
        )}

        {view === 'plans' && (
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-gray-900">Escolha seu plano</h3>
            <div className="space-y-4">
              {PROTECTION_PLANS.map(plan => (
                <div 
                  key={plan.id}
                  className={cn(
                    "p-6 rounded-[40px] border-2 transition-all cursor-pointer",
                    selectedPlanId === plan.id ? "border-blue-600 bg-blue-50" : "border-gray-100 bg-white"
                  )}
                  onClick={() => setSelectedPlanId(plan.id)}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-xl font-black text-gray-900">{plan.name}</h4>
                      <p className="text-2xl font-black text-blue-600">R$ {plan.price.toFixed(2)}<span className="text-sm text-gray-400 font-bold">/mês</span></p>
                    </div>
                    {selectedPlanId === plan.id && <CheckCircle2 className="text-blue-600" size={24} />}
                  </div>
                  <ul className="space-y-2">
                    {plan.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {selectedPlanId && (
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                      <Wallet size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-blue-900 text-sm">Saldo Carteira</p>
                      <p className="text-xs text-blue-600">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(user.balance)} disponível</p>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => handleSubscribe(selectedPlanId)}
                  className="w-full py-5 bg-blue-600 text-white rounded-3xl font-bold text-lg shadow-xl shadow-blue-200 active:scale-95 transition-transform"
                >
                  Assinar Agora
                </button>
              </div>
            )}
          </div>
        )}

        {view === 'active-plan' && activePlan && (
          <div className="space-y-8">
            {/* Active Plan Card */}
            <div className={cn("rounded-[40px] p-8 text-white space-y-6 shadow-xl relative overflow-hidden", activePlan.color)}>
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <p className="text-white/60 text-xs font-bold uppercase tracking-widest">Plano Ativo</p>
                  <h3 className="text-3xl font-black mt-1">{activePlan.name}</h3>
                </div>
                <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                  <ShieldCheck size={24} />
                </div>
              </div>
              <div className="relative z-10 flex items-center gap-2 text-sm font-medium">
                <Clock size={16} />
                <span>Assinatura renova em 22 dias</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setView('history')}
                className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center gap-3"
              >
                <div className="w-14 h-14 bg-gray-100 text-gray-600 rounded-2xl flex items-center justify-center">
                  <History size={32} />
                </div>
                <span className="font-bold text-gray-800 text-sm">Histórico</span>
              </button>
              <button className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center gap-3">
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
                  <MapPin size={32} />
                </div>
                <span className="font-bold text-gray-800 text-sm">Lojas</span>
              </button>
            </div>

            {/* Available Benefits */}
            <div className="space-y-4">
              <h4 className="font-bold text-gray-900 text-lg">Seus Benefícios</h4>
              <div className="space-y-3">
                {activePlan.benefits.map((benefit, i) => (
                  <button 
                    key={i}
                    onClick={() => handleUseBenefit(benefit)}
                    className="w-full bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between group active:scale-95 transition-transform"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                        <Zap size={24} />
                      </div>
                      <div className="text-left">
                        <p className="font-bold text-gray-900">{benefit}</p>
                        <p className="text-[10px] text-green-600 font-black uppercase">Disponível</p>
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-600 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === 'history' && (
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-gray-900">Histórico de Uso</h3>
            {benefitUsage.length > 0 ? (
              <div className="space-y-4">
                {benefitUsage.map(usage => (
                  <div key={usage.id} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm space-y-3">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-gray-900">{usage.benefitName}</h4>
                      <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase">Utilizado</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <MapPin size={12} /> {usage.storeName}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Clock size={12} /> {usage.timestamp}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 space-y-4">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
                  <History size={40} />
                </div>
                <p className="text-gray-500 font-medium">Você ainda não utilizou nenhum benefício.</p>
              </div>
            )}
          </div>
        )}

        {view === 'generate-voucher' && selectedBenefit && (
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-xl text-center space-y-6">
              <div className="space-y-2">
                <p className="text-blue-600 font-black uppercase tracking-widest text-xs">Voucher de Benefício</p>
                <h3 className="text-2xl font-black text-gray-900">{selectedBenefit}</h3>
              </div>
              
              <div className="bg-gray-50 p-8 rounded-3xl flex items-center justify-center border-2 border-dashed border-gray-200">
                <QrCode size={200} className="text-gray-800" />
              </div>

              <div className="space-y-4">
                <p className="text-sm font-bold text-gray-700">Escolha a loja para validar:</p>
                <div className="space-y-2">
                  {PARTNER_STORES.map(store => (
                    <button 
                      key={store.id}
                      onClick={() => confirmBenefitUsage(store.name)}
                      className="w-full p-4 bg-white border border-gray-100 rounded-2xl text-left hover:border-blue-600 transition-colors flex justify-between items-center group"
                    >
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{store.name}</p>
                        <p className="text-[10px] text-gray-400">{store.location}</p>
                      </div>
                      <ChevronRight size={16} className="text-gray-300 group-hover:text-blue-600" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3 text-left bg-orange-50 p-4 rounded-2xl border border-orange-100">
                <AlertCircle size={20} className="text-orange-500 shrink-0" />
                <p className="text-[10px] text-orange-700 font-medium leading-relaxed">
                  Apresente este QR Code na loja escolhida. O benefício será validado na hora pelo atendente.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProtecaoCelular;
