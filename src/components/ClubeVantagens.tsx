import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Star, Zap, Box, MapPin, CheckCircle2, ChevronRight, Trophy } from 'lucide-react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

interface ClubeVantagensProps {
  onClose: () => void;
}

const ClubeVantagens: React.FC<ClubeVantagensProps> = ({ onClose }) => {
  const { user, subscribeToClub } = useApp();

  const handleSubscribe = () => {
    subscribeToClub();
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const benefits = [
    { icon: Zap, title: '2x Pontos', desc: 'Ganhe o dobro de pontos em todas as missões e check-ins.' },
    { icon: Box, title: 'Caixa Extra', desc: 'Abra uma Caixa da Travessia adicional todos os dias.' },
    { icon: Star, title: 'Combos Exclusivos', desc: 'Acesso a preços especiais nas lojas Fila Zero.' },
    { icon: MapPin, title: 'Última Milha', desc: 'Desconto de 10% em mototáxis e carros no terminal.' },
  ];

  return (
    <div className="fixed inset-0 z-[150] bg-white flex flex-col overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex items-center gap-4 bg-white sticky top-0 z-10">
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-black text-gray-900">Clube Travessia</h2>
      </div>

      <div className="p-6 space-y-8 pb-32">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-800 rounded-[40px] p-8 text-white text-center space-y-4 shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md border border-white/20">
              <Trophy size={40} className="text-yellow-400" />
            </div>
            <h3 className="text-3xl font-black">Seja VIP na sua travessia</h3>
            <p className="text-blue-100">Benefícios exclusivos para quem viaja todo dia.</p>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        </div>

        {/* Benefits List */}
        <div className="space-y-4">
          <h4 className="font-bold text-gray-900 text-lg">Vantagens do Clube</h4>
          <div className="grid grid-cols-1 gap-4">
            {benefits.map((benefit, i) => (
              <div key={i} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
                  <benefit.icon size={24} />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900">{benefit.title}</h5>
                  <p className="text-xs text-gray-500 mt-1">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-gray-50 rounded-[40px] p-8 space-y-6 border border-gray-100">
          <h4 className="font-bold text-gray-900 text-center">Comum vs Assinante</h4>
          <div className="space-y-4">
            {[
              { label: 'Pontos por Check-in', common: '50 pts', club: '100 pts' },
              { label: 'Caixas Diárias', common: '1 caixa', club: '2 caixas' },
              { label: 'Taxa Fila Zero', common: 'R$ 1,50', club: 'GRÁTIS' },
              { label: 'Sorteios Mensais', common: 'Não', club: 'Sim' },
            ].map((row, i) => (
              <div key={i} className="flex justify-between items-center text-sm py-2 border-b border-gray-200 last:border-0">
                <span className="text-gray-500 font-medium">{row.label}</span>
                <div className="flex gap-4">
                  <span className="text-gray-400">{row.common}</span>
                  <span className="text-blue-600 font-black">{row.club}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subscription Card */}
        {!user.isClubMember ? (
          <div className="bg-white p-8 rounded-[40px] border-2 border-blue-600 shadow-2xl space-y-6 text-center">
            <div>
              <p className="text-blue-600 font-black uppercase tracking-widest text-xs mb-1">Plano Mensal</p>
              <h3 className="text-4xl font-black text-gray-900">R$ 9,90<span className="text-lg text-gray-400 font-bold">/mês</span></h3>
            </div>
            <ul className="text-left space-y-3">
              <li className="flex items-center gap-3 text-sm font-medium text-gray-700">
                <CheckCircle2 size={18} className="text-green-500" /> Cancele a qualquer momento
              </li>
              <li className="flex items-center gap-3 text-sm font-medium text-gray-700">
                <CheckCircle2 size={18} className="text-green-500" /> Ativação imediata
              </li>
            </ul>
            <button 
              onClick={handleSubscribe}
              className="w-full py-5 bg-blue-600 text-white rounded-3xl font-bold text-lg shadow-xl shadow-blue-200 active:scale-95 transition-transform"
            >
              Assinar Agora
            </button>
          </div>
        ) : (
          <div className="bg-green-50 p-8 rounded-[40px] border-2 border-green-200 text-center space-y-4">
            <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle2 size={32} />
            </div>
            <h3 className="text-2xl font-black text-green-900">Assinatura Ativa!</h3>
            <p className="text-green-700 text-sm">Você já está aproveitando todos os benefícios do Clube Travessia.</p>
            <button 
              onClick={onClose}
              className="w-full py-4 bg-green-600 text-white rounded-2xl font-bold active:scale-95 transition-transform"
            >
              Voltar para o App
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClubeVantagens;
