import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  Heart, 
  ChevronRight, 
  Star, 
  Clock, 
  MapPin, 
  Gift, 
  CheckCircle2, 
  QrCode,
  Compass,
  Calendar,
  Filter,
  Info,
  Navigation,
  MessageCircle
} from 'lucide-react';
import { 
  cn, 
  TOURISM_OFFERS, 
  TERMINALS, 
  TourismOffer, 
  TourismReservation 
} from '../lib/utils';

interface TurismoLazerProps {
  onClose: () => void;
  onPurchaseComplete: (points: number) => void;
}

const TurismoLazer: React.FC<TurismoLazerProps> = ({ onClose, onPurchaseComplete }) => {
  const [view, setView] = useState<'home' | 'details' | 'checkout' | 'success' | 'reservations'>('home');
  const [selectedOffer, setSelectedOffer] = useState<TourismOffer | null>(null);
  const [selectedTerminal, setSelectedTerminal] = useState(TERMINALS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('Hoje');
  const [reservations, setReservations] = useState<TourismReservation[]>([]);

  const filters = ['Hoje', 'Fim de semana', 'Grátis', 'Barato', 'Família', 'Comida', 'Lagoa', 'Praia', 'Trilha', 'Aventura'];

  const heroOffers = TOURISM_OFFERS.filter(o => o.isHero);
  const dailyOffers = TOURISM_OFFERS.filter(o => o.category === 'Lagoa' || o.category === 'Comida' || o.category === 'Grátis');
  const barraOffers = TOURISM_OFFERS.filter(o => o.category === 'Experiências da Barra');
  const rioClassicoOffers = TOURISM_OFFERS.filter(o => o.category === 'Rio Clássico');
  const aventuraOffers = TOURISM_OFFERS.filter(o => o.category === 'Aventura');
  const pacoteEspecial = TOURISM_OFFERS.find(o => o.category === 'Pacote Especial');

  const handleOfferClick = (offer: TourismOffer) => {
    setSelectedOffer(offer);
    setView('details');
  };

  const handleConfirmPurchase = () => {
    if (selectedOffer) {
      const newReservation: TourismReservation = {
        id: `res-${Math.random().toString(36).substr(2, 9)}`,
        offerId: selectedOffer.id,
        offerTitle: selectedOffer.title,
        date: new Date().toLocaleDateString('pt-BR'),
        time: '14:00',
        terminalId: selectedTerminal.id,
        status: 'confirmed',
        qrCode: `QR-${Math.random().toString(36).toUpperCase().substr(2, 6)}`
      };
      setReservations([newReservation, ...reservations]);
      onPurchaseComplete(selectedOffer.points);
      setView('success');
    }
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[110] bg-white flex flex-col"
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-gray-100 bg-white sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => {
            if (view === 'home') onClose();
            else if (view === 'details') setView('home');
            else if (view === 'checkout') setView('details');
            else if (view === 'success') setView('home');
            else if (view === 'reservations') setView('home');
          }} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h2 className="text-xl font-black text-gray-900">Turismo & Lazer</h2>
            {view === 'home' && <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Descubra experiências na Barra, lagoas e no Rio</p>}
          </div>
        </div>
        <button 
          onClick={() => setView('reservations')}
          className="p-2 hover:bg-gray-100 rounded-full text-gray-400"
        >
          <Heart size={24} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {view === 'home' && (
          <div className="pb-24">
            {/* Search Bar */}
            <div className="px-4 py-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Buscar passeios, restaurantes, trilhas, experiências…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pb-4">
              {filters.map(filter => (
                <button 
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all",
                    activeFilter === filter ? "bg-blue-600 text-white shadow-lg shadow-blue-200" : "bg-gray-100 text-gray-500"
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Hero Cards */}
            <div className="flex gap-4 overflow-x-auto no-scrollbar px-4 pb-6">
              {heroOffers.map(offer => (
                <div 
                  key={offer.id}
                  onClick={() => handleOfferClick(offer)}
                  className="min-w-[280px] h-48 rounded-[32px] overflow-hidden relative group shadow-xl"
                >
                  <img src={offer.image} alt={offer.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
                    <h3 className="text-white text-xl font-black leading-tight">{offer.title}</h3>
                    <p className="text-white/80 text-xs font-medium mt-1">{offer.description}</p>
                    <button className="mt-4 bg-white text-gray-900 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider w-fit">
                      {offer.id === 't1' ? 'Ver roteiro' : offer.id === 't2' ? 'Ver experiências' : 'Explorar'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Ofertas do Dia */}
            <div className="px-4 py-4 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xl">🔥</span>
                <h3 className="font-black text-gray-900 text-lg">Ofertas do Dia</h3>
              </div>
              <div className="space-y-4">
                {dailyOffers.map(offer => (
                  <div 
                    key={offer.id}
                    onClick={() => handleOfferClick(offer)}
                    className="bg-white p-3 rounded-[28px] border border-gray-100 shadow-sm flex gap-4 relative overflow-hidden"
                  >
                    {offer.label && (
                      <div className={cn(
                        "absolute top-0 right-0 text-[9px] font-black px-3 py-1 rounded-bl-xl uppercase",
                        offer.label === 'PATROCINADO' ? "bg-gray-100 text-gray-400" : "bg-yellow-400 text-yellow-900"
                      )}>
                        {offer.label}
                      </div>
                    )}
                    <img src={offer.image} alt={offer.title} className="w-24 h-24 rounded-2xl object-cover" />
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h4 className="font-black text-gray-900 leading-tight">{offer.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-blue-600 font-black">
                            {typeof offer.price === 'number' ? `a partir de R$ ${offer.price}` : offer.price}
                          </span>
                          <span className="text-[10px] text-gray-400 font-bold uppercase">• {offer.duration}</span>
                        </div>
                        <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-black uppercase mt-1">
                          <Gift size={12} fill="currentColor" />
                          <span>Ganhe +{offer.points} pontos</span>
                        </div>
                      </div>
                      <button className="text-blue-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                        Ver detalhes <ChevronRight size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experiências da Barra */}
            <div className="px-4 py-4 space-y-4">
              <h3 className="font-black text-gray-900 text-lg">Experiências da Barra</h3>
              <div className="flex gap-4 overflow-x-auto no-scrollbar">
                {barraOffers.map(offer => (
                  <div 
                    key={offer.id}
                    onClick={() => handleOfferClick(offer)}
                    className="min-w-[200px] bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden"
                  >
                    <img src={offer.image} alt={offer.title} className="w-full h-32 object-cover" />
                    <div className="p-4 space-y-2">
                      <h4 className="font-black text-gray-900 text-sm leading-tight">{offer.title}</h4>
                      <div className="flex flex-col">
                        <span className="text-xs text-blue-600 font-black">a partir de R$ {offer.price}</span>
                        <span className="text-[10px] text-emerald-600 font-black uppercase">+{offer.points} pontos</span>
                      </div>
                      <button className="w-full py-2 bg-blue-50 text-blue-600 rounded-xl text-[10px] font-black uppercase tracking-wider">
                        Reservar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pacote Especial */}
            {pacoteEspecial && (
              <div className="px-4 py-6">
                <div 
                  onClick={() => handleOfferClick(pacoteEspecial)}
                  className="w-full h-64 rounded-[40px] overflow-hidden relative shadow-2xl group"
                >
                  <img src={pacoteEspecial.image} alt={pacoteEspecial.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/40 to-transparent p-8 flex flex-col justify-end">
                    <div className="bg-yellow-400 text-yellow-900 text-[10px] font-black px-3 py-1 rounded-full uppercase w-fit mb-3">Pacote Especial</div>
                    <h3 className="text-white text-2xl font-black leading-tight">{pacoteEspecial.title}</h3>
                    <p className="text-white/80 text-sm font-medium mt-2">{pacoteEspecial.description}</p>
                    <div className="flex items-center justify-between mt-6">
                      <div className="flex flex-col">
                        <span className="text-white text-2xl font-black">R$ {pacoteEspecial.price}</span>
                        <span className="text-yellow-400 text-xs font-black uppercase">Ganhe +{pacoteEspecial.points} pontos</span>
                      </div>
                      <button className="bg-white text-blue-900 px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-wider shadow-lg">
                        Reservar pacote
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Rio Clássico */}
            <div className="px-4 py-4 space-y-4">
              <h3 className="font-black text-gray-900 text-lg">Rio Clássico</h3>
              <div className="grid grid-cols-1 gap-4">
                {rioClassicoOffers.map(offer => (
                  <div 
                    key={offer.id}
                    onClick={() => handleOfferClick(offer)}
                    className="bg-white p-3 rounded-[28px] border border-gray-100 shadow-sm flex gap-4"
                  >
                    <img src={offer.image} alt={offer.title} className="w-24 h-24 rounded-2xl object-cover" />
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h4 className="font-black text-gray-900 leading-tight">{offer.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-blue-600 font-black">a partir de R$ {offer.price}</span>
                          <span className="text-[10px] text-gray-400 font-bold uppercase">• {offer.duration}</span>
                        </div>
                        <span className="text-[10px] text-emerald-600 font-black uppercase">+{offer.points} pontos</span>
                      </div>
                      <button className="text-blue-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                        Reservar <ChevronRight size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Aventura */}
            <div className="px-4 py-4 space-y-4">
              <h3 className="font-black text-gray-900 text-lg">Aventura</h3>
              <div className="grid grid-cols-2 gap-4">
                {aventuraOffers.map(offer => (
                  <div 
                    key={offer.id}
                    onClick={() => handleOfferClick(offer)}
                    className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden flex flex-col"
                  >
                    <div className="relative h-32">
                      <img src={offer.image} alt={offer.title} className="w-full h-full object-cover" />
                      <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md text-white text-[8px] font-black px-2 py-1 rounded-full uppercase">
                        {offer.difficulty}
                      </div>
                    </div>
                    <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-black text-gray-900 text-xs leading-tight">{offer.title}</h4>
                        <p className="text-[10px] text-blue-600 font-black mt-1">R$ {offer.price}</p>
                        <p className="text-[9px] text-emerald-600 font-black uppercase">+{offer.points} pontos</p>
                      </div>
                      <button className="w-full mt-3 py-2 bg-gray-900 text-white rounded-xl text-[9px] font-black uppercase tracking-wider">
                        Reservar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Monte seu passeio */}
            <div className="px-4 py-8">
              <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 p-8 rounded-[40px] text-white text-left relative overflow-hidden shadow-2xl active:scale-95 transition-transform">
                <div className="relative z-10 space-y-2">
                  <h3 className="text-2xl font-black leading-tight">Monte seu passeio</h3>
                  <p className="text-blue-100 text-sm font-medium max-w-[200px]">Escolha passeio, restaurante e transporte com desconto.</p>
                  <div className="pt-4">
                    <span className="bg-white text-blue-600 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest">Monte seu roteiro no Rio</span>
                  </div>
                </div>
                <Compass className="absolute -right-8 -bottom-8 w-48 h-48 text-white/10 rotate-12" />
              </button>
            </div>

            {/* Perto do Terminal */}
            <div className="px-4 py-6 space-y-4">
              <div className="flex items-center gap-2">
                <MapPin size={20} className="text-blue-600" />
                <h3 className="font-black text-gray-900 text-lg">Perto do seu terminal</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Comida', icon: '🍔', color: 'bg-orange-50 text-orange-600' },
                  { label: 'Passeios', icon: '🚤', color: 'bg-blue-50 text-blue-600' },
                  { label: 'Eventos', icon: '🎸', color: 'bg-purple-50 text-purple-600' },
                  { label: 'Grátis', icon: '✨', color: 'bg-emerald-50 text-emerald-600' },
                ].map(cat => (
                  <button key={cat.label} className={cn("p-6 rounded-[32px] flex flex-col items-center gap-2 transition-transform active:scale-95", cat.color)}>
                    <span className="text-3xl">{cat.icon}</span>
                    <span className="font-black text-xs uppercase tracking-wider">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === 'details' && selectedOffer && (
          <div className="pb-32">
            <div className="relative h-72">
              <img src={selectedOffer.image} alt={selectedOffer.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex gap-2 mb-2">
                  <span className="bg-blue-600 text-white text-[10px] font-black px-2 py-1 rounded-full uppercase">Hoje</span>
                  <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-black px-2 py-1 rounded-full uppercase">Família</span>
                  <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-black px-2 py-1 rounded-full uppercase">Barato</span>
                </div>
                <h3 className="text-white text-3xl font-black leading-tight">{selectedOffer.title}</h3>
              </div>
            </div>

            <div className="p-6 space-y-8">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Preço</p>
                  <p className="text-2xl font-black text-blue-600">
                    {typeof selectedOffer.price === 'number' ? `A partir de R$ ${selectedOffer.price}` : selectedOffer.price}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Duração</p>
                  <p className="text-lg font-black text-gray-900">{selectedOffer.duration}</p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest">Sobre o passeio</h4>
                <p className="text-gray-500 leading-relaxed">{selectedOffer.description} Uma experiência única para descobrir o melhor da região com praticidade e economia.</p>
              </div>

              <div className="space-y-4">
                <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest">O que inclui</h4>
                <div className="grid grid-cols-1 gap-3">
                  {selectedOffer.details.includes.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-gray-600">
                      <CheckCircle2 size={18} className="text-emerald-500" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                    <Info size={20} />
                  </div>
                  <div>
                    <h5 className="font-black text-gray-900 text-sm">Como funciona</h5>
                    <p className="text-xs text-gray-500 mt-1">{selectedOffer.details.howItWorks}</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                    <Navigation size={20} />
                  </div>
                  <div>
                    <h5 className="font-black text-gray-900 text-sm">Como chegar</h5>
                    <p className="text-xs text-gray-500 mt-1">{selectedOffer.details.howToGetThere}</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h5 className="font-black text-gray-900 text-sm">Dica do retorno</h5>
                    <p className="text-xs text-gray-500 mt-1">{selectedOffer.details.returnTip}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Fixed Footer */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-100 flex gap-4 z-30">
              <button className="w-14 h-14 border-2 border-gray-100 rounded-2xl flex items-center justify-center text-gray-400 active:scale-95 transition-transform">
                <Heart size={24} />
              </button>
              <button 
                onClick={() => setView('checkout')}
                className="flex-1 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-200 active:scale-95 transition-transform"
              >
                {selectedOffer.price === 'GRÁTIS' ? 'Reservar Grátis' : 'Comprar Agora'}
              </button>
            </div>
          </div>
        )}

        {view === 'checkout' && selectedOffer && (
          <div className="p-6 space-y-8">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-black text-gray-900">Finalizar Reserva</h3>
              <p className="text-gray-500 font-medium">Confirme os detalhes do seu passeio</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-[40px] flex items-center gap-4">
              <img src={selectedOffer.image} className="w-20 h-20 rounded-2xl object-cover" />
              <div>
                <h4 className="font-black text-gray-900">{selectedOffer.title}</h4>
                <p className="text-2xl font-black text-blue-600">
                  {typeof selectedOffer.price === 'number' ? `R$ ${selectedOffer.price}` : selectedOffer.price}
                </p>
                <div className="flex items-center gap-1 text-emerald-600 text-xs font-black uppercase mt-1">
                  <Gift size={14} fill="currentColor" />
                  <span>Ganhe +{selectedOffer.points} pontos</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest">Data e Horário</h4>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-4 rounded-2xl border-2 border-blue-600 bg-blue-50 text-left">
                  <p className="text-[10px] font-black text-blue-400 uppercase">Data</p>
                  <p className="font-black text-blue-900">Hoje</p>
                </button>
                <button className="p-4 rounded-2xl border-2 border-gray-100 text-left">
                  <p className="text-[10px] font-black text-gray-400 uppercase">Horário</p>
                  <p className="font-black text-gray-900">14:00</p>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest">Terminal de Encontro</h4>
              <div className="grid grid-cols-1 gap-3">
                {TERMINALS.slice(0, 3).map(terminal => (
                  <button 
                    key={terminal.id}
                    onClick={() => setSelectedTerminal(terminal)}
                    className={cn(
                      "p-4 rounded-2xl border-2 transition-all flex items-center justify-between",
                      selectedTerminal.id === terminal.id ? "border-blue-600 bg-blue-50" : "border-gray-100"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <MapPin size={20} className={selectedTerminal.id === terminal.id ? "text-blue-600" : "text-gray-400"} />
                      <div className="text-left">
                        <p className="font-black text-gray-900">{terminal.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">{terminal.location}</p>
                      </div>
                    </div>
                    {selectedTerminal.id === terminal.id && <CheckCircle2 size={20} className="text-blue-600" />}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={handleConfirmPurchase}
              className="w-full bg-gray-900 text-white py-6 rounded-[28px] font-black text-lg shadow-2xl shadow-gray-900/20 active:scale-95 transition-transform"
            >
              Confirmar Reserva
            </button>
          </div>
        )}

        {view === 'success' && selectedOffer && (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-8">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600"
            >
              <CheckCircle2 size={48} />
            </motion.div>

            <div className="space-y-2">
              <h3 className="text-3xl font-black text-gray-900">Reserva Confirmada! ✅</h3>
              <p className="text-gray-500 font-medium">Sua experiência está garantida. Aproveite!</p>
            </div>

            <div className="w-full bg-gray-50 p-8 rounded-[40px] border border-gray-100 space-y-6">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Sua Experiência</p>
                <p className="text-xl font-black text-gray-900">{selectedOffer.title}</p>
                <p className="text-sm font-bold text-blue-600">{selectedTerminal.name}</p>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-inner flex flex-col items-center gap-4">
                <QrCode size={140} className="text-gray-900" />
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Código: {reservations[0]?.qrCode}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 w-full">
              <button 
                onClick={() => setView('reservations')}
                className="w-full bg-gray-900 text-white py-5 rounded-[28px] font-black text-lg active:scale-95 transition-transform"
              >
                Ver minhas reservas
              </button>
              <button 
                onClick={() => setView('home')}
                className="w-full bg-gray-100 text-gray-600 py-5 rounded-[28px] font-black text-lg active:scale-95 transition-transform"
              >
                Voltar para Turismo
              </button>
            </div>
          </div>
        )}

        {view === 'reservations' && (
          <div className="p-6 space-y-6">
            <div className="text-center space-y-2 mb-8">
              <h3 className="text-2xl font-black text-gray-900">Minhas Reservas</h3>
              <p className="text-gray-500 font-medium">Acompanhe seus passeios e experiências</p>
            </div>

            {reservations.length > 0 ? (
              <div className="space-y-4">
                {reservations.map(res => (
                  <div key={res.id} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-black text-gray-900">{res.offerTitle}</h4>
                        <p className="text-xs text-gray-400 font-bold uppercase mt-1">{res.date} • {res.time}</p>
                      </div>
                      <span className="bg-emerald-100 text-emerald-600 text-[10px] font-black px-2 py-1 rounded-full uppercase">Confirmada</span>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <div className="flex items-center gap-2 text-gray-500">
                        <MapPin size={16} />
                        <span className="text-xs font-bold">{TERMINALS.find(t => t.id === res.terminalId)?.name}</span>
                      </div>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-2">
                        <QrCode size={14} /> Ver QR
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                  <Calendar size={40} />
                </div>
                <p className="text-gray-500 font-medium">Você ainda não tem reservas.</p>
                <button 
                  onClick={() => setView('home')}
                  className="text-blue-600 font-black uppercase text-xs tracking-widest"
                >
                  Explorar passeios
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Floating WhatsApp Concierge Button */}
      {view !== 'checkout' && view !== 'success' && (
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="fixed bottom-24 right-6 z-[120] flex flex-col items-end gap-3 pointer-events-none"
        >
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="bg-white px-4 py-2 rounded-2xl shadow-xl border border-gray-100 pointer-events-auto"
          >
            <p className="text-[11px] font-black text-gray-900 whitespace-nowrap">Monte seu passeio com a gente</p>
          </motion.div>
          <button 
            onClick={() => {
              const message = encodeURIComponent("Olá!\nQuero montar um passeio no Rio.\nVi as opções no app e gostaria de ajuda.");
              window.open(`https://wa.me/?text=${message}`, '_blank');
            }}
            className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-200 active:scale-90 transition-transform pointer-events-auto"
          >
            <MessageCircle size={32} fill="currentColor" />
          </button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default TurismoLazer;
