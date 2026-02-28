import React, { useState } from 'react';
import { Gift, Star, Trophy, Target, ChevronRight, Zap, Sparkles, Lock } from 'lucide-react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import ClubeVantagens from '../components/ClubeVantagens';

const Rewards: React.FC<{ setActiveTab?: (tab: string) => void }> = ({ setActiveTab }) => {
  const { user, useScratchCard, addPoints } = useApp();
  const [showScratchModal, setShowScratchModal] = useState(false);
  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [showClube, setShowClube] = useState(false);
  const [scratched, setScratched] = useState(false);
  const [reward, setReward] = useState<string | null>(null);

  const handleScratch = () => {
    if (scratched) return;
    setScratched(true);
    const rewards = ['R$ 2,00 Saldo', '100 Pontos', 'Cupom BK', 'Ingresso Cinema'];
    const selected = rewards[Math.floor(Math.random() * rewards.length)];
    setReward(selected);
    
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
    
    if (selected === '100 Pontos') addPoints(100);
    useScratchCard();
  };

  const closeScratchModal = () => {
    setShowScratchModal(false);
    setScratched(false);
    setReward(null);
  };

  const catalogItems = [
    { title: 'Recarga R$ 20', points: 2000, icon: '📱' },
    { title: 'Vale Burger King', points: 1500, icon: '🍔' },
    { title: 'Camisa do Mengão', points: 8000, icon: '👕' },
    { title: 'Kit Churrasco', points: 5000, icon: '🥩' },
    { title: 'Ingresso Cinema', points: 1200, icon: '🎬' },
    { title: 'Vale Spotify 1 mês', points: 1800, icon: '🎵' },
    { title: 'Gift Card iFood', points: 3000, icon: '🛵' },
    { title: 'Fone de Ouvido', points: 12000, icon: '🎧' },
  ];

  return (
    <div className="pb-24 pt-6 px-4 space-y-8 overflow-y-auto h-full bg-gray-50">
      {/* Points & Level Summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-blue-600">
            <Star size={20} fill="currentColor" />
            <span className="text-[10px] font-black uppercase tracking-widest">Seus Pontos</span>
          </div>
          <p className="text-3xl font-black text-gray-900">{user.points}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-purple-600">
            <Trophy size={20} />
            <span className="text-[10px] font-black uppercase tracking-widest">Nível Atual</span>
          </div>
          <p className="text-3xl font-black text-gray-900">{user.level}</p>
        </div>
      </div>

      {/* Clube Highlight */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowClube(true)}
        className={cn(
          "w-full rounded-[32px] p-6 text-white flex items-center justify-between shadow-xl relative overflow-hidden",
          user.isClubMember ? "bg-gradient-to-r from-green-600 to-emerald-700" : "bg-gradient-to-r from-indigo-600 to-blue-700"
        )}
      >
        <div className="relative z-10 flex items-center gap-4">
          <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
            <Trophy size={28} className={cn(user.isClubMember ? "text-white" : "text-yellow-400")} />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-lg leading-tight">
              {user.isClubMember ? "Você é Clube Travessia!" : "Clube Travessia"}
            </h4>
            <p className="text-indigo-100 text-sm">
              {user.isClubMember ? "Aproveite seus benefícios VIP" : "Desbloqueie benefícios exclusivos"}
            </p>
          </div>
        </div>
        <ChevronRight size={24} className="opacity-50 relative z-10" />
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
      </motion.button>

      {/* Scratch Cards Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-gray-900 text-lg">Suas Raspadinhas</h3>
          <span className="bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full">
            {user.scratchCards} disponíveis
          </span>
        </div>
        
        {user.scratchCards > 0 ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowScratchModal(true)}
            className="w-full bg-gradient-to-r from-orange-400 to-pink-500 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden group"
          >
            <div className="relative z-10 flex items-center gap-4">
              <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
                <Sparkles size={32} />
              </div>
              <div className="text-left">
                <h4 className="font-black text-xl">Raspadinha da Sorte</h4>
                <p className="text-orange-100 text-sm">Toque para raspar e ganhar!</p>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-32 h-full bg-white/10 skew-x-12 translate-x-10 group-hover:translate-x-0 transition-transform duration-500" />
          </motion.button>
        ) : (
          <div className="bg-gray-100 rounded-3xl p-8 text-center border-2 border-dashed border-gray-200">
            <p className="text-gray-400 font-bold">Você não tem raspadinhas no momento.</p>
            <p className="text-xs text-gray-400 mt-1">Faça um pagamento ou check-in para ganhar!</p>
          </div>
        )}
      </div>

      {/* Weekly Challenges */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-lg">Desafios da Semana</h3>
        <div className="bg-blue-900 rounded-3xl p-6 text-white space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-700 rounded-2xl flex items-center justify-center">
              <Zap size={24} className="text-yellow-400 fill-yellow-400" />
            </div>
            <div>
              <h4 className="font-bold">Jackpot Coletivo</h4>
              <p className="text-blue-300 text-xs">Meta: 1 milhão de travessias</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
              <span>Progresso Global</span>
              <span>74%</span>
            </div>
            <div className="w-full h-3 bg-blue-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-400 to-blue-300 w-[74%]" />
            </div>
          </div>
          
          <p className="text-center text-[10px] text-blue-400 font-medium italic">
            * Se a meta for batida, todos ganham 500 pontos extras!
          </p>
        </div>
      </div>

      {/* Reward Catalog */}
      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <h3 className="font-bold text-gray-900 text-lg">Catálogo de Prêmios</h3>
          <button 
            onClick={() => setShowCatalogModal(true)}
            className="text-blue-600 text-xs font-bold"
          >
            Ver tudo
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {catalogItems.slice(0, 4).map((item, i) => (
            <div key={i} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm space-y-3">
              <div className="text-4xl">{item.icon}</div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm leading-tight">{item.title}</h4>
                <p className="text-blue-600 font-black text-xs mt-1">{item.points} pts</p>
              </div>
              <button className="w-full py-2 bg-gray-50 text-gray-400 rounded-xl text-[10px] font-black uppercase tracking-widest disabled:cursor-not-allowed">
                Resgatar
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Catalog Modal */}
      <AnimatePresence>
        {showClube && <ClubeVantagens onClose={() => setShowClube(false)} />}
        {showCatalogModal && (
          <div className="fixed inset-0 z-[110] flex items-end justify-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCatalogModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white w-full max-w-md rounded-t-[40px] p-8 relative z-10 max-h-[85vh] overflow-y-auto"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-black text-gray-900">Catálogo Completo</h2>
                <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-black">
                  {user.points} pts
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {catalogItems.map((item, i) => (
                  <div key={i} className="bg-gray-50 p-5 rounded-[32px] border border-gray-100 space-y-3 relative overflow-hidden group">
                    <div className="text-4xl mb-2">{item.icon}</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm leading-tight">{item.title}</h4>
                      <p className="text-blue-600 font-black text-xs mt-1">{item.points} pts</p>
                    </div>
                    <button 
                      disabled={user.points < item.points}
                      className={cn(
                        "w-full py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                        user.points >= item.points 
                          ? "bg-blue-600 text-white shadow-lg shadow-blue-200 active:scale-95" 
                          : "bg-gray-200 text-gray-400 cursor-not-allowed"
                      )}
                    >
                      {user.points >= item.points ? 'Resgatar' : 'Pontos Insuf.'}
                    </button>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setShowCatalogModal(false)}
                className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg active:scale-95 transition-transform"
              >
                Fechar
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Scratch Modal */}
      <AnimatePresence>
        {showScratchModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeScratchModal}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="bg-white w-full max-w-sm rounded-[40px] p-8 text-center relative z-10"
            >
              <h2 className="text-2xl font-black text-gray-900 mb-6">Raspadinha</h2>
              
              <div className="relative w-full aspect-square bg-gray-100 rounded-3xl overflow-hidden mb-8">
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                  {reward ? (
                    <motion.div 
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-center space-y-4"
                    >
                      <div className="text-6xl">🎉</div>
                      <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Você ganhou</p>
                      <p className="text-3xl font-black text-blue-600">{reward}</p>
                    </motion.div>
                  ) : (
                    <div className="text-gray-300 font-bold">Passe o dedo para raspar</div>
                  )}
                </div>
                
                {!scratched && (
                  <motion.div 
                    onClick={handleScratch}
                    className="absolute inset-0 bg-gradient-to-br from-gray-400 to-gray-600 cursor-pointer flex items-center justify-center"
                  >
                    <div className="text-white/20 font-black text-4xl rotate-[-20deg]">RASPE AQUI</div>
                  </motion.div>
                )}
              </div>

              <button 
                onClick={closeScratchModal}
                className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-lg active:scale-95 transition-transform"
              >
                {scratched ? 'Fechar' : 'Sair'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Rewards;
