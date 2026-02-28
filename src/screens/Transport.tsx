import React, { useState, useEffect } from 'react';
import { MapPin, Search, Navigation, Clock, Bike, Bus, Car, ChevronRight, Star, Shield, Zap, X, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

interface TransportProps {
  setActiveTab?: (tab: string) => void;
}

const Transport: React.FC<TransportProps> = ({ setActiveTab }) => {
  const [destination, setDestination] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchStep, setSearchStep] = useState(0);
  const [rideConfirmed, setRideConfirmed] = useState(false);

  const transportOptions = [
    { 
      id: 'moto-express', 
      icon: Bike, 
      label: 'Moto Express', 
      price: 'A partir de R$ 4', 
      wait: '1–2 min', 
      description: 'Moto já posicionada no terminal',
      tag: 'MAIS RÁPIDO',
      color: 'bg-yellow-500', 
      highlight: true 
    },
    { 
      id: 'moto-standard', 
      icon: Bike, 
      label: 'Moto Padrão', 
      price: 'A partir de R$ 4', 
      wait: '3–4 min', 
      description: 'Moto próxima chegando',
      tag: null,
      color: 'bg-gray-800', 
      highlight: false 
    },
    { 
      id: 'moto-priority', 
      icon: Bike, 
      label: 'Moto Prioritária', 
      price: 'A partir de R$ 5', 
      wait: '2–3 min', 
      description: 'Embarque preferencial',
      tag: 'PRIORIDADE',
      color: 'bg-blue-600', 
      highlight: false 
    },
  ];

  const handleRequestRide = (optionId?: string) => {
    setIsSearching(true);
    setSearchStep(0);
  };

  useEffect(() => {
    if (isSearching) {
      const timer = setInterval(() => {
        setSearchStep(prev => {
          if (prev >= 3) {
            clearInterval(timer);
            setTimeout(() => {
              setIsSearching(false);
              setRideConfirmed(true);
              confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#EAB308', '#2563EB', '#10B981']
              });
            }, 1000);
            return prev;
          }
          return prev + 1;
        });
      }, 1500);
      return () => clearInterval(timer);
    }
  }, [isSearching]);

  const searchMessages = [
    "Localizando mototaxistas próximos...",
    "Verificando disponibilidade no terminal...",
    "Aguardando confirmação do condutor...",
    "Motorista encontrado! A caminho..."
  ];

  if (rideConfirmed) {
    return (
      <div className="h-full bg-white flex flex-col items-center justify-center p-8 text-center space-y-6">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600"
        >
          <Zap size={48} fill="currentColor" />
        </motion.div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-gray-900">Corrida Confirmada!</h2>
          <p className="text-gray-500">O motorista <span className="font-bold text-gray-900">Ricardo</span> está a 1 minuto de você.</p>
        </div>
        <div className="w-full bg-gray-50 rounded-3xl p-6 border border-gray-100 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-yellow-500 rounded-2xl flex items-center justify-center text-white">
                <Bike size={24} />
              </div>
              <div className="text-left">
                <p className="text-xs text-gray-400 font-bold uppercase">Placa</p>
                <p className="font-black text-gray-900">ABC-1234</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400 font-bold uppercase">Modelo</p>
              <p className="font-black text-gray-900">Honda CG 160</p>
            </div>
          </div>
        </div>
        <button 
          onClick={() => setRideConfirmed(false)}
          className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold active:scale-95 transition-transform"
        >
          Voltar ao Início
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header with Back Button */}
      <div className="flex items-center gap-4 p-6 bg-white border-b border-gray-100 sticky top-0 z-10">
        <button 
          onClick={() => setActiveTab?.('home')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft size={24} className="text-gray-900" />
        </button>
        <div className="flex-1 text-center pr-10">
          <h3 className="text-xl font-black text-gray-900">Mototáxi</h3>
        </div>
      </div>

      <div className="pb-24 pt-4 px-4 space-y-6 overflow-y-auto flex-1">
        {/* Header Content */}
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">Para onde vamos?</h2>
          <p className="text-gray-400 font-medium">Escolha seu destino após o desembarque.</p>
        </div>

      {/* Search Bar */}
      <div className="relative group">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-colors">
          <Search size={22} />
        </div>
        <input 
          type="text"
          placeholder="Digite o endereço de destino"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="w-full bg-gray-50 border-none rounded-[24px] py-5 pl-14 pr-6 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-semibold text-gray-800 placeholder:text-gray-400 transition-all"
        />
      </div>

      {/* Quick Suggestions */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-4 px-4">
        {[
          { label: 'Casa', icon: '🏠', color: 'bg-orange-50 text-orange-600' },
          { label: 'Trabalho', icon: '💼', color: 'bg-blue-50 text-blue-600' },
          { label: 'Faculdade', icon: '🎓', color: 'bg-purple-50 text-purple-600' },
        ].map((item, i) => (
          <button key={i} className={cn(
            "flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-sm whitespace-nowrap active:scale-95 transition-all border border-transparent hover:border-current/10",
            item.color
          )}>
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Transport Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h3 className="font-black text-gray-900 text-xl">Motos próximas</h3>
            <p className="text-xs text-gray-400 font-bold">Mototáxis aguardando no terminal para embarque rápido.</p>
          </div>
          <span className="bg-emerald-100 text-emerald-700 text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-wider">
            Alta disponibilidade
          </span>
        </div>

        {/* Micro UX Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => handleRequestRide('moto-express')}
          className="w-full bg-yellow-400 text-yellow-950 py-5 rounded-[28px] font-black text-lg shadow-xl shadow-yellow-200 flex items-center justify-center gap-3 group relative overflow-hidden"
        >
          <Zap size={24} className="fill-yellow-950" />
          <span>Acabei de sair da balsa</span>
        </motion.button>
        
        <div className="space-y-3">
          {transportOptions.map((option) => (
            <motion.div
              key={option.id}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "relative bg-white p-5 rounded-[32px] border-2 transition-all flex items-center justify-between overflow-hidden",
                option.highlight ? "border-yellow-400 shadow-xl shadow-yellow-100" : "border-gray-50 shadow-sm"
              )}
            >
              {option.tag && (
                <div className={cn(
                  "absolute top-0 right-0 text-[10px] font-black px-3 py-1 rounded-bl-xl uppercase",
                  option.id === 'moto-express' ? "bg-yellow-400 text-yellow-900" : "bg-blue-600 text-white"
                )}>
                  {option.tag}
                </div>
              )}
              
              <div className="flex items-center gap-4">
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg", option.color)}>
                  <option.icon size={32} />
                </div>
                <div className="text-left">
                  <h4 className="font-black text-gray-900 text-lg">{option.label}</h4>
                  <p className="text-[11px] text-gray-400 font-bold leading-tight mb-1">{option.description}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-900 font-bold">
                    <span className="flex items-center gap-1">
                      <Clock size={14} className="text-blue-500" /> {option.wait}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="text-right space-y-2">
                <p className="font-black text-gray-900 text-sm whitespace-nowrap">{option.price}</p>
                <button 
                  onClick={() => handleRequestRide(option.id)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-90",
                    option.highlight ? "bg-yellow-400 text-yellow-900" : "bg-gray-900 text-white"
                  )}
                >
                  Chamar Moto
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Meeting Point Map */}
      <div className="bg-gray-50 rounded-[40px] p-6 border border-gray-100 space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
            <h3 className="font-black text-gray-900">Ponto de Encontro</h3>
          </div>
          <button className="text-blue-600 text-xs font-black flex items-center gap-1 hover:underline">
            <Navigation size={14} /> Como chegar
          </button>
        </div>
        <div className="w-full h-40 bg-blue-100/30 rounded-[32px] relative overflow-hidden flex items-center justify-center border border-blue-100">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#2563eb_1px,transparent_1px)] [background-size:20px_20px]" />
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="relative z-10"
          >
            <MapPin size={48} className="text-blue-600 fill-blue-100" />
          </motion.div>
          <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-xl p-4 rounded-2xl border border-white shadow-xl">
            <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Você está aqui</p>
            <p className="text-sm font-black text-gray-900">Terminal Rio das Pedras • Saída Sul</p>
          </div>
        </div>
      </div>

      {/* Search Simulation Overlay */}
      <AnimatePresence>
        {isSearching && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white/95 backdrop-blur-md flex flex-col items-center justify-center p-8"
          >
            <button 
              onClick={() => setIsSearching(false)}
              className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full text-gray-500"
            >
              <X size={24} />
            </button>
            
            <div className="relative w-64 h-64 flex items-center justify-center">
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 border-4 border-blue-500 rounded-full"
              />
              <motion.div 
                animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                className="absolute inset-0 border-4 border-blue-400 rounded-full"
              />
              <div className="relative z-10 bg-white p-8 rounded-full shadow-2xl border-4 border-blue-50">
                <Bike size={64} className="text-blue-600" />
              </div>
            </div>

            <div className="mt-12 text-center space-y-4">
              <motion.h3 
                key={searchStep}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-xl font-black text-gray-900"
              >
                {searchMessages[searchStep]}
              </motion.h3>
              <div className="flex gap-1 justify-center">
                {[0, 1, 2, 3].map((i) => (
                  <motion.div 
                    key={i}
                    animate={{ 
                      scale: i === searchStep ? 1.5 : 1,
                      backgroundColor: i <= searchStep ? '#2563eb' : '#e5e7eb'
                    }}
                    className="w-2 h-2 rounded-full"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
};

export default Transport;
