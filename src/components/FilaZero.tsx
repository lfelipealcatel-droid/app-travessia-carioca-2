import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ShoppingBag, Clock, Star, ChevronRight, CheckCircle2, QrCode } from 'lucide-react';
import { useApp } from '../AppContext';
import { STORES, MENU_ITEMS, Store, MenuItem, cn } from '../lib/utils';
import confetti from 'canvas-confetti';

interface FilaZeroProps {
  onClose: () => void;
}

const FilaZero: React.FC<FilaZeroProps> = ({ onClose }) => {
  const { user, placeOrder, payWithBalance } = useApp();
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [step, setStep] = useState<'stores' | 'menu' | 'detail' | 'payment' | 'status'>('stores');

  const handleStoreSelect = (store: Store) => {
    setSelectedStore(store);
    setStep('menu');
  };

  const handleItemSelect = (item: MenuItem) => {
    setSelectedItem(item);
    setStep('detail');
  };

  const handlePayment = () => {
    if (selectedStore && selectedItem) {
      const success = payWithBalance(selectedItem.price, `Fila Zero: ${selectedItem.name} em ${selectedStore.name}`);
      
      if (!success) {
        alert('Saldo insuficiente na carteira. Adicione saldo para continuar.');
        return;
      }

      placeOrder({
        storeName: selectedStore.name,
        itemName: selectedItem.name,
        price: selectedItem.price,
      });
      setStep('status');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="fixed inset-0 z-[150] bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex items-center gap-4 bg-white sticky top-0 z-10">
        <button onClick={step === 'stores' ? onClose : () => {
          if (step === 'menu') setStep('stores');
          if (step === 'detail') setStep('menu');
          if (step === 'payment') setStep('detail');
          if (step === 'status') onClose();
        }} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-black text-gray-900">
          {step === 'stores' && 'Fila Zero'}
          {step === 'menu' && selectedStore?.name}
          {step === 'detail' && 'Detalhes'}
          {step === 'payment' && 'Pagamento'}
          {step === 'status' && 'Pedido Confirmado'}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-24">
        {step === 'stores' && (
          <div className="space-y-4">
            <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-lg">
              <h3 className="text-lg font-bold">Compre e retire sem fila</h3>
              <p className="text-blue-100 text-sm">Economize tempo no terminal Rio das Pedras.</p>
            </div>
            
            <h4 className="font-bold text-gray-900">Lojas Disponíveis</h4>
            <div className="space-y-4">
              {STORES.map(store => (
                <button 
                  key={store.id}
                  onClick={() => handleStoreSelect(store)}
                  className="w-full bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm flex text-left"
                >
                  <img src={store.image} alt={store.name} referrerPolicy="no-referrer" className="w-32 h-32 object-cover" />
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h5 className="font-bold text-gray-900">{store.name}</h5>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <span className="flex items-center gap-0.5 text-yellow-500 font-bold">
                          <Star size={12} fill="currentColor" /> {store.rating}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock size={12} /> {store.prepTime}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <ChevronRight size={20} className="text-gray-300" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'menu' && selectedStore && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h4 className="font-bold text-gray-900 text-lg">Combos Populares</h4>
              <div className="grid grid-cols-1 gap-4">
                {MENU_ITEMS.filter(item => item.storeId === selectedStore.id).map(item => (
                  <button 
                    key={item.id}
                    onClick={() => handleItemSelect(item)}
                    className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4 text-left"
                  >
                    <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="w-20 h-20 rounded-2xl object-cover" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h5 className="font-bold text-gray-900">{item.name}</h5>
                        {item.isPopular && <span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-2 py-1 rounded-lg uppercase">Popular</span>}
                      </div>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">{item.description}</p>
                      <p className="text-blue-600 font-black mt-2">R$ {item.price.toFixed(2)}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 'detail' && selectedItem && (
          <div className="space-y-6">
            <img src={selectedItem.image} alt={selectedItem.name} referrerPolicy="no-referrer" className="w-full h-64 rounded-[40px] object-cover shadow-xl" />
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-black text-gray-900">{selectedItem.name}</h3>
                <p className="text-2xl font-black text-blue-600">R$ {selectedItem.price.toFixed(2)}</p>
              </div>
              <p className="text-gray-500">{selectedItem.description}</p>
              
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-2">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                  <Clock size={18} className="text-blue-600" />
                  <span>Pronto em {selectedStore?.prepTime}</span>
                </div>
                <p className="text-xs text-gray-400">Retirada no balcão express da loja.</p>
              </div>
            </div>
            
            <button 
              onClick={() => setStep('payment')}
              className="w-full py-5 bg-blue-600 text-white rounded-3xl font-bold text-lg shadow-xl shadow-blue-200 active:scale-95 transition-transform"
            >
              Continuar para Pagamento
            </button>
          </div>
        )}

        {step === 'payment' && selectedItem && (
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
              <h4 className="font-bold text-gray-900">Resumo do Pedido</h4>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">{selectedItem.name}</span>
                <span className="font-bold">R$ {selectedItem.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Taxa Fila Zero</span>
                <span className="font-bold text-green-600">GRÁTIS</span>
              </div>
              <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
                <span className="font-bold text-gray-900">Total</span>
                <span className="text-xl font-black text-blue-600">R$ {selectedItem.price.toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-gray-900">Forma de Pagamento</h4>
              <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                    <QrCode size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-blue-900 text-sm">Saldo Travessia</p>
                    <p className="text-xs text-blue-600">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(user.balance)} disponível</p>
                  </div>
                </div>
                <div className="w-6 h-6 rounded-full border-2 border-blue-600 flex items-center justify-center">
                  <div className="w-3 h-3 bg-blue-600 rounded-full" />
                </div>
              </div>
            </div>

            <button 
              onClick={handlePayment}
              className="w-full py-5 bg-blue-600 text-white rounded-3xl font-bold text-lg shadow-xl shadow-blue-200 active:scale-95 transition-transform"
            >
              Confirmar e Pagar
            </button>
          </div>
        )}

        {step === 'status' && (
          <div className="flex flex-col items-center text-center space-y-8 py-12">
            <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <CheckCircle2 size={80} />
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl font-black text-gray-900">Pedido Confirmado!</h3>
              <p className="text-gray-500">A loja {selectedStore?.name} já está preparando seu pedido.</p>
            </div>
            
            <div className="w-full bg-white p-6 rounded-[40px] border border-gray-100 shadow-sm space-y-6">
              <div className="flex justify-between items-center">
                <div className="text-left">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</p>
                  <p className="text-lg font-bold text-orange-500">Preparando...</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Retirada em</p>
                  <p className="text-lg font-bold text-gray-900">~8 min</p>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-2xl text-center">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Código de Retirada</p>
                <p className="text-4xl font-black text-gray-900 tracking-[0.2em]">#4920</p>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="w-full py-5 bg-gray-900 text-white rounded-3xl font-bold text-lg active:scale-95 transition-transform"
            >
              Voltar para o Início
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FilaZero;
