import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  ShoppingBag, 
  Smartphone, 
  Star, 
  Tag, 
  ChevronRight, 
  Search, 
  CreditCard, 
  QrCode, 
  CheckCircle2,
  Clock,
  MapPin,
  Wallet
} from 'lucide-react';
import { 
  cn, 
  ACCESSORY_CATEGORIES, 
  ACCESSORY_PRODUCTS, 
  ACCESSORY_PROMOTIONS, 
  TERMINALS,
  PARTNER_STORES,
  AccessoryProduct
} from '../lib/utils';

interface LojaExpressProps {
  onClose: () => void;
  onPurchaseComplete: (points: number) => void;
}

const LojaExpress: React.FC<LojaExpressProps> = ({ onClose, onPurchaseComplete }) => {
  const [view, setView] = useState<'landing' | 'checkout' | 'success'>('landing');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<AccessoryProduct | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'balance' | 'pix' | 'wallet'>('balance');
  const [selectedTerminal, setSelectedTerminal] = useState(TERMINALS[0]);

  const filteredProducts = selectedCategory 
    ? ACCESSORY_PRODUCTS.filter(p => p.category === selectedCategory)
    : ACCESSORY_PRODUCTS;

  const handleBuy = (product: AccessoryProduct) => {
    setSelectedProduct(product);
    setView('checkout');
  };

  const handleConfirmPurchase = () => {
    setView('success');
    onPurchaseComplete(selectedProduct?.points || 0);
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[100] bg-white flex flex-col"
    >
      {/* Header */}
      <div className="p-4 flex items-center gap-4 border-bottom border-gray-100">
        <button onClick={() => {
          if (view === 'landing') onClose();
          else if (view === 'checkout') setView('landing');
          else onClose();
        }} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <div>
          <h2 className="text-xl font-black text-gray-900">Loja Express</h2>
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Compre no app e retire no terminal</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {view === 'landing' && (
          <div className="pb-24">
            {/* Intro Text */}
            <div className="px-4 py-2">
              <p className="text-sm text-gray-500 font-medium">Produtos essenciais para o seu celular com retirada rápida.</p>
            </div>

            {/* Banner Rotativo (Simulado) */}
            <div className="px-4 py-4">
              <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-4 px-4">
                {ACCESSORY_PROMOTIONS.map((promo) => (
                  <div 
                    key={promo.id}
                    className="min-w-[280px] h-40 bg-gradient-to-br from-blue-600 to-indigo-800 rounded-[32px] p-6 text-white relative overflow-hidden flex flex-col justify-between shadow-lg"
                  >
                    <div className="relative z-10">
                      <span className="bg-yellow-400 text-yellow-900 text-[10px] font-black px-2 py-1 rounded-full uppercase mb-2 inline-block">
                        Oferta do Dia
                      </span>
                      <h3 className="text-xl font-black leading-tight">{promo.title}</h3>
                    </div>
                    <div className="relative z-10 flex items-baseline gap-2">
                      <span className="text-xs line-through opacity-60">R${promo.originalPrice}</span>
                      <span className="text-2xl font-black">R${promo.promoPrice}</span>
                    </div>
                    <img 
                      src={promo.image} 
                      alt={promo.title}
                      className="absolute right-0 top-0 w-32 h-full object-cover opacity-40 mix-blend-overlay"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Categorias */}
            <div className="px-4 py-4 space-y-4">
              <h3 className="font-black text-gray-900">Categorias</h3>
              <div className="grid grid-cols-3 gap-3">
                {ACCESSORY_CATEGORIES.map((cat) => (
                  <button 
                    key={cat.id}
                    onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                    className={cn(
                      "flex flex-col items-center justify-center p-4 rounded-3xl border-2 transition-all gap-2",
                      selectedCategory === cat.id 
                        ? "border-blue-600 bg-blue-50" 
                        : "border-gray-50 bg-gray-50"
                    )}
                  >
                    <span className="text-2xl">{cat.icon}</span>
                    <span className="text-[10px] font-black uppercase text-gray-600">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Incentivo */}
            <div className="px-4 py-2">
              <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-3xl flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                  <Star size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs font-black text-emerald-800 uppercase">Ganhe pontos em todas as compras</p>
                  <p className="text-[10px] text-emerald-600 font-bold">Troque por recargas e benefícios no app</p>
                </div>
              </div>
            </div>

            {/* Lista de Produtos */}
            <div className="px-4 py-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-gray-900 text-lg">
                  {selectedCategory 
                    ? ACCESSORY_CATEGORIES.find(c => c.id === selectedCategory)?.name 
                    : 'Todos os Produtos'}
                </h3>
                <span className="text-xs text-gray-400 font-bold">{filteredProducts.length} itens</span>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {filteredProducts.map((product) => (
                  <motion.div 
                    key={product.id}
                    layout
                    className="bg-white p-4 rounded-[32px] border border-gray-100 shadow-sm flex gap-4 relative overflow-hidden"
                  >
                    {product.label && (
                      <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-[9px] font-black px-3 py-1 rounded-bl-xl uppercase">
                        {product.label}
                      </div>
                    )}
                    
                    <div className="w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>

                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h4 className="font-black text-gray-900 leading-tight">{product.name}</h4>
                        <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">{product.compatibility}</p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-2">
                        <div>
                          <p className="text-lg font-black text-gray-900">R${product.price}</p>
                          <p className="text-[10px] text-emerald-600 font-black uppercase">Ganhe +{product.points} pontos</p>
                        </div>
                        <button 
                          onClick={() => handleBuy(product)}
                          className="bg-gray-900 text-white px-6 py-2 rounded-xl text-xs font-black uppercase tracking-wider active:scale-95 transition-transform"
                        >
                          Comprar
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Footer Info */}
            <div className="px-8 py-4 text-center space-y-2 opacity-50">
              <p className="text-[10px] font-bold text-gray-400 uppercase">Promoções atualizadas todos os dias</p>
              <p className="text-[10px] font-bold text-gray-400 uppercase">Retirada rápida no terminal</p>
            </div>
          </div>
        )}

        {view === 'checkout' && selectedProduct && (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-40">
              <div className="text-center space-y-2">
                <h3 className="text-2xl font-black text-gray-900">Finalizar Compra</h3>
                <p className="text-gray-500 font-medium">Confirme os detalhes do seu pedido</p>
              </div>

              {/* Product Summary */}
              <div className="bg-gray-50 p-6 rounded-[40px] flex items-center gap-4">
                <img src={selectedProduct.image} className="w-20 h-20 rounded-2xl object-cover" />
                <div>
                  <h4 className="font-black text-gray-900">{selectedProduct.name}</h4>
                  <p className="text-2xl font-black text-blue-600">R${selectedProduct.price}</p>
                  <div className="flex items-center gap-1 text-emerald-600 text-xs font-black uppercase mt-1">
                    <Star size={14} fill="currentColor" />
                    <span>+{selectedProduct.points} pontos</span>
                  </div>
                </div>
              </div>

              {/* Terminal Selection */}
              <div className="space-y-4">
                <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest">Local de Retirada</h4>
                <div className="grid grid-cols-1 gap-3">
                  {TERMINALS.map((terminal) => (
                    <button 
                      key={terminal.id}
                      onClick={() => setSelectedTerminal(terminal)}
                      className={cn(
                        "p-4 rounded-3xl border-2 transition-all flex items-center justify-between",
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

              {/* Payment Methods */}
              <div className="space-y-4">
                <h4 className="font-black text-gray-900 uppercase text-xs tracking-widest">Forma de Pagamento</h4>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { id: 'balance', label: 'Saldo do App', icon: Wallet, desc: 'R$ 124,50 disponível' },
                    { id: 'pix', label: 'PIX', icon: QrCode, desc: 'Aprovação instantânea' },
                    { id: 'wallet', label: 'Carteira do App', icon: CreditCard, desc: 'Cartão final 4521' },
                  ].map((method) => (
                    <button 
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id as any)}
                      className={cn(
                        "p-4 rounded-3xl border-2 transition-all flex items-center justify-between",
                        paymentMethod === method.id ? "border-blue-600 bg-blue-50" : "border-gray-100"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <method.icon size={20} className={paymentMethod === method.id ? "text-blue-600" : "text-gray-400"} />
                        <div className="text-left">
                          <p className="font-black text-gray-900">{method.label}</p>
                          <p className="text-[10px] text-gray-400 font-bold uppercase">{method.desc}</p>
                        </div>
                      </div>
                      {paymentMethod === method.id && <CheckCircle2 size={20} className="text-blue-600" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Fixed Footer Button */}
            <div className="p-6 pb-10 bg-white border-t border-gray-100 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
              <button 
                onClick={handleConfirmPurchase}
                className="w-full bg-gradient-to-r from-blue-700 to-blue-500 text-white h-[56px] rounded-2xl font-black text-lg shadow-xl shadow-blue-200 active:scale-95 transition-transform flex items-center justify-center uppercase tracking-wider"
              >
                Finalizar Compra
              </button>
            </div>
          </div>
        )}

        {view === 'success' && selectedProduct && (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-8">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600"
            >
              <CheckCircle2 size={48} />
            </motion.div>

            <div className="space-y-2">
              <h3 className="text-3xl font-black text-gray-900">Compra Confirmada!</h3>
              <p className="text-gray-500 font-medium">Seu produto já está reservado para você.</p>
            </div>

            <div className="w-full bg-gray-50 p-8 rounded-[40px] border border-gray-100 space-y-6">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Retire no Terminal</p>
                <p className="text-xl font-black text-gray-900">{selectedTerminal.name}</p>
                <p className="text-sm font-bold text-blue-600">Loja: {PARTNER_STORES.find(s => s.terminalId === selectedTerminal.id)?.name || 'Cell Express'}</p>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-inner flex flex-col items-center gap-4">
                <QrCode size={120} className="text-gray-900" />
                <p className="text-[10px] font-black text-gray-400 uppercase">Código: LX-99283-BR</p>
              </div>

              <p className="text-xs text-gray-500 font-medium">Mostre este código no balcão para retirar seu produto.</p>
            </div>

            <div className="bg-emerald-50 px-6 py-3 rounded-2xl flex items-center gap-2">
              <Star size={16} className="text-emerald-600" fill="currentColor" />
              <span className="text-emerald-800 font-black text-sm uppercase">Você ganhou +{selectedProduct.points} pontos!</span>
            </div>

            <button 
              onClick={onClose}
              className="w-full bg-gray-900 text-white py-5 rounded-[28px] font-black text-lg active:scale-95 transition-transform"
            >
              Voltar ao Início
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default LojaExpress;
