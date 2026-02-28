import React, { useState } from 'react';
import { 
  Wallet, 
  QrCode, 
  Smartphone, 
  History, 
  ChevronRight, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Plus, 
  ShoppingBag, 
  Send, 
  Copy, 
  CheckCircle2, 
  ArrowLeft,
  DollarSign,
  AlertCircle,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import FilaZero from '../components/FilaZero';
import confetti from 'canvas-confetti';

interface PaymentsProps {
  setActiveTab?: (tab: string) => void;
}

const Payments: React.FC<PaymentsProps> = ({ setActiveTab }) => {
  const { user, walletTransactions, addBalance, transferBalance } = useApp();
  const [showFilaZero, setShowFilaZero] = useState(false);
  const [showAddBalance, setShowAddBalance] = useState(false);
  const [showTransfer, setShowTransfer] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [showRecarga, setShowRecarga] = useState(false);
  const [addStep, setAddStep] = useState<'options' | 'pix-details' | 'success'>('options');
  const [transferStep, setTransferStep] = useState<'form' | 'confirm' | 'success'>('form');
  const [amount, setAmount] = useState('');
  const [pixKey, setPixKey] = useState('');
  const [description, setDescription] = useState('');

  const handleAddBalance = (val: number) => {
    addBalance(val, 'Depósito via PIX');
    setAddStep('success');
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleTransfer = () => {
    const val = Number(amount);
    if (val > 0 && val <= user.balance) {
      transferBalance(val, pixKey, description);
      setTransferStep('success');
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  return (
    <div className="pb-24 pt-6 px-4 space-y-8 overflow-y-auto h-full bg-gray-50">
      {/* Wallet Card */}
      <div className="bg-gray-900 rounded-[32px] p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-400 text-sm font-medium">Saldo Disponível</p>
              <h3 className="text-4xl font-black mt-1">{formatCurrency(user.balance)}</h3>
            </div>
            <button 
              onClick={() => {
                setAddStep('options');
                setShowAddBalance(true);
              }}
              className="bg-white/10 p-3 rounded-2xl backdrop-blur-md hover:bg-white/20 transition-colors"
            >
              <Plus size={24} />
            </button>
          </div>
          
          <div className="flex gap-4">
            <div className="flex-1 bg-white/10 rounded-2xl p-3 backdrop-blur-md border border-white/10">
              <p className="text-[10px] text-gray-400 uppercase font-bold">Pontos</p>
              <p className="text-lg font-bold">{user.points}</p>
            </div>
            <div className="flex-1 bg-white/10 rounded-2xl p-3 backdrop-blur-md border border-white/10">
              <p className="text-[10px] text-gray-400 uppercase font-bold">Nível</p>
              <p className="text-lg font-bold">{user.level}</p>
            </div>
          </div>
        </div>
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl" />
      </div>

      {/* Action Row */}
      <div className="flex gap-3">
        <button 
          onClick={() => {
            setAddStep('options');
            setShowAddBalance(true);
          }}
          className="flex-1 bg-white py-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-2 active:scale-95 transition-transform"
        >
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <Plus size={20} />
          </div>
          <span className="text-[10px] font-bold text-gray-600 uppercase">Adicionar</span>
        </button>
        <button 
          onClick={() => {
            setTransferStep('form');
            setShowTransfer(true);
          }}
          className="flex-1 bg-white py-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-2 active:scale-95 transition-transform"
        >
          <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
            <Send size={20} />
          </div>
          <span className="text-[10px] font-bold text-gray-600 uppercase">Transferir</span>
        </button>
        <button 
          onClick={() => setShowHistory(true)}
          className="flex-1 bg-white py-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-2 active:scale-95 transition-transform"
        >
          <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
            <History size={20} />
          </div>
          <span className="text-[10px] font-bold text-gray-600 uppercase">Extrato</span>
        </button>
      </div>

      {/* Action Grid */}
      <div className="grid grid-cols-2 gap-4">
        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowQr(true)}
          className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center gap-3"
        >
          <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
            <QrCode size={32} />
          </div>
          <span className="font-bold text-gray-800">Pagar com QR</span>
        </motion.button>
        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowRecarga(true)}
          className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center gap-3"
        >
          <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
            <Smartphone size={32} />
          </div>
          <span className="font-bold text-gray-800">Recarga</span>
        </motion.button>
      </div>

      {/* Fila Zero Entry */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowFilaZero(true)}
        className="w-full bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between group"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center">
            <ShoppingBag size={28} />
          </div>
          <div className="text-left">
            <h4 className="font-bold text-gray-900">Fila Zero</h4>
            <p className="text-gray-500 text-xs">Compre e retire sem fila</p>
          </div>
        </div>
        <ChevronRight size={20} className="text-gray-300 group-hover:text-orange-600 transition-colors" />
      </motion.button>

      {/* Transaction History Preview */}
      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <h3 className="font-bold text-gray-900 text-lg">Atividade Recente</h3>
          <button 
            onClick={() => setShowHistory(true)}
            className="text-blue-600 text-xs font-bold flex items-center gap-1"
          >
            Ver tudo <ChevronRight size={14} />
          </button>
        </div>
        <div className="space-y-3">
          {walletTransactions.length > 0 ? (
            walletTransactions.slice(0, 3).map((t) => (
              <div key={t.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center",
                    t.type === 'deposit' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
                  )}>
                    {t.type === 'deposit' ? <ArrowUpRight size={20} /> : <ArrowDownLeft size={20} />}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{t.description}</p>
                    <p className="text-[10px] text-gray-400 font-medium">{new Date(t.timestamp).toLocaleDateString('pt-BR')} {new Date(t.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </div>
                <p className={cn("font-black", t.type === 'deposit' ? 'text-green-600' : 'text-gray-900')}>
                  {t.type === 'deposit' ? '+' : '-'} {formatCurrency(t.amount)}
                </p>
              </div>
            ))
          ) : (
            <div className="text-center py-8 bg-white rounded-3xl border border-dashed border-gray-200">
              <p className="text-gray-400 text-sm">Nenhuma transação recente</p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showFilaZero && <FilaZero onClose={() => setShowFilaZero(false)} />}
        
        {/* Pagar QR Modal */}
        {showQr && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[150] bg-white flex flex-col"
          >
            <div className="p-4 border-b border-gray-100 flex items-center gap-4">
              <button onClick={() => setShowQr(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <ArrowLeft size={24} />
              </button>
              <div className="flex-1 text-center pr-10">
                <h2 className="text-xl font-black text-gray-900">Pagar com QR</h2>
              </div>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-8">
              <div className="w-64 h-64 bg-gray-50 rounded-[40px] border-4 border-blue-600 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 border-2 border-white/50 animate-pulse" />
                <QrCode size={160} className="text-gray-900" />
              </div>
              <p className="text-center text-gray-500 font-medium">Posicione o QR Code dentro da área demarcada para realizar o pagamento.</p>
              <button className="w-full py-5 bg-blue-600 text-white rounded-3xl font-black text-lg shadow-xl shadow-blue-100">
                Digitar Código
              </button>
            </div>
          </motion.div>
        )}

        {/* Recarga Modal */}
        {showRecarga && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[150] bg-white flex flex-col"
          >
            <div className="p-4 border-b border-gray-100 flex items-center gap-4">
              <button onClick={() => setShowRecarga(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <ArrowLeft size={24} />
              </button>
              <div className="flex-1 text-center pr-10">
                <h2 className="text-xl font-black text-gray-900">Recarga</h2>
              </div>
            </div>
            <div className="flex-1 p-6 space-y-8">
              <div className="space-y-4">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Número do Celular</label>
                <input 
                  type="tel" 
                  placeholder="(00) 00000-0000"
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-5 px-6 text-xl font-black text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div className="space-y-4">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Operadora</label>
                <div className="grid grid-cols-2 gap-4">
                  {['Vivo', 'Tim', 'Claro', 'Oi'].map(op => (
                    <button key={op} className="p-4 bg-white border border-gray-100 rounded-2xl font-bold text-gray-800 shadow-sm active:bg-green-50 active:border-green-200">
                      {op}
                    </button>
                  ))}
                </div>
              </div>
              <button className="w-full py-5 bg-green-600 text-white rounded-3xl font-black text-lg shadow-xl shadow-green-100">
                Continuar
              </button>
            </div>
          </motion.div>
        )}
        
        {/* Add Balance Modal */}
        {showAddBalance && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] bg-white flex flex-col"
          >
            <div className="p-4 border-b border-gray-100 flex items-center gap-4">
              <button onClick={() => setShowAddBalance(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <ArrowLeft size={24} />
              </button>
              <h2 className="text-xl font-black text-gray-900">Adicionar Saldo</h2>
            </div>
            
            <div className="flex-1 p-6 space-y-8">
              {addStep === 'options' && (
                <div className="space-y-6">
                  <h3 className="font-bold text-gray-900 text-lg">Como deseja adicionar?</h3>
                  <div className="space-y-3">
                    <button 
                      onClick={() => setAddStep('pix-details')}
                      className="w-full p-5 bg-white border border-gray-100 rounded-3xl shadow-sm flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                          <QrCode size={24} />
                        </div>
                        <div className="text-left">
                          <p className="font-bold text-gray-900">PIX Copia e Cola</p>
                          <p className="text-xs text-gray-500">Gere um código para pagar</p>
                        </div>
                      </div>
                      <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-600" />
                    </button>
                    <button className="w-full p-5 bg-white border border-gray-100 rounded-3xl shadow-sm flex items-center justify-between group opacity-50">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
                          <Smartphone size={24} />
                        </div>
                        <div className="text-left">
                          <p className="font-bold text-gray-900">Chave PIX</p>
                          <p className="text-xs text-gray-500">Use nossa chave direta</p>
                        </div>
                      </div>
                      <ChevronRight size={20} className="text-gray-300" />
                    </button>
                  </div>
                </div>
              )}

              {addStep === 'pix-details' && (
                <div className="space-y-8 text-center">
                  <div className="space-y-4">
                    <div className="w-48 h-48 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 mx-auto flex items-center justify-center">
                      <QrCode size={120} className="text-gray-300" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">QR Code PIX</h4>
                      <p className="text-sm text-gray-500">Escaneie ou copie o código abaixo</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex items-center justify-between gap-4">
                    <p className="text-xs text-gray-500 truncate font-mono">00020126580014BR.GOV.BCB.PIX0136...</p>
                    <button className="p-2 bg-white rounded-xl shadow-sm text-blue-600">
                      <Copy size={18} />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {[10, 20, 50, 100].map(val => (
                      <button 
                        key={val}
                        onClick={() => handleAddBalance(val)}
                        className="py-4 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-lg shadow-blue-100 active:scale-95 transition-transform"
                      >
                        R$ {val}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {addStep === 'success' && (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-[32px] flex items-center justify-center shadow-lg shadow-green-100">
                    <CheckCircle2 size={48} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-3xl font-black text-gray-900">Saldo Adicionado!</h3>
                    <p className="text-gray-500">Seu novo saldo já está disponível para uso no aplicativo.</p>
                  </div>
                  <button 
                    onClick={() => setShowAddBalance(false)}
                    className="w-full py-5 bg-gray-900 text-white rounded-3xl font-bold text-lg"
                  >
                    Voltar para Carteira
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Transfer Modal */}
        {showTransfer && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] bg-white flex flex-col"
          >
            <div className="p-4 border-b border-gray-100 flex items-center gap-4">
              <button onClick={() => setShowTransfer(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <ArrowLeft size={24} />
              </button>
              <h2 className="text-xl font-black text-gray-900">Transferir PIX</h2>
            </div>

            <div className="flex-1 p-6 space-y-8">
              {transferStep === 'form' && (
                <div className="space-y-6">
                  <div className="space-y-4">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Valor da Transferência</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-black text-gray-400">R$</span>
                      <input 
                        type="number" 
                        placeholder="0,00"
                        value={amount}
                        onChange={e => setAmount(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-100 rounded-3xl py-6 pl-14 pr-6 text-3xl font-black text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                    <p className="text-xs text-gray-400 font-medium">Saldo disponível: {formatCurrency(user.balance)}</p>
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Chave PIX do Destinatário</label>
                    <input 
                      type="text" 
                      placeholder="CPF, E-mail, Celular ou Chave Aleatória"
                      value={pixKey}
                      onChange={e => setPixKey(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 font-medium focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Descrição (Opcional)</label>
                    <input 
                      type="text" 
                      placeholder="Para que é este pagamento?"
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 font-medium focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <button 
                    onClick={() => setTransferStep('confirm')}
                    disabled={!amount || !pixKey}
                    className="w-full py-5 bg-green-600 text-white rounded-3xl font-bold text-lg shadow-xl shadow-green-100 disabled:opacity-50"
                  >
                    Continuar
                  </button>
                </div>
              )}

              {transferStep === 'confirm' && (
                <div className="space-y-8">
                  <div className="bg-gray-50 p-8 rounded-[40px] border border-gray-100 space-y-6">
                    <div className="text-center space-y-2">
                      <p className="text-gray-400 text-xs font-bold uppercase">Você está transferindo</p>
                      <h3 className="text-4xl font-black text-gray-900">{formatCurrency(Number(amount))}</h3>
                    </div>
                    
                    <div className="space-y-4 pt-4 border-t border-gray-200">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400 font-medium">Para</span>
                        <span className="text-gray-900 font-bold">{pixKey}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400 font-medium">Instituição</span>
                        <span className="text-gray-900 font-bold">Banco Digital S.A.</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-start gap-3">
                    <ShieldCheck size={20} className="text-blue-600 shrink-0" />
                    <p className="text-[10px] text-blue-700 font-medium leading-relaxed">
                      Esta transação é protegida por criptografia de ponta a ponta. Verifique os dados antes de confirmar.
                    </p>
                  </div>

                  <button 
                    onClick={handleTransfer}
                    className="w-full py-5 bg-gray-900 text-white rounded-3xl font-bold text-lg shadow-xl shadow-gray-200"
                  >
                    Confirmar Transferência
                  </button>
                </div>
              )}

              {transferStep === 'success' && (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
                  <div className="w-24 h-24 bg-green-100 text-green-600 rounded-[32px] flex items-center justify-center shadow-lg shadow-green-100">
                    <CheckCircle2 size={48} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-3xl font-black text-gray-900">Transferência Realizada!</h3>
                    <p className="text-gray-500">O valor de {formatCurrency(Number(amount))} foi enviado com sucesso.</p>
                  </div>
                  <button 
                    onClick={() => setShowTransfer(false)}
                    className="w-full py-5 bg-gray-900 text-white rounded-3xl font-bold text-lg"
                  >
                    Voltar para Carteira
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* History Modal */}
        {showHistory && (
          <motion.div 
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            className="fixed inset-0 z-[150] bg-white flex flex-col"
          >
            <div className="p-4 border-b border-gray-100 flex items-center gap-4">
              <button onClick={() => setShowHistory(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <ArrowLeft size={24} />
              </button>
              <h2 className="text-xl font-black text-gray-900">Extrato Completo</h2>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {walletTransactions.length > 0 ? (
                walletTransactions.map((t) => (
                  <div key={t.id} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center",
                        t.type === 'deposit' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
                      )}>
                        {t.type === 'deposit' ? <ArrowUpRight size={24} /> : <ArrowDownLeft size={24} />}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{t.description}</p>
                        <p className="text-xs text-gray-400 font-medium">
                          {new Date(t.timestamp).toLocaleDateString('pt-BR')} às {new Date(t.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={cn("font-black text-lg", t.type === 'deposit' ? 'text-green-600' : 'text-gray-900')}>
                        {t.type === 'deposit' ? '+' : '-'} {formatCurrency(t.amount)}
                      </p>
                      <p className="text-[10px] text-green-600 font-black uppercase">Concluído</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                    <History size={40} />
                  </div>
                  <p className="text-gray-500 font-medium">Nenhuma transação encontrada.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Payments;
