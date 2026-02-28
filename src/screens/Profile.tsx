import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  Shield, 
  HelpCircle, 
  LogOut, 
  ChevronRight, 
  Star, 
  MapPin, 
  Bell, 
  ArrowLeft, 
  CheckCircle2, 
  MessageCircle, 
  Smartphone, 
  Globe, 
  Moon, 
  Lock,
  Search,
  Check
} from 'lucide-react';
import { useApp } from '../AppContext';
import { cn, TERMINALS } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const Profile: React.FC = () => {
  const { user } = useApp();
  const [activeSubScreen, setActiveSubScreen] = useState<string | null>(null);
  const [favoriteTerminals, setFavoriteTerminals] = useState<string[]>(['t1', 't2']);
  const [showAddTerminal, setShowAddTerminal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const menuItems = [
    { id: 'notifications', icon: Bell, label: 'Notificações', color: 'text-blue-600 bg-blue-50' },
    { id: 'terminals', icon: MapPin, label: 'Terminais Favoritos', color: 'text-green-600 bg-green-50' },
    { id: 'security', icon: Shield, label: 'Segurança', color: 'text-purple-600 bg-purple-50' },
    { id: 'help', icon: HelpCircle, label: 'Ajuda e Suporte', color: 'text-orange-600 bg-orange-50' },
    { id: 'settings', icon: Settings, label: 'Configurações', color: 'text-gray-600 bg-gray-50' },
  ];

  const toggleFavorite = (id: string) => {
    setFavoriteTerminals(prev => 
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const renderSubScreen = () => {
    const header = (title: string) => (
      <div className="flex items-center gap-4 p-6 bg-white border-b border-gray-100 sticky top-0 z-10">
        <button 
          onClick={() => setActiveSubScreen(null)}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft size={24} className="text-gray-900" />
        </button>
        <div className="flex-1 text-center pr-10">
          <h3 className="text-xl font-black text-gray-900">{title}</h3>
        </div>
      </div>
    );

    switch (activeSubScreen) {
      case 'notifications':
        return (
          <div className="flex flex-col h-full bg-gray-50">
            {header('Notificações')}
            <div className="flex-1 p-6 space-y-6 overflow-y-auto">
              {[
                'Promoções e Ofertas',
                'Missões e Recompensas',
                'Lembrete de Check-in',
                'Última Milha (status de corrida)',
                'Atualizações do app'
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                  <span className="font-bold text-gray-800">{item}</span>
                  <button className="w-12 h-6 bg-blue-600 rounded-full relative">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                  </button>
                </div>
              ))}
              <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-blue-200 active:scale-95 transition-transform mt-8">
                Salvar preferências
              </button>
            </div>
          </div>
        );
      case 'terminals':
        const favoriteList = TERMINALS.filter(t => favoriteTerminals.includes(t.id));
        return (
          <div className="flex flex-col h-full bg-gray-50">
            {header('Terminais Favoritos')}
            <div className="flex-1 p-6 space-y-4 overflow-y-auto">
              {favoriteList.length > 0 ? (
                favoriteList.map((terminal) => (
                  <div key={terminal.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="font-black text-gray-900">{terminal.name}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">{terminal.location}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => toggleFavorite(terminal.id)}
                      className="p-2 rounded-full text-yellow-400 transition-colors"
                    >
                      <Star size={24} fill="currentColor" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-gray-200">
                  <p className="text-gray-400 font-bold">Nenhum terminal favoritado</p>
                </div>
              )}
              <button 
                onClick={() => setShowAddTerminal(true)}
                className="w-full bg-green-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-green-200 active:scale-95 transition-transform mt-8"
              >
                Adicionar terminal
              </button>

              <AnimatePresence>
                {showAddTerminal && (
                  <motion.div 
                    initial={{ opacity: 0, y: '100%' }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: '100%' }}
                    className="fixed inset-0 z-[200] bg-white flex flex-col"
                  >
                    <div className="p-4 border-b border-gray-100 flex items-center gap-4">
                      <button onClick={() => setShowAddTerminal(false)} className="p-2 hover:bg-gray-100 rounded-full">
                        <ArrowLeft size={24} />
                      </button>
                      <div className="flex-1 text-center pr-10">
                        <h2 className="text-xl font-black text-gray-900">Adicionar Terminal</h2>
                      </div>
                    </div>
                    <div className="p-6 space-y-6 flex-1 overflow-y-auto">
                      <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input 
                          type="text" 
                          placeholder="Buscar terminal..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 font-medium focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <div className="space-y-4">
                        {TERMINALS.filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase())).map(terminal => (
                          <button 
                            key={terminal.id}
                            onClick={() => {
                              toggleFavorite(terminal.id);
                              setShowAddTerminal(false);
                            }}
                            className="w-full bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between text-left"
                          >
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center">
                                <MapPin size={20} />
                              </div>
                              <div>
                                <p className="font-black text-gray-900">{terminal.name}</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase">{terminal.location}</p>
                              </div>
                            </div>
                            <div className={cn(
                              "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                              favoriteTerminals.includes(terminal.id) ? "border-green-600 bg-green-600 text-white" : "border-gray-200"
                            )}>
                              {favoriteTerminals.includes(terminal.id) && <Check size={14} />}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );
      case 'security':
        return (
          <div className="flex flex-col h-full bg-gray-50">
            {header('Segurança')}
            <div className="flex-1 p-6 space-y-6 overflow-y-auto">
              <div className="space-y-4">
                {[
                  { label: 'Alterar senha', icon: Lock },
                  { label: 'Biometria', icon: Smartphone, toggle: true },
                  { label: 'Dispositivos conectados', icon: Smartphone, list: true },
                  { label: 'Sair de todos os dispositivos', icon: LogOut }
                ].map((item, i) => (
                  <div key={i} className="w-full flex items-center justify-between bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                        <item.icon size={20} />
                      </div>
                      <span className="font-bold text-gray-800">{item.label}</span>
                    </div>
                    {item.toggle ? (
                      <button className="w-12 h-6 bg-blue-600 rounded-full relative">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                      </button>
                    ) : item.list ? (
                      <div className="flex flex-col items-end">
                        <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase">2 ativos</span>
                        <ChevronRight size={20} className="text-gray-300" />
                      </div>
                    ) : (
                      <ChevronRight size={20} className="text-gray-300" />
                    )}
                  </div>
                ))}
              </div>
              <button className="w-full bg-purple-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-purple-200 active:scale-95 transition-transform mt-8">
                Salvar
              </button>
            </div>
          </div>
        );
      case 'help':
        return (
          <div className="flex flex-col h-full bg-gray-50">
            {header('Ajuda e Suporte')}
            <div className="flex-1 p-6 space-y-6 overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'FAQ', icon: HelpCircle, color: 'bg-blue-50 text-blue-600' },
                  { label: 'Falar com suporte', icon: MessageCircle, color: 'bg-green-50 text-green-600', subtitle: 'WhatsApp em breve' },
                ].map((item, i) => (
                  <button key={i} className={cn("p-6 rounded-3xl flex flex-col items-center gap-3 shadow-sm border border-gray-100", item.color)}>
                    <item.icon size={32} />
                    <div className="text-center">
                      <span className="font-black text-xs uppercase tracking-wider block">{item.label}</span>
                      {item.subtitle && <span className="text-[8px] font-bold opacity-70 block mt-1">{item.subtitle}</span>}
                    </div>
                  </button>
                ))}
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-orange-600">
                  <HelpCircle size={24} />
                  <h4 className="font-black">Reportar problema</h4>
                </div>
                <textarea 
                  placeholder="Descreva seu problema..."
                  className="w-full h-32 bg-gray-50 border border-gray-100 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button className="w-full bg-orange-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest active:scale-95 transition-transform">
                  Enviar
                </button>
              </div>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="flex flex-col h-full bg-gray-50">
            {header('Configurações')}
            <div className="flex-1 p-6 space-y-6 overflow-y-auto">
              <div className="space-y-4">
                {[
                  { label: 'Tema (Claro/Escuro)', icon: Moon, toggle: true },
                  { label: 'Idioma: Português', icon: Globe },
                  { label: 'Privacidade', icon: Shield },
                  { label: 'Termos e Política', icon: HelpCircle }
                ].map((item, i) => (
                  <button key={i} className="w-full flex items-center justify-between bg-white p-5 rounded-2xl border border-gray-100 shadow-sm active:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gray-100 text-gray-600 rounded-xl flex items-center justify-center">
                        <item.icon size={20} />
                      </div>
                      <span className="font-bold text-gray-800">{item.label}</span>
                    </div>
                    {item.toggle ? (
                      <div className="w-12 h-6 bg-gray-200 rounded-full relative">
                        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                      </div>
                    ) : (
                      <ChevronRight size={20} className="text-gray-300" />
                    )}
                  </button>
                ))}
              </div>
              <button className="w-full bg-gray-900 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-gray-200 active:scale-95 transition-transform mt-8">
                Salvar
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative h-full overflow-hidden">
      <AnimatePresence mode="wait">
        {!activeSubScreen ? (
          <motion.div 
            key="profile-main"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="pb-24 pt-6 px-4 space-y-8 overflow-y-auto h-full bg-gray-50"
          >
            {/* Profile Header */}
            <div className="flex flex-col items-center text-center space-y-4 pt-4">
              <div className="relative">
                {user.avatar ? (
                  <img 
                    src={user.avatar} 
                    alt={user.name} 
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl shadow-blue-200"
                  />
                ) : (
                  <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white font-black text-4xl shadow-xl shadow-blue-200">
                    {user.name[0]}
                  </div>
                )}
                <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-white p-2 rounded-full border-4 border-gray-50 shadow-lg">
                  <Star size={16} fill="currentColor" />
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-black text-gray-900">{user.name}</h2>
                <p className="text-gray-500 font-medium">Membro desde Jan 2024</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Pontos', value: user.points, color: 'text-blue-600' },
                { label: 'Nível', value: user.level, color: 'text-purple-600' },
                { label: 'Streak', value: `${user.streak}d`, color: 'text-orange-600' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-center space-y-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                  <p className={cn("text-lg font-black", stat.color)}>{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Subscription Club Banner */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <div>
                  <h4 className="font-black text-xl">Clube Travessia</h4>
                  <p className="text-blue-100 text-sm">Ganhe 2x mais pontos em cada viagem!</p>
                </div>
                <button className="bg-white text-blue-600 px-6 py-3 rounded-2xl font-bold text-sm shadow-xl shadow-blue-900/20 active:scale-95 transition-transform">
                  Assinar por R$ 9,90/mês
                </button>
              </div>
              <Star size={120} className="text-white/10 absolute -right-8 -bottom-8 rotate-12" />
            </div>

            {/* Menu List */}
            <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
              {menuItems.map((item, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveSubScreen(item.id)}
                  className={cn(
                    "w-full flex items-center justify-between p-5 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer",
                    i !== menuItems.length - 1 && "border-b border-gray-50"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", item.color)}>
                      <item.icon size={20} />
                    </div>
                    <span className="font-bold text-gray-800">{item.label}</span>
                  </div>
                  <ChevronRight size={20} className="text-gray-300" />
                </button>
              ))}
            </div>

            {/* Logout Button */}
            <button className="w-full flex items-center justify-center gap-3 p-5 text-red-500 font-bold bg-red-50 rounded-2xl active:scale-95 transition-transform">
              <LogOut size={20} />
              Sair da Conta
            </button>

            <div className="text-center pb-8">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Versão 2.4.0 (Beta)</p>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="profile-subscreen"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute inset-0 z-50 overflow-hidden"
          >
            {renderSubScreen()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Profile;
