import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  DollarSign, 
  Wallet, 
  ShieldCheck, 
  CheckCircle2, 
  ChevronRight, 
  Clock, 
  TrendingUp, 
  AlertCircle, 
  History, 
  User, 
  Briefcase, 
  Home, 
  Smartphone,
  Info,
  Loader2,
  XCircle
} from 'lucide-react';
import { useApp } from '../AppContext';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

interface MicrocreditoProps {
  onClose: () => void;
}

type View = 'landing' | 'form' | 'analysis' | 'result' | 'active-credit' | 'history';

const Microcredito: React.FC<MicrocreditoProps> = ({ onClose }) => {
  const { user, loans, userCreditScore, requestCredit, payLoan, payWithBalance } = useApp();
  const [view, setView] = useState<View>(loans.some(l => l.status === 'active') ? 'active-credit' : 'landing');
  const [formData, setFormData] = useState({
    fullName: '',
    cpf: '',
    phone: '',
    address: '',
    profession: '',
    income: '',
    workTime: '',
    requestedAmount: 100
  });

  const activeLoan = loans.find(l => l.status === 'active');

  const handleStartForm = () => setView('form');

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setView('analysis');
    
    // Simulate analysis
    setTimeout(() => {
      requestCredit({
        fullName: formData.fullName,
        cpf: formData.cpf,
        phone: formData.phone,
        address: formData.address,
        profession: formData.profession,
        income: Number(formData.income),
        workTime: formData.workTime,
        requestedAmount: formData.requestedAmount
      });
      setView('result');
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 3000);
  };

  const handlePay = (loanId: string, amount: number) => {
    const success = payWithBalance(amount, `Pagamento de Microcrédito`);
    
    if (!success) {
      alert('Saldo insuficiente na carteira. Adicione saldo para pagar seu crédito.');
      return;
    }

    payLoan(loanId, amount);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
    setView('landing');
  };

  return (
    <div className="fixed inset-0 z-[150] bg-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex items-center gap-4 bg-white sticky top-0 z-10">
        <button onClick={() => {
          if (view === 'landing' || view === 'active-credit') onClose();
          else if (view === 'form') setView('landing');
          else if (view === 'history') setView('active-credit');
          else if (view === 'result') setView('active-credit');
        }} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-black text-gray-900">Microcrédito</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-8 pb-32">
        {view === 'landing' && (
          <div className="space-y-8">
            {/* Hero */}
            <div className="bg-gradient-to-br from-emerald-500 to-teal-700 rounded-[40px] p-8 text-white text-center space-y-4 shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md border border-white/20">
                  <Wallet size={40} className="text-emerald-100" />
                </div>
                <h3 className="text-3xl font-black">Crédito rápido e justo</h3>
                <p className="text-emerald-500 bg-white/90 inline-block px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider">Para o seu dia a dia</p>
                <p className="text-emerald-50 text-sm mt-2">Valores de R$ 50 a R$ 200 liberados na hora para passageiros frequentes.</p>
              </div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
            </div>

            {/* How it works */}
            <div className="space-y-4">
              <h4 className="font-bold text-gray-900 text-lg">Como funciona?</h4>
              <div className="space-y-3">
                {[
                  { icon: Info, title: 'Análise Instantânea', desc: 'Baseada no seu uso do app e histórico de passageiro.' },
                  { icon: TrendingUp, title: 'Limite Progressivo', desc: 'Pague em dia e seu limite aumenta: 100 → 200 → 400 → 700.' },
                  { icon: ShieldCheck, title: 'Seguro e Transparente', desc: 'Taxas mínimas e prazos claros de 7 a 15 dias.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 bg-gray-50 rounded-3xl border border-gray-100">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm shrink-0">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                      <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Score Info */}
            <div className="bg-emerald-50 p-6 rounded-[32px] border border-emerald-100 flex items-center gap-4">
              <div className="flex-1">
                <h4 className="font-bold text-emerald-900">Seu Score de Crédito</h4>
                <p className="text-xs text-emerald-700">Baseado em missões e check-ins</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-emerald-600">{userCreditScore}</span>
                <p className="text-[10px] text-emerald-500 font-bold uppercase">Pontos</p>
              </div>
            </div>

            <button 
              onClick={handleStartForm}
              className="w-full py-5 bg-emerald-600 text-white rounded-3xl font-bold text-lg shadow-xl shadow-emerald-200 active:scale-95 transition-transform"
            >
              Solicitar Crédito
            </button>
          </div>
        )}

        {view === 'form' && (
          <form onSubmit={handleSubmitForm} className="space-y-8 pb-12">
            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 flex items-center gap-2">
                  <User size={18} className="text-emerald-600" /> Dados Pessoais
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  <input 
                    required
                    type="text" 
                    placeholder="Nome Completo" 
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    value={formData.fullName}
                    onChange={e => setFormData({...formData, fullName: e.target.value})}
                  />
                  <input 
                    required
                    type="text" 
                    placeholder="CPF" 
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    value={formData.cpf}
                    onChange={e => setFormData({...formData, cpf: e.target.value})}
                  />
                  <input 
                    required
                    type="text" 
                    placeholder="Telefone" 
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                  <input 
                    required
                    type="text" 
                    placeholder="Endereço Completo" 
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 flex items-center gap-2">
                  <Briefcase size={18} className="text-emerald-600" /> Profissional e Renda
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  <input 
                    required
                    type="text" 
                    placeholder="Profissão" 
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    value={formData.profession}
                    onChange={e => setFormData({...formData, profession: e.target.value})}
                  />
                  <input 
                    required
                    type="number" 
                    placeholder="Renda Aproximada (R$)" 
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    value={formData.income}
                    onChange={e => setFormData({...formData, income: e.target.value})}
                  />
                  <input 
                    required
                    type="text" 
                    placeholder="Tempo no Trabalho Atual" 
                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                    value={formData.workTime}
                    onChange={e => setFormData({...formData, workTime: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 flex items-center gap-2">
                  <DollarSign size={18} className="text-emerald-600" /> Valor Desejado
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {[50, 100, 150, 200].map(amount => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => setFormData({...formData, requestedAmount: amount})}
                      className={cn(
                        "py-4 rounded-2xl font-black text-lg border-2 transition-all",
                        formData.requestedAmount === amount 
                          ? "border-emerald-600 bg-emerald-50 text-emerald-700" 
                          : "border-gray-100 bg-gray-50 text-gray-400"
                      )}
                    >
                      R$ {amount}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-emerald-600 text-white rounded-3xl font-bold text-lg shadow-xl shadow-emerald-200 active:scale-95 transition-transform"
              >
                Solicitar Análise
              </button>
            </div>
          </form>
        )}

        {view === 'analysis' && (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-8">
            <div className="relative">
              <div className="w-32 h-32 border-4 border-emerald-100 rounded-full animate-pulse" />
              <Loader2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-600 animate-spin" size={48} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-gray-900">Analisando Perfil...</h3>
              <p className="text-gray-500 max-w-[240px] mx-auto">Estamos verificando seu histórico de passageiro e comportamento no app.</p>
            </div>
            <div className="w-full max-w-[280px] space-y-3">
              {[
                { label: 'Histórico de Check-ins', status: 'ok' },
                { label: 'Missões Completadas', status: 'ok' },
                { label: 'Verificação de Documentos', status: 'loading' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm font-medium">
                  <span className="text-gray-500">{item.label}</span>
                  {item.status === 'ok' ? <CheckCircle2 size={16} className="text-emerald-500" /> : <Loader2 size={16} className="text-emerald-300 animate-spin" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'result' && (
          <div className="flex flex-col items-center justify-center py-10 text-center space-y-8">
            <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-[32px] flex items-center justify-center shadow-lg shadow-emerald-100">
              <CheckCircle2 size={48} />
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl font-black text-gray-900">Crédito Aprovado!</h3>
              <p className="text-gray-500">Parabéns! Seu limite de R$ {formData.requestedAmount} foi liberado com sucesso.</p>
            </div>
            
            <div className="bg-emerald-50 p-8 rounded-[40px] border border-emerald-100 w-full space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-emerald-700 font-bold">Valor Liberado</span>
                <span className="text-2xl font-black text-emerald-900">R$ {formData.requestedAmount.toFixed(2)}</span>
              </div>
              <div className="h-px bg-emerald-100 w-full" />
              <div className="flex justify-between items-center text-sm">
                <span className="text-emerald-600 font-medium">Total a pagar</span>
                <span className="text-emerald-900 font-black">R$ {(formData.requestedAmount * 1.05).toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-emerald-600 font-medium">Vencimento</span>
                <span className="text-emerald-900 font-black">Em 15 dias</span>
              </div>
            </div>

            <button 
              onClick={() => setView('active-credit')}
              className="w-full py-5 bg-emerald-600 text-white rounded-3xl font-bold text-lg shadow-xl shadow-emerald-200 active:scale-95 transition-transform"
            >
              Acessar meu Crédito
            </button>
          </div>
        )}

        {view === 'active-credit' && activeLoan && (
          <div className="space-y-8">
            {/* Active Loan Card */}
            <div className="bg-emerald-600 rounded-[40px] p-8 text-white space-y-6 shadow-xl relative overflow-hidden">
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <p className="text-emerald-200 text-xs font-bold uppercase tracking-widest">Crédito Ativo</p>
                  <h3 className="text-4xl font-black mt-1">R$ {activeLoan.amount.toFixed(2)}</h3>
                </div>
                <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                  <DollarSign size={24} />
                </div>
              </div>
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Clock size={16} />
                  <span>Vence em 15 dias</span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-emerald-200 uppercase font-black">Total a pagar</p>
                  <p className="text-lg font-black">R$ {activeLoan.totalToPay.toFixed(2)}</p>
                </div>
              </div>
            </div>

            {/* Progress to next limit */}
            <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-gray-900">Próximo Limite</h4>
                <span className="text-emerald-600 font-black">R$ 200</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-1/4" />
              </div>
              <p className="text-[10px] text-gray-400 font-bold uppercase text-center">Pague este crédito para aumentar seu limite</p>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setView('history')}
                className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center gap-3"
              >
                <div className="w-14 h-14 bg-gray-100 text-gray-600 rounded-2xl flex items-center justify-center">
                  <History size={32} />
                </div>
                <span className="font-bold text-gray-800 text-sm">Extrato</span>
              </button>
              <button className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center gap-3">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
                  <Info size={32} />
                </div>
                <span className="font-bold text-gray-800 text-sm">Dúvidas</span>
              </button>
            </div>

            <div className="bg-orange-50 p-6 rounded-[32px] border border-orange-100 flex items-start gap-4">
              <AlertCircle className="text-orange-500 shrink-0" size={24} />
              <div className="space-y-1">
                <h4 className="font-bold text-orange-900 text-sm">Aviso de Pagamento</h4>
                <p className="text-xs text-orange-700 leading-relaxed">O pagamento em dia garante o aumento do seu limite e mantém seu score positivo no app.</p>
              </div>
            </div>

            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
                  <Wallet size={20} />
                </div>
                <div>
                  <p className="font-bold text-emerald-900 text-sm">Saldo Carteira</p>
                  <p className="text-xs text-emerald-600">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(user.balance)} disponível</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => handlePay(activeLoan.id, activeLoan.totalToPay)}
              className="w-full py-5 bg-emerald-600 text-white rounded-3xl font-bold text-lg shadow-xl shadow-emerald-200 active:scale-95 transition-transform"
            >
              Pagar Crédito Agora
            </button>
          </div>
        )}

        {view === 'history' && (
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-gray-900">Histórico de Crédito</h3>
            <div className="space-y-4">
              {loans.map(loan => (
                <div key={loan.id} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center",
                      loan.status === 'paid' ? "bg-emerald-50 text-emerald-600" : "bg-blue-50 text-blue-600"
                    )}>
                      <DollarSign size={24} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Crédito de R$ {loan.amount}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">{loan.status === 'paid' ? 'Pago em' : 'Solicitado em'} {new Date(loan.timestamp).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <span className={cn(
                    "text-[10px] font-black px-3 py-1 rounded-full uppercase",
                    loan.status === 'paid' ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"
                  )}>
                    {loan.status === 'paid' ? 'Liquidado' : 'Ativo'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Microcredito;
