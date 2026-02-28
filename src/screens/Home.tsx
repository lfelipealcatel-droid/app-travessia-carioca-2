import React, { useState } from 'react';
import { QrCode, Box, Bike, Car, CreditCard, Smartphone, ChevronRight, Star, ShoppingBag, Trophy, Umbrella } from 'lucide-react';
import { useApp } from '../AppContext';
import { cn, TERMINAL_OFFERS } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import FilaZero from '../components/FilaZero';
import ClubeVantagens from '../components/ClubeVantagens';
import MuralServicos from '../components/MuralServicos';
import ProtecaoCelular from '../components/ProtecaoCelular';
import Microcredito from '../components/Microcredito';
import LojaExpress from '../components/LojaExpress';
import TurismoLazer from '../components/TurismoLazer';
import PraiaExpress from '../components/PraiaExpress';
import { Briefcase, ShieldCheck, DollarSign, Compass } from 'lucide-react';

interface HomeProps {
  setActiveTab: (tab: string) => void;
}

const Home: React.FC<HomeProps> = ({ setActiveTab }) => {
  const { user, missions, checkIn, addPoints } = useApp();
  const [showBoxModal, setShowBoxModal] = useState(false);
  const [showMissionsModal, setShowMissionsModal] = useState(false);
  const [showFilaZero, setShowFilaZero] = useState(false);
  const [showClube, setShowClube] = useState(false);
  const [showMural, setShowMural] = useState(false);
  const [showProtecao, setShowProtecao] = useState(false);
  const [showMicrocredito, setShowMicrocredito] = useState(false);
  const [showLoja, setShowLoja] = useState(false);
  const [showTurismo, setShowTurismo] = useState(false);
  const [showPraia, setShowPraia] = useState(false);
  const [boxOpened, setBoxOpened] = useState(false);
  const [reward, setReward] = useState<string | null>(null);

  const handleOpenBox = () => {
    setBoxOpened(true);
    const rewards = ['50 Pontos', 'Cupom 10%', '2x XP', 'Raspadinha Extra'];
    const selected = rewards[Math.floor(Math.random() * rewards.length)];
    
    setTimeout(() => {
      setReward(selected);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      if (selected === '50 Pontos') addPoints(50);
    }, 1000);
  };

  const closeBoxModal = () => {
    setShowBoxModal(false);
    setBoxOpened(false);
    setReward(null);
  };

  return (
    <div className="pb-24 pt-6 px-4 space-y-8 overflow-y-auto h-full bg-gray-50">
      {/* Header / User Info */}
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          {user.avatar ? (
            <img 
              src={user.avatar} 
              alt={user.name} 
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-full object-cover border-2 border-blue-100 shadow-sm"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).parentElement?.querySelector('.avatar-fallback')?.classList.remove('hidden');
              }}
            />
          ) : null}
          <div className={cn(
            "w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl avatar-fallback",
            user.avatar ? "hidden" : ""
          )}>
            {user.name[0]}
          </div>
          <div>
            <h2 className="font-bold text-gray-900">{user.name}</h2>
            <p className="text-xs text-gray-500">Nível {user.level} • {user.xp} XP</p>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-blue-600 font-bold justify-end">
            <Star size={16} fill="currentColor" />
            <span>{user.points} pts</span>
          </div>
          <p className="text-lg font-black text-gray-900 leading-tight">
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(user.balance)}
          </p>
          <p className="text-[8px] text-gray-400 uppercase font-black tracking-widest">Saldo Carteira</p>
        </div>
      </div>

      {/* Terminal Detection & Check-in */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-blue-100 text-sm font-medium mb-1">Você está no terminal</p>
          <h3 className="text-2xl font-bold mb-6">Rio das Pedras</h3>
          
          <button 
            onClick={() => checkIn('rio-das-pedras')}
            disabled={user.lastCheckIn === new Date().toISOString().split('T')[0]}
            className={cn(
              "w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-bold text-lg transition-all active:scale-95",
              user.lastCheckIn === new Date().toISOString().split('T')[0] 
                ? "bg-white/20 text-white/50 cursor-not-allowed" 
                : "bg-white text-blue-700 shadow-xl shadow-blue-900/20"
            )}
          >
            <QrCode size={24} />
            {user.lastCheckIn === new Date().toISOString().split('T')[0] ? "Check-in Realizado" : "Check-in no Terminal"}
          </button>
        </div>
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      </div>

      {/* Daily Box Trigger */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowBoxModal(true)}
        className="w-full bg-orange-500 rounded-3xl p-6 text-white flex items-center justify-between shadow-lg shadow-orange-200"
      >
        <div className="flex items-center gap-4">
          <motion.div 
            animate={{ 
              rotate: [0, -10, 10, -10, 10, 0],
              scale: [1, 1.1, 1, 1.1, 1]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              repeatDelay: 1
            }}
            className="bg-white/20 p-3 rounded-2xl"
          >
            <Box size={32} />
          </motion.div>
          <div className="text-left">
            <h4 className="font-bold text-lg leading-tight">Caixa da Travessia</h4>
            <p className="text-orange-100 text-sm">Abra seu prêmio diário!</p>
          </div>
        </div>
        <ChevronRight size={24} className="opacity-50" />
      </motion.button>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: Bike, label: 'Mototáxi', color: 'bg-yellow-100 text-yellow-700', onClick: () => setActiveTab('transport') },
          { icon: Compass, label: 'Turismo', color: 'bg-blue-100 text-blue-700', onClick: () => setShowTurismo(true) },
          { icon: CreditCard, label: 'Pagar QR', color: 'bg-purple-100 text-purple-700', onClick: () => setActiveTab('payments') },
          { icon: Smartphone, label: 'Recarga', color: 'bg-blue-100 text-blue-700', onClick: () => setActiveTab('payments') },
        ].map((action, i) => (
          <button 
            key={i} 
            onClick={action.onClick}
            className="flex flex-col items-center gap-2 group"
          >
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-active:scale-90", action.color)}>
              <action.icon size={24} />
            </div>
            <span className="text-[11px] font-bold text-gray-600">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Fila Zero Entry */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowFilaZero(true)}
        className="w-full bg-blue-50 border-2 border-blue-100 rounded-3xl p-6 flex items-center justify-between group"
      >
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 text-white p-3 rounded-2xl shadow-lg shadow-blue-200">
            <ShoppingBag size={28} />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-gray-900 text-lg">Fila Zero</h4>
              <span className="bg-green-100 text-green-700 text-[10px] font-black px-2 py-0.5 rounded-md uppercase">Novo</span>
            </div>
            <p className="text-gray-500 text-sm">Compre e retire sem fila no terminal</p>
          </div>
        </div>
        <ChevronRight size={24} className="text-gray-300 group-hover:text-blue-600 transition-colors" />
      </motion.button>

      {/* Mural de Serviços Entry */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowMural(true)}
        className="w-full bg-purple-50 border-2 border-purple-100 rounded-3xl p-6 flex items-center justify-between group"
      >
        <div className="flex items-center gap-4">
          <div className="bg-purple-600 text-white p-3 rounded-2xl shadow-lg shadow-purple-200">
            <Briefcase size={28} />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-gray-900 text-lg">Serviços e Bicos</h4>
              <span className="bg-purple-100 text-purple-700 text-[10px] font-black px-2 py-0.5 rounded-md uppercase">Comunidade</span>
            </div>
            <p className="text-gray-500 text-sm">Contrate ou ofereça serviços na região</p>
          </div>
        </div>
        <ChevronRight size={24} className="text-gray-300 group-hover:text-purple-600 transition-colors" />
      </motion.button>

      {/* Proteção do Celular Entry */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowProtecao(true)}
        className="w-full bg-indigo-50 border-2 border-indigo-100 rounded-3xl p-6 flex items-center justify-between group"
      >
        <div className="flex items-center gap-4">
          <div className="bg-indigo-600 text-white p-3 rounded-2xl shadow-lg shadow-indigo-200">
            <ShieldCheck size={28} />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-gray-900 text-lg">Proteção Celular</h4>
              <span className="bg-indigo-100 text-indigo-700 text-[10px] font-black px-2 py-0.5 rounded-md uppercase">Vantagem</span>
            </div>
            <p className="text-gray-500 text-sm">Assistência e reparos no terminal</p>
          </div>
        </div>
        <ChevronRight size={24} className="text-gray-300 group-hover:text-indigo-600 transition-colors" />
      </motion.button>

      {/* Microcrédito Entry */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowMicrocredito(true)}
        className="w-full bg-emerald-50 border-2 border-emerald-100 rounded-3xl p-6 flex items-center justify-between group"
      >
        <div className="flex items-center gap-4">
          <div className="bg-emerald-600 text-white p-3 rounded-2xl shadow-lg shadow-emerald-200">
            <DollarSign size={28} />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-gray-900 text-lg">Microcrédito</h4>
              <span className="bg-emerald-100 text-emerald-700 text-[10px] font-black px-2 py-0.5 rounded-md uppercase">Novo</span>
            </div>
            <p className="text-gray-500 text-sm">Crédito rápido para o dia a dia</p>
          </div>
        </div>
        <ChevronRight size={24} className="text-gray-300 group-hover:text-emerald-600 transition-colors" />
      </motion.button>

      {/* Loja Express Entry */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowLoja(true)}
        className="w-full bg-blue-50 border-2 border-blue-100 rounded-3xl p-6 flex items-center justify-between group"
      >
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 text-white p-3 rounded-2xl shadow-lg shadow-blue-200">
            <ShoppingBag size={28} />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-gray-900 text-lg">Loja Express</h4>
              <span className="bg-yellow-400 text-yellow-900 text-[10px] font-black px-2 py-0.5 rounded-md uppercase whitespace-nowrap">Ofertas do Dia</span>
            </div>
            <p className="text-gray-500 text-sm">Capinhas, películas e acessórios com desconto</p>
          </div>
        </div>
        <ChevronRight size={24} className="text-gray-300 group-hover:text-blue-600 transition-colors" />
      </motion.button>

      {/* Praia Express Entry */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowPraia(true)}
        className="w-full bg-orange-50 border-2 border-orange-100 rounded-3xl p-6 flex items-center justify-between group"
      >
        <div className="flex items-center gap-4">
          <div className="bg-orange-500 text-white p-3 rounded-2xl shadow-lg shadow-orange-200">
            <Umbrella size={28} />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-gray-900 text-lg">Praia Express</h4>
              <span className="bg-yellow-400 text-yellow-900 text-[10px] font-black px-2 py-0.5 rounded-md uppercase whitespace-nowrap">Kits do Dia</span>
            </div>
            <p className="text-gray-500 text-sm">Kits de praia + bebidas + petiscos com preço melhor</p>
          </div>
        </div>
        <ChevronRight size={24} className="text-gray-300 group-hover:text-orange-600 transition-colors" />
      </motion.button>

      {/* Clube Highlight */}
      {!user.isClubMember && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowClube(true)}
          className="w-full bg-gradient-to-r from-indigo-600 to-blue-700 rounded-3xl p-6 text-white flex items-center justify-between shadow-xl relative overflow-hidden"
        >
          <div className="relative z-10 flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
              <Trophy size={28} className="text-yellow-400" />
            </div>
            <div className="text-left">
              <h4 className="font-bold text-lg leading-tight">Clube Travessia</h4>
              <p className="text-indigo-100 text-sm">Ganhe 2x pontos e benefícios VIP</p>
            </div>
          </div>
          <ChevronRight size={24} className="opacity-50 relative z-10" />
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
        </motion.button>
      )}
      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <h3 className="font-bold text-gray-900 text-lg">Missões de Hoje</h3>
          <button 
            onClick={() => setShowMissionsModal(true)}
            className="text-blue-600 text-xs font-bold"
          >
            Ver todas
          </button>
        </div>
        <div className="space-y-3">
          {missions.slice(0, 2).map((mission) => (
            <div key={mission.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <p className="font-bold text-gray-800 text-sm">{mission.title}</p>
                <div className="flex items-center gap-2">
                  <span className="text-blue-600 font-bold text-xs">+{mission.reward} pts</span>
                  {user.isClubMember && <span className="bg-yellow-100 text-yellow-700 text-[8px] font-black px-1.5 py-0.5 rounded uppercase">2x</span>}
                </div>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-600 transition-all duration-500" 
                  style={{ width: `${(mission.progress / mission.total) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Terminal Offers */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-lg">Ofertas no Terminal</h3>
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 no-scrollbar scroll-smooth">
          {TERMINAL_OFFERS.filter(o => o.terminalId === 'rio-das-pedras').map((offer) => (
            <div key={offer.id} className="min-w-[260px] bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm shrink-0">
              <img src={offer.image} alt={offer.title} referrerPolicy="no-referrer" className="w-full h-32 object-cover" />
              <div className="p-4">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-gray-900">{offer.title}</h4>
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-lg">
                    {offer.discount}
                  </span>
                </div>
                <p className="text-xs text-gray-500">{offer.description}</p>
              </div>
            </div>
          ))}
          {/* Invisible spacer to ensure padding at the end of scroll */}
          <div className="min-w-[1px] shrink-0" />
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showFilaZero && <FilaZero onClose={() => setShowFilaZero(false)} />}
        {showClube && <ClubeVantagens onClose={() => setShowClube(false)} />}
        {showMural && <MuralServicos onClose={() => setShowMural(false)} />}
        {showProtecao && <ProtecaoCelular onClose={() => setShowProtecao(false)} />}
        {showMicrocredito && <Microcredito onClose={() => setShowMicrocredito(false)} />}
        {showLoja && <LojaExpress onClose={() => setShowLoja(false)} onPurchaseComplete={(pts) => addPoints(pts)} />}
        {showTurismo && <TurismoLazer onClose={() => setShowTurismo(false)} onPurchaseComplete={(pts) => addPoints(pts)} />}
        {showPraia && <PraiaExpress onClose={() => setShowPraia(false)} />}
      </AnimatePresence>

      {/* Missions Modal */}
      <AnimatePresence>
        {showMissionsModal && (
          <div className="fixed inset-0 z-[110] flex items-end justify-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMissionsModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white w-full max-w-md rounded-t-[40px] p-8 relative z-10 max-h-[80vh] overflow-y-auto"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />
              <h2 className="text-2xl font-black text-gray-900 mb-6">Todas as Missões</h2>
              
              <div className="space-y-4 mb-8">
                {missions.map((mission) => (
                  <div key={mission.id} className="bg-gray-50 p-5 rounded-3xl border border-gray-100">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-bold text-gray-900">{mission.title}</p>
                        <p className="text-xs text-gray-500 mt-1">Complete para ganhar pontos</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-black">
                          +{mission.reward} pts
                        </span>
                        {user.isClubMember && <span className="bg-yellow-100 text-yellow-700 text-[8px] font-black px-1.5 py-0.5 rounded uppercase">Bônus Clube 2x</span>}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase">
                        <span>Progresso</span>
                        <span>{mission.progress} / {mission.total}</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-600 transition-all duration-500" 
                          style={{ width: `${(mission.progress / mission.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setShowMissionsModal(false)}
                className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg active:scale-95 transition-transform"
              >
                Fechar
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Box Modal */}
      <AnimatePresence>
        {showBoxModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeBoxModal}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="bg-white w-full max-w-sm rounded-[40px] p-8 text-center relative z-10"
            >
              {!boxOpened ? (
                <>
                  <div className="w-32 h-32 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Box size={64} className="text-orange-500" />
                  </div>
                  <h2 className="text-2xl font-black text-gray-900 mb-2">Caixa da Travessia</h2>
                  <p className="text-gray-500 mb-8">O que será que você ganhou hoje? Toque para descobrir!</p>
                  <button 
                    onClick={handleOpenBox}
                    className="w-full py-4 bg-orange-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-orange-200 active:scale-95 transition-transform"
                  >
                    Abrir Agora
                  </button>
                </>
              ) : (
                <>
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="text-6xl mb-4">🎁</div>
                    <h3 className="text-xl font-bold text-gray-500 uppercase tracking-widest">Você Ganhou</h3>
                    <div className="text-4xl font-black text-blue-600">{reward || 'Sorteando...'}</div>
                    <p className="text-gray-400 text-sm">O prêmio foi adicionado à sua conta!</p>
                    <button 
                      onClick={closeBoxModal}
                      className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg active:scale-95 transition-transform"
                    >
                      Continuar
                    </button>
                  </motion.div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
