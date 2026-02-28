import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Umbrella, 
  ChevronRight, 
  MapPin, 
  CheckCircle2, 
  Zap, 
  Plus, 
  Minus, 
  ShoppingBag, 
  QrCode, 
  Info,
  AlertCircle,
  Clock,
  Navigation,
  Star,
  Flame,
  Wallet,
  Check
} from 'lucide-react';
import { useApp } from '../AppContext';
import { 
  cn, 
  PRAIA_KITS, 
  PRAIA_PRODUCTS, 
  PRAIA_PIERS,
  PraiaKit,
  PraiaProduct,
  PraiaPier
} from '../lib/utils';
import confetti from 'canvas-confetti';

interface PraiaExpressProps {
  onClose: () => void;
}

type View = 'main' | 'checkout' | 'success';
type Tab = 'kits' | 'monte' | 'repor';

const PraiaExpress: React.FC<PraiaExpressProps> = ({ onClose }) => {
  const { user, addPoints, payWithBalance } = useApp();
  const [view, setView] = useState<View>('main');
  const [activeTab, setActiveTab] = useState<Tab>('kits');
  const [selectedPierId, setSelectedPierId] = useState<string>(PRAIA_PIERS[0].id);
  
  // Cart state
  const [cart, setCart] = useState<{ id: string; quantity: number; type: 'kit' | 'product' }[]>([]);
  
  // Monte seu kit state
  const [builderStep, setBuilderStep] = useState(1);
  const [builderBase, setBuilderBase] = useState<string | null>(null);
  const [builderDrinks, setBuilderDrinks] = useState<{ id: string; quantity: number }[]>([]);
  const [builderFood, setBuilderFood] = useState<{ id: string; quantity: number }[]>([]);
  const [builderExtras, setBuilderExtras] = useState<{ id: string; quantity: number }[]>([]);

  const selectedPier = useMemo(() => PRAIA_PIERS.find(p => p.id === selectedPierId)!, [selectedPierId]);

  const totalAmount = useMemo(() => {
    let total = 0;
    cart.forEach(item => {
      if (item.type === 'kit') {
        const kit = PRAIA_KITS.find(k => k.id === item.id);
        if (kit) total += kit.price * item.quantity;
      } else {
        const product = PRAIA_PRODUCTS.find(p => p.id === item.id);
        if (product) total += product.price * item.quantity;
      }
    });
    return total;
  }, [cart]);

  const totalPoints = useMemo(() => {
    let points = 0;
    cart.forEach(item => {
      if (item.type === 'kit') {
        const kit = PRAIA_KITS.find(k => k.id === item.id);
        if (kit) points += kit.points * item.quantity;
      } else {
        const product = PRAIA_PRODUCTS.find(p => p.id === item.id);
        if (product) points += product.points * item.quantity;
      }
    });
    return points;
  }, [cart]);

  const hasReturnable = useMemo(() => {
    return cart.some(item => {
      if (item.type === 'kit') {
        return PRAIA_KITS.find(k => k.id === item.id)?.isReturnable;
      }
      return false;
    }) || builderBase === 'cooler' || builderBase === 'comfort';
  }, [cart, builderBase]);

  const depositAmount = hasReturnable ? 50 : 0;

  const handleAddToCart = (id: string, type: 'kit' | 'product') => {
    setCart(prev => {
      const existing = prev.find(item => item.id === id && item.type === type);
      if (existing) {
        return prev.map(item => item.id === id && item.type === type ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id, quantity: 1, type }];
    });
  };

  const handleRemoveFromCart = (id: string, type: 'kit' | 'product') => {
    setCart(prev => {
      const existing = prev.find(item => item.id === id && item.type === type);
      if (existing && existing.quantity > 1) {
        return prev.map(item => item.id === id && item.type === type ? { ...item, quantity: item.quantity - 1 } : item);
      }
      return prev.filter(item => !(item.id === id && item.type === type));
    });
  };

  const handleFinalizePurchase = () => {
    const total = totalAmount + depositAmount;
    const success = payWithBalance(total, `Praia Express - ${selectedPier.name}`);
    
    if (success) {
      addPoints(totalPoints);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      });
      setView('success');
    } else {
      alert('Saldo insuficiente na carteira.');
    }
  };

  const renderHeader = (title: string) => (
    <div className="p-4 border-b border-gray-100 flex items-center gap-4 bg-white sticky top-0 z-50">
      <button onClick={() => {
        if (view === 'main') onClose();
        else if (view === 'checkout') setView('main');
        else if (view === 'success') onClose();
      }} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
        <ArrowLeft size={24} />
      </button>
      <h2 className="text-xl font-black text-gray-900">{title}</h2>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[150] bg-white flex flex-col overflow-hidden">
      <AnimatePresence mode="wait">
        {view === 'main' && (
          <motion.div 
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col h-full"
          >
            {renderHeader('Praia Express')}
            
            <div className="flex-1 overflow-y-auto pb-32">
              {/* Hero Section */}
              <div className="p-6 bg-gradient-to-br from-orange-400 to-red-500 text-white space-y-4">
                <div className="space-y-1">
                  <h3 className="text-3xl font-black leading-tight">Chegue na praia com tudo pronto. ☀️</h3>
                  <p className="text-orange-50 font-medium">Você compra no app, retira no pier e ganha pontos.</p>
                </div>
                
                {/* Pier Selector */}
                <div className="space-y-3">
                  <p className="text-xs font-black uppercase tracking-widest opacity-80">Local de Retirada</p>
                  <div className="grid grid-cols-1 gap-2">
                    {PRAIA_PIERS.map(pier => (
                      <button 
                        key={pier.id}
                        onClick={() => setSelectedPierId(pier.id)}
                        className={cn(
                          "flex items-center gap-3 p-4 rounded-2xl border-2 transition-all text-left",
                          selectedPierId === pier.id 
                            ? "bg-white border-white text-orange-600 shadow-lg" 
                            : "bg-white/10 border-white/20 text-white"
                        )}
                      >
                        <MapPin size={20} className={selectedPierId === pier.id ? "text-orange-500" : "text-white/60"} />
                        <div className="flex-1">
                          <p className="font-bold text-sm">{pier.name}</p>
                          <p className={cn("text-[10px] font-medium", selectedPierId === pier.id ? "text-orange-400" : "text-white/40")}>{pier.location}</p>
                        </div>
                        {selectedPierId === pier.id && <CheckCircle2 size={20} />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Status Block */}
                <div className="flex items-center justify-between bg-black/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-[10px] font-black uppercase">
                      <span>Hoje: gelo disponível</span>
                      <CheckCircle2 size={12} className="text-green-300" />
                    </div>
                    <div className="w-px h-4 bg-white/20" />
                    <div className="flex items-center gap-1 text-[10px] font-black uppercase">
                      <span>Retirada rápida</span>
                      <Zap size={12} className="text-yellow-300" />
                    </div>
                  </div>
                  <p className="text-[10px] font-bold text-white/60">Ganhe pontos em toda compra</p>
                </div>
              </div>

              {/* Tabs */}
              <div className="sticky top-0 z-40 bg-white border-b border-gray-100 flex p-1">
                {(['kits', 'monte', 'repor'] as Tab[]).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all",
                      activeTab === tab ? "bg-orange-500 text-white shadow-lg shadow-orange-200" : "text-gray-400"
                    )}
                  >
                    {tab === 'kits' ? 'Kits Prontos' : tab === 'monte' ? 'Monte Seu Kit' : 'Repor na Praia'}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-4">
                {activeTab === 'kits' && (
                  <div className="space-y-8">
                    {/* Daily Offers Carousel */}
                    <div className="space-y-4">
                      <h4 className="font-black text-gray-900 text-lg flex items-center gap-2">
                        <Star size={20} className="text-yellow-500 fill-yellow-500" />
                        Ofertas do Dia
                      </h4>
                      <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
                        {[
                          { title: 'Combo Cerveja + Gelo', img: 'https://lh3.googleusercontent.com/d/1qmwgz34oRgbEU-7sfRVpsF-gvfkjlbJv', price: 'R$ 44,90' },
                          { title: 'Açaí + Água de coco', img: 'https://lh3.googleusercontent.com/d/11FppklcbjbYQIgcQlQDjB11YA5KFzw_H', price: 'R$ 24,90' },
                          { title: 'Petisco completo', img: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=400&h=300', price: 'R$ 34,90' },
                        ].map((offer, i) => (
                          <div key={i} className="min-w-[280px] relative rounded-3xl overflow-hidden aspect-[16/9] group cursor-pointer">
                            <img src={offer.img} alt={offer.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
                              <h5 className="text-white font-black text-lg">{offer.title}</h5>
                              <p className="text-orange-400 font-black">{offer.price}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Kits do Dia */}
                    <div className="space-y-4">
                      <h4 className="font-black text-gray-900 text-lg flex items-center gap-2">
                        <Flame size={20} className="text-red-500" />
                        Kits do Dia 🔥
                      </h4>
                      <div className="grid grid-cols-1 gap-6">
                        {PRAIA_KITS.map(kit => (
                          <div key={kit.id} className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                            <div className="relative h-48">
                              <img src={kit.image} alt={kit.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              {kit.label && (
                                <span className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                                  {kit.label}
                                </span>
                              )}
                              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                                <Zap size={12} className="text-orange-500" />
                                <span className="text-[10px] font-black text-gray-900">+{kit.points} pts</span>
                              </div>
                            </div>
                            <div className="p-6 space-y-4">
                              <div>
                                <h5 className="text-xl font-black text-gray-900">{kit.name}</h5>
                                <p className="text-sm text-gray-500 font-medium">{kit.description}</p>
                              </div>
                              {kit.isReturnable && (
                                <div className="flex items-center gap-2 text-blue-600 bg-blue-50 p-3 rounded-2xl">
                                  <Info size={16} />
                                  <p className="text-[10px] font-bold uppercase">Inclui itens retornáveis (caução)</p>
                                </div>
                              )}
                              <div className="flex items-center justify-between pt-2">
                                <div>
                                  <p className="text-[10px] text-gray-400 font-black uppercase">A partir de</p>
                                  <p className="text-2xl font-black text-orange-600">R$ {kit.price.toFixed(2)}</p>
                                </div>
                                <button 
                                  onClick={() => handleAddToCart(kit.id, 'kit')}
                                  className="bg-orange-500 text-white px-8 py-4 rounded-2xl font-black shadow-lg shadow-orange-200 active:scale-95 transition-transform"
                                >
                                  COMPRAR
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Avulsos mais pedidos */}
                    <div className="space-y-4">
                      <h4 className="font-black text-gray-900 text-lg">Avulsos mais pedidos</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {PRAIA_PRODUCTS.map(product => (
                          <div key={product.id} className="bg-gray-50 p-4 rounded-3xl border border-gray-100 space-y-3">
                            <div className="aspect-square rounded-2xl overflow-hidden bg-white">
                              <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>
                            <div className="space-y-1">
                              <p className="font-bold text-gray-900 text-sm truncate">{product.name}</p>
                              <p className="text-orange-600 font-black">R$ {product.price.toFixed(2)}</p>
                              <p className="text-[10px] text-gray-400 font-bold uppercase">Ganhe +{product.points} pts</p>
                            </div>
                            <button 
                              onClick={() => handleAddToCart(product.id, 'product')}
                              className="w-full py-2 bg-white border border-gray-200 rounded-xl font-bold text-xs text-gray-600 hover:border-orange-500 hover:text-orange-600 transition-colors"
                            >
                              Adicionar
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'monte' && (
                  <div className="space-y-8">
                    {/* Builder Steps */}
                    <div className="flex items-center justify-between px-4">
                      {[1, 2, 3, 4].map(step => (
                        <div key={step} className="flex flex-col items-center gap-2">
                          <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center font-black text-xs transition-all",
                            builderStep === step ? "bg-orange-500 text-white scale-110" : 
                            builderStep > step ? "bg-green-500 text-white" : "bg-gray-100 text-gray-400"
                          )}>
                            {builderStep > step ? <Check size={16} /> : step}
                          </div>
                          <span className={cn("text-[8px] font-black uppercase tracking-widest", builderStep === step ? "text-orange-500" : "text-gray-400")}>
                            {step === 1 ? 'Base' : step === 2 ? 'Bebidas' : step === 3 ? 'Comidas' : 'Extras'}
                          </span>
                        </div>
                      ))}
                    </div>

                    {builderStep === 1 && (
                      <div className="space-y-6">
                        <h4 className="text-xl font-black text-gray-900">Escolha sua base</h4>
                        <div className="space-y-3">
                          {[
                            { id: 'none', label: 'Só itens avulsos', icon: ShoppingBag, desc: 'Sem itens retornáveis' },
                            { id: 'cooler', label: 'Kit com cooler (retornável)', icon: ShoppingBag, desc: 'Caução obrigatória: R$ 30', deposit: 30 },
                            { id: 'comfort', label: 'Kit com cadeira + guarda-sol (retornáveis)', icon: Umbrella, desc: 'Caução obrigatória: R$ 50', deposit: 50 },
                          ].map(base => (
                            <button
                              key={base.id}
                              onClick={() => {
                                setBuilderBase(base.id);
                                setBuilderStep(2);
                              }}
                              className={cn(
                                "w-full p-6 rounded-3xl border-2 flex items-center gap-4 transition-all text-left",
                                builderBase === base.id ? "border-orange-500 bg-orange-50" : "border-gray-100 bg-white"
                              )}
                            >
                              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center", builderBase === base.id ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-400")}>
                                <base.icon size={28} />
                              </div>
                              <div className="flex-1">
                                <p className="font-black text-gray-900">{base.label}</p>
                                <p className="text-xs text-gray-500 font-medium">{base.desc}</p>
                              </div>
                              <ChevronRight size={20} className="text-gray-300" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {builderStep === 2 && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xl font-black text-gray-900">Escolha bebidas</h4>
                          <button onClick={() => setBuilderStep(3)} className="text-orange-600 font-black text-xs uppercase">Pular</button>
                        </div>
                        <div className="space-y-3">
                          {PRAIA_PRODUCTS.filter(p => ['p1', 'p2', 'p3', 'p4'].includes(p.id)).map(product => {
                            const qty = builderDrinks.find(d => d.id === product.id)?.quantity || 0;
                            return (
                              <div key={product.id} className="bg-white p-4 rounded-3xl border border-gray-100 flex items-center gap-4">
                                <img src={product.image} alt={product.name} className="w-16 h-16 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                                <div className="flex-1">
                                  <p className="font-bold text-gray-900">{product.name}</p>
                                  <p className="text-orange-600 font-black text-sm">R$ {product.price.toFixed(2)}</p>
                                </div>
                                <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-1">
                                  <button 
                                    onClick={() => setBuilderDrinks(prev => {
                                      const existing = prev.find(d => d.id === product.id);
                                      if (existing && existing.quantity > 0) {
                                        return prev.map(d => d.id === product.id ? { ...d, quantity: d.quantity - 1 } : d);
                                      }
                                      return prev;
                                    })}
                                    className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-gray-400 shadow-sm"
                                  >
                                    <Minus size={16} />
                                  </button>
                                  <span className="w-4 text-center font-black text-gray-900">{qty}</span>
                                  <button 
                                    onClick={() => setBuilderDrinks(prev => {
                                      const existing = prev.find(d => d.id === product.id);
                                      if (existing) {
                                        return prev.map(d => d.id === product.id ? { ...d, quantity: d.quantity + 1 } : d);
                                      }
                                      return [...prev, { id: product.id, quantity: 1 }];
                                    })}
                                    className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-orange-600 shadow-sm"
                                  >
                                    <Plus size={16} />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <button 
                          onClick={() => setBuilderStep(3)}
                          className="w-full py-5 bg-orange-500 text-white rounded-3xl font-black shadow-lg shadow-orange-200"
                        >
                          Continuar
                        </button>
                      </div>
                    )}

                    {builderStep === 3 && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xl font-black text-gray-900">Escolha comidas</h4>
                          <button onClick={() => setBuilderStep(4)} className="text-orange-600 font-black text-xs uppercase">Pular</button>
                        </div>
                        <div className="space-y-3">
                          {PRAIA_PRODUCTS.filter(p => ['p6', 'p7', 'p8', 'p9', 'p10'].includes(p.id)).map(product => {
                            const qty = builderFood.find(d => d.id === product.id)?.quantity || 0;
                            return (
                              <div key={product.id} className="bg-white p-4 rounded-3xl border border-gray-100 flex items-center gap-4">
                                <img src={product.image} alt={product.name} className="w-16 h-16 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                                <div className="flex-1">
                                  <p className="font-bold text-gray-900">{product.name}</p>
                                  <p className="text-orange-600 font-black text-sm">R$ {product.price.toFixed(2)}</p>
                                </div>
                                <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-1">
                                  <button 
                                    onClick={() => setBuilderFood(prev => {
                                      const existing = prev.find(d => d.id === product.id);
                                      if (existing && existing.quantity > 0) {
                                        return prev.map(d => d.id === product.id ? { ...d, quantity: d.quantity - 1 } : d);
                                      }
                                      return prev;
                                    })}
                                    className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-gray-400 shadow-sm"
                                  >
                                    <Minus size={16} />
                                  </button>
                                  <span className="w-4 text-center font-black text-gray-900">{qty}</span>
                                  <button 
                                    onClick={() => setBuilderFood(prev => {
                                      const existing = prev.find(d => d.id === product.id);
                                      if (existing) {
                                        return prev.map(d => d.id === product.id ? { ...d, quantity: d.quantity + 1 } : d);
                                      }
                                      return [...prev, { id: product.id, quantity: 1 }];
                                    })}
                                    className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-orange-600 shadow-sm"
                                  >
                                    <Plus size={16} />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <button 
                          onClick={() => setBuilderStep(4)}
                          className="w-full py-5 bg-orange-500 text-white rounded-3xl font-black shadow-lg shadow-orange-200"
                        >
                          Continuar
                        </button>
                      </div>
                    )}

                    {builderStep === 4 && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xl font-black text-gray-900">Extras</h4>
                          <button onClick={() => {
                            // Add all builder items to cart
                            const newItems: { id: string; quantity: number; type: 'kit' | 'product' }[] = [];
                            builderDrinks.forEach(d => d.quantity > 0 && newItems.push({ id: d.id, quantity: d.quantity, type: 'product' }));
                            builderFood.forEach(f => f.quantity > 0 && newItems.push({ id: f.id, quantity: f.quantity, type: 'product' }));
                            builderExtras.forEach(e => e.quantity > 0 && newItems.push({ id: e.id, quantity: e.quantity, type: 'product' }));
                            setCart(prev => [...prev, ...newItems]);
                            setView('checkout');
                          }} className="text-orange-600 font-black text-xs uppercase">Finalizar</button>
                        </div>
                        <div className="space-y-3">
                          {PRAIA_PRODUCTS.filter(p => ['p5'].includes(p.id)).map(product => {
                            const qty = builderExtras.find(d => d.id === product.id)?.quantity || 0;
                            return (
                              <div key={product.id} className="bg-white p-4 rounded-3xl border border-gray-100 flex items-center gap-4">
                                <img src={product.image} alt={product.name} className="w-16 h-16 rounded-2xl object-cover" referrerPolicy="no-referrer" />
                                <div className="flex-1">
                                  <p className="font-bold text-gray-900">{product.name}</p>
                                  <p className="text-orange-600 font-black text-sm">R$ {product.price.toFixed(2)}</p>
                                </div>
                                <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-1">
                                  <button 
                                    onClick={() => setBuilderExtras(prev => {
                                      const existing = prev.find(d => d.id === product.id);
                                      if (existing && existing.quantity > 0) {
                                        return prev.map(d => d.id === product.id ? { ...d, quantity: d.quantity - 1 } : d);
                                      }
                                      return prev;
                                    })}
                                    className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-gray-400 shadow-sm"
                                  >
                                    <Minus size={16} />
                                  </button>
                                  <span className="w-4 text-center font-black text-gray-900">{qty}</span>
                                  <button 
                                    onClick={() => setBuilderExtras(prev => {
                                      const existing = prev.find(d => d.id === product.id);
                                      if (existing) {
                                        return prev.map(d => d.id === product.id ? { ...d, quantity: d.quantity + 1 } : d);
                                      }
                                      return [...prev, { id: product.id, quantity: 1 }];
                                    })}
                                    className="w-8 h-8 rounded-xl bg-white flex items-center justify-center text-orange-600 shadow-sm"
                                  >
                                    <Plus size={16} />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <div className="bg-gray-50 p-6 rounded-3xl space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-500 font-bold">Total do Kit</span>
                            <span className="text-xl font-black text-gray-900">R$ {totalAmount.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-500 font-bold">Pontos</span>
                            <span className="text-orange-600 font-black">Ganhe +{totalPoints}</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => {
                            const newItems: { id: string; quantity: number; type: 'kit' | 'product' }[] = [];
                            builderDrinks.forEach(d => d.quantity > 0 && newItems.push({ id: d.id, quantity: d.quantity, type: 'product' }));
                            builderFood.forEach(f => f.quantity > 0 && newItems.push({ id: f.id, quantity: f.quantity, type: 'product' }));
                            builderExtras.forEach(e => e.quantity > 0 && newItems.push({ id: e.id, quantity: e.quantity, type: 'product' }));
                            setCart(prev => [...prev, ...newItems]);
                            setView('checkout');
                          }}
                          className="w-full py-5 bg-orange-500 text-white rounded-3xl font-black shadow-lg shadow-orange-200"
                        >
                          IR PARA PAGAMENTO
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'repor' && (
                  <div className="space-y-8">
                    <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 space-y-2">
                      <h4 className="font-black text-blue-900">Já está na areia?</h4>
                      <p className="text-sm text-blue-700 font-medium">Peça reposição. Entrega rápida dentro do raio do pier.</p>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-black text-gray-900">Onde você está?</h4>
                      <div className="space-y-2">
                        <button className="w-full p-4 bg-white border border-gray-100 rounded-2xl flex items-center gap-3 text-left">
                          <Navigation size={20} className="text-blue-500" />
                          <span className="font-bold text-gray-900">Usar minha localização</span>
                        </button>
                        <button className="w-full p-4 bg-white border border-gray-100 rounded-2xl flex items-center gap-3 text-left">
                          <MapPin size={20} className="text-gray-400" />
                          <span className="font-bold text-gray-400">Inserir ponto de referência</span>
                        </button>
                      </div>
                      <div className="flex items-center gap-2 text-green-600 text-xs font-black uppercase">
                        <Clock size={14} />
                        <span>Entrega em 10–25 min</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-black text-gray-900">Itens de Reposição</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {PRAIA_PRODUCTS.filter(p => ['p1', 'p2', 'p5', 'p6', 'p8', 'p4'].includes(p.id)).map(product => (
                          <div key={product.id} className="bg-white p-4 rounded-3xl border border-gray-100 space-y-3">
                            <img src={product.image} alt={product.name} className="w-full aspect-square object-cover rounded-2xl" referrerPolicy="no-referrer" />
                            <div className="space-y-1">
                              <p className="font-bold text-gray-900 text-sm truncate">{product.name}</p>
                              <p className="text-orange-600 font-black">R$ {product.price.toFixed(2)}</p>
                            </div>
                            <button 
                              onClick={() => handleAddToCart(product.id, 'product')}
                              className="w-full py-2 bg-gray-50 rounded-xl font-bold text-xs text-gray-600"
                            >
                              Adicionar
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <button 
                        onClick={() => setView('checkout')}
                        className="w-full py-5 bg-orange-500 text-white rounded-3xl font-black shadow-lg shadow-orange-200"
                      >
                        PEDIR REPOSIÇÃO
                      </button>
                      <p className="text-[10px] text-gray-400 font-bold uppercase text-center">Disponível apenas em raio próximo ao pier.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && view === 'main' && (
              <div className="fixed bottom-20 left-4 right-4 z-50">
                <button 
                  onClick={() => setView('checkout')}
                  className="w-full bg-gray-900 text-white p-6 rounded-[32px] shadow-2xl flex items-center justify-between group active:scale-95 transition-transform"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-2 rounded-xl">
                      <ShoppingBag size={24} />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-white/60 uppercase tracking-widest">{cart.length} {cart.length === 1 ? 'item' : 'itens'}</p>
                      <p className="text-lg font-black">R$ {totalAmount.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm uppercase tracking-widest">Checkout</span>
                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              </div>
            )}
          </motion.div>
        )}

        {view === 'checkout' && (
          <motion.div 
            key="checkout"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex flex-col h-full bg-gray-50"
          >
            {renderHeader('Checkout')}
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6 pb-32">
              {/* Order Summary */}
              <div className="bg-white rounded-[32px] p-6 border border-gray-100 shadow-sm space-y-4">
                <h4 className="font-black text-gray-900">Resumo do Pedido</h4>
                <div className="space-y-3">
                  {cart.map((item, i) => {
                    const data = item.type === 'kit' 
                      ? PRAIA_KITS.find(k => k.id === item.id)
                      : PRAIA_PRODUCTS.find(p => p.id === item.id);
                    if (!data) return null;
                    return (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 bg-gray-100 rounded-lg flex items-center justify-center text-xs font-black text-gray-500">{item.quantity}x</span>
                          <span className="font-bold text-gray-700 text-sm">{data.name}</span>
                        </div>
                        <span className="font-black text-gray-900 text-sm">R$ {(data.price * item.quantity).toFixed(2)}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="h-px bg-gray-100" />
                <div className="flex justify-between items-center pt-2">
                  <span className="text-gray-500 font-bold">Subtotal</span>
                  <span className="font-black text-gray-900">R$ {totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Pickup Info */}
              <div className="bg-white rounded-[32px] p-6 border border-gray-100 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase">Local de Retirada</p>
                    <p className="font-black text-gray-900">{selectedPier.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase">Horário Estimado</p>
                    <p className="font-black text-gray-900">Retire em 5–10 min</p>
                  </div>
                </div>
              </div>

              {/* Deposit Block (Caução) */}
              {hasReturnable && (
                <div className="bg-blue-50 rounded-[32px] p-6 border border-blue-100 space-y-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="text-blue-600 shrink-0" size={24} />
                    <div className="space-y-1">
                      <h4 className="font-black text-blue-900">Caução de Itens Retornáveis</h4>
                      <p className="text-2xl font-black text-blue-600">R$ {depositAmount.toFixed(2)}</p>
                    </div>
                  </div>
                  <p className="text-xs text-blue-700 font-medium leading-relaxed">
                    Devolvendo no pier, o estorno é automático no app. Se não devolver, a caução é retida.
                  </p>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-6 h-6 rounded-lg border-2 border-blue-200 flex items-center justify-center group-hover:border-blue-400 transition-colors">
                      <Check size={16} className="text-blue-600" />
                    </div>
                    <span className="text-xs font-black text-blue-900 uppercase">Entendi as regras de caução</span>
                  </label>
                </div>
              )}

              {/* Payment Method */}
              <div className="bg-white rounded-[32px] p-6 border border-gray-100 shadow-sm space-y-4">
                <h4 className="font-black text-gray-900">Forma de Pagamento</h4>
                <div className="space-y-2">
                  {[
                    { id: 'balance', label: 'Saldo do App', icon: Wallet, desc: `R$ ${user.balance.toFixed(2)} disponível` },
                    { id: 'pix', label: 'PIX', icon: Zap, desc: 'Aprovação instantânea' },
                    { id: 'card', label: 'Cartão Salvo', icon: ShoppingBag, desc: '**** 4512' },
                  ].map(method => (
                    <button 
                      key={method.id}
                      className={cn(
                        "w-full p-4 rounded-2xl border-2 flex items-center gap-3 transition-all text-left",
                        method.id === 'balance' ? "border-orange-500 bg-orange-50" : "border-gray-100 bg-white"
                      )}
                    >
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", method.id === 'balance' ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-400")}>
                        <method.icon size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-gray-900 text-sm">{method.label}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">{method.desc}</p>
                      </div>
                      {method.id === 'balance' && <CheckCircle2 size={20} className="text-orange-500" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Points Display */}
              <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-500 text-white rounded-xl flex items-center justify-center">
                    <Star size={20} />
                  </div>
                  <span className="font-black text-orange-900 text-sm">Pontos do pedido</span>
                </div>
                <span className="font-black text-orange-600">+{totalPoints} pts</span>
              </div>
            </div>

            {/* Sticky Footer Button */}
            <div className="p-6 bg-white border-t border-gray-100 sticky bottom-0 z-50">
              <button 
                onClick={handleFinalizePurchase}
                className="w-full py-5 bg-orange-500 text-white rounded-[24px] font-black text-lg shadow-xl shadow-orange-200 active:scale-95 transition-transform"
              >
                FINALIZAR COMPRA (R$ {(totalAmount + depositAmount).toFixed(2)})
              </button>
              <div className="h-4" /> {/* Safe area spacer */}
            </div>
          </motion.div>
        )}

        {view === 'success' && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col h-full bg-white"
          >
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-8">
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-[32px] flex items-center justify-center shadow-lg shadow-green-100">
                <CheckCircle2 size={48} />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-black text-gray-900">Pedido Confirmado!</h3>
                <p className="text-gray-500">Seu kit já está sendo preparado para retirada.</p>
              </div>

              {/* Withdrawal Info */}
              <div className="w-full bg-gray-50 rounded-[40px] p-8 space-y-6 border border-gray-100">
                <div className="space-y-2">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest">QR Code de Retirada</p>
                  <div className="bg-white p-6 rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center">
                    <QrCode size={160} className="text-gray-800" />
                  </div>
                </div>
                
                <div className="space-y-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-orange-500 shadow-sm">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Local</p>
                      <p className="font-black text-gray-900">{selectedPier.name} — Balcão Praia Express</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-500 shadow-sm">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">Prazo de Devolução</p>
                      <p className="font-black text-gray-900">Até às 19:00 de hoje</p>
                    </div>
                  </div>
                </div>

                <button className="w-full py-4 bg-white border border-gray-200 rounded-2xl font-black text-sm text-gray-600">
                  Ver regras de devolução
                </button>
              </div>

              <button 
                onClick={onClose}
                className="w-full py-5 bg-gray-900 text-white rounded-[24px] font-black text-lg shadow-xl"
              >
                Voltar ao Início
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PraiaExpress;
