import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Search, 
  MapPin, 
  Star, 
  ChevronRight, 
  Plus, 
  User, 
  Briefcase, 
  MessageSquare, 
  Shield, 
  ThumbsUp, 
  AlertCircle,
  Filter,
  CheckCircle2,
  Phone,
  DollarSign,
  Upload,
  FileText,
  Camera,
  Clock
} from 'lucide-react';
import { useApp } from '../AppContext';
import { 
  SERVICE_CATEGORIES, 
  PROFESSIONALS, 
  MOCK_REQUESTS, 
  Professional, 
  ServiceRequest, 
  cn 
} from '../lib/utils';

interface MuralServicosProps {
  onClose: () => void;
}

type View = 'home' | 'category' | 'professional' | 'create-request' | 'my-requests' | 'provider-dashboard' | 'available-requests' | 'request-detail' | 'register-provider' | 'all-categories' | 'all-professionals';

const MuralServicos: React.FC<MuralServicosProps> = ({ onClose }) => {
  const { user, professionals, serviceRequests, addServiceRequest, addProposal } = useApp();
  const [view, setView] = useState<View>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
  
  // Form states
  const [requestDesc, setRequestDesc] = useState('');
  const [requestLoc, setRequestLoc] = useState('Rio das Pedras');
  const [proposalMsg, setProposalMsg] = useState('');
  const [proposalPrice, setProposalPrice] = useState('');

  const filteredProfessionals = selectedCategory 
    ? professionals.filter(p => p.category === selectedCategory)
    : professionals;

  const handleCreateRequest = () => {
    if (!requestDesc || !selectedCategory) return;
    addServiceRequest({
      category: selectedCategory,
      description: requestDesc,
      location: requestLoc,
    });
    setView('my-requests');
    setRequestDesc('');
  };

  const handleSendProposal = () => {
    if (!selectedRequest || !proposalMsg) return;
    addProposal({
      requestId: selectedRequest.id,
      professionalId: 'p-current', // Mocking current user as pro
      professionalName: user.name,
      professionalAvatar: user.avatar || '',
      message: proposalMsg,
      price: Number(proposalPrice) || undefined,
    });
    setView('provider-dashboard');
    setProposalMsg('');
    setProposalPrice('');
  };

  return (
    <div className="fixed inset-0 z-[150] bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => {
            if (view === 'home') onClose();
            else if (view === 'category') setView('home');
            else if (view === 'professional') setView('category');
            else if (view === 'create-request') setView('category');
            else if (view === 'my-requests') setView('home');
            else if (view === 'provider-dashboard') setView('home');
            else if (view === 'available-requests') setView('provider-dashboard');
            else if (view === 'request-detail') setView('available-requests');
            else if (view === 'register-provider') setView('home');
            else if (view === 'all-categories') setView('home');
            else if (view === 'all-professionals') setView('home');
          }} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft size={24} />
          </button>
          <h2 className="text-xl font-black text-gray-900">
            {view === 'home' && 'Mural de Serviços'}
            {view === 'category' && selectedCategory}
            {view === 'professional' && 'Perfil do Profissional'}
            {view === 'create-request' && 'Novo Pedido'}
            {view === 'my-requests' && 'Meus Pedidos'}
            {view === 'provider-dashboard' && 'Painel do Prestador'}
            {view === 'available-requests' && 'Pedidos Disponíveis'}
            {view === 'request-detail' && 'Detalhes do Pedido'}
            {view === 'register-provider' && 'Cadastrar Prestador'}
            {view === 'all-categories' && 'Todas as Categorias'}
            {view === 'all-professionals' && 'Todos os Profissionais'}
          </h2>
        </div>
        {view === 'home' && (
          <div className="flex flex-col items-end">
            <button 
              onClick={() => setView('provider-dashboard')}
              className="text-blue-600 font-bold text-sm flex items-center gap-1"
            >
              <Briefcase size={16} /> Sou Prestador
            </button>
            <button 
              onClick={() => setView('register-provider')}
              className="text-blue-400 font-bold text-[10px] uppercase tracking-wider"
            >
              Cadastrar Prestador
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-24">
        {view === 'home' && (
          <div className="space-y-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="O que você precisa hoje?"
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              />
            </div>

            {/* Categories Grid */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-gray-900 text-lg">Categorias</h3>
                <button 
                  onClick={() => setView('all-categories')}
                  className="text-blue-600 text-xs font-bold"
                >
                  Ver todas
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {SERVICE_CATEGORIES.slice(0, 6).map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.name);
                      setView('category');
                    }}
                    className="flex flex-col items-center gap-2 bg-white p-4 rounded-3xl border border-gray-100 shadow-sm active:scale-95 transition-transform"
                  >
                    <span className="text-3xl">{cat.icon}</span>
                    <span className="text-[10px] font-bold text-gray-600 uppercase text-center">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Featured Professionals */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-gray-900 text-lg">Destaques</h3>
                <button 
                  onClick={() => setView('all-professionals')}
                  className="text-blue-600 text-xs font-bold"
                >
                  Ver todos
                </button>
              </div>
              <div className="space-y-3">
                {professionals.filter(p => p.isHighlighted).map(pro => (
                  <button 
                    key={pro.id}
                    onClick={() => {
                      setSelectedProfessional(pro);
                      setView('professional');
                    }}
                    className="w-full bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4 text-left"
                  >
                    <img src={pro.avatar} alt={pro.name} className="w-16 h-16 rounded-2xl object-cover" />
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-gray-900">{pro.name}</h4>
                        <div className="flex items-center gap-1 text-yellow-500 font-bold text-xs">
                          <Star size={12} fill="currentColor" /> {pro.rating}
                        </div>
                      </div>
                      <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{pro.category}</p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">{pro.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === 'category' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-gray-900 text-lg">Profissionais em {selectedCategory}</h3>
              <button 
                onClick={() => setView('create-request')}
                className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-blue-200"
              >
                <Plus size={16} /> Criar Pedido
              </button>
            </div>

            <div className="space-y-4">
              {filteredProfessionals.length > 0 ? filteredProfessionals.map(pro => (
                <button 
                  key={pro.id}
                  onClick={() => {
                    setSelectedProfessional(pro);
                    setView('professional');
                  }}
                  className="w-full bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4 text-left"
                >
                  <img src={pro.avatar} alt={pro.name} className="w-16 h-16 rounded-2xl object-cover" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-gray-900">{pro.name}</h4>
                      <div className="flex items-center gap-1 text-yellow-500 font-bold text-xs">
                        <Star size={12} fill="currentColor" /> {pro.rating}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{pro.location}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {pro.skills.map((s, i) => (
                        <span key={i} className="bg-gray-100 text-gray-600 text-[8px] font-bold px-2 py-0.5 rounded uppercase">{s}</span>
                      ))}
                    </div>
                  </div>
                </button>
              )) : (
                <div className="text-center py-12 space-y-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
                    <Search size={40} />
                  </div>
                  <p className="text-gray-500 font-medium">Nenhum profissional encontrado nesta categoria.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {view === 'professional' && selectedProfessional && (
          <div className="space-y-8">
            <div className="flex flex-col items-center text-center space-y-4">
              <img src={selectedProfessional.avatar} alt={selectedProfessional.name} className="w-32 h-32 rounded-[40px] object-cover shadow-xl" />
              <div>
                <h3 className="text-2xl font-black text-gray-900">{selectedProfessional.name}</h3>
                <p className="text-blue-600 font-bold uppercase tracking-widest text-sm">{selectedProfessional.category}</p>
              </div>
              <div className="flex gap-6">
                <div className="text-center">
                  <p className="text-xl font-black text-gray-900">{selectedProfessional.rating}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Avaliação</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-black text-gray-900">{selectedProfessional.reviewsCount}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Serviços</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-black text-gray-900">Sim</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Verificado</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-gray-900">Sobre</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{selectedProfessional.description}</p>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-gray-900">Habilidades</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProfessional.skills.map((s, i) => (
                  <span key={i} className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl text-xs font-bold">{s}</span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-gray-900">Avaliações Recentes</h4>
                <button className="text-blue-600 text-xs font-bold">Ver todas</button>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'Juliana M.', rating: 5, comment: 'Excelente profissional, muito pontual e limpo.' },
                  { name: 'Pedro H.', rating: 4, comment: 'Bom trabalho, recomendo.' }
                ].map((rev, i) => (
                  <div key={i} className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-bold text-gray-900 text-xs">{rev.name}</p>
                      <div className="flex text-yellow-500">
                        {[...Array(rev.rating)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-[32px] border border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Contato Direto</p>
                  <p className="text-xs text-gray-500">Disponível agora</p>
                </div>
              </div>
              <button className="bg-green-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-green-200 active:scale-95 transition-transform">
                Chamar
              </button>
            </div>

            <button className="w-full py-4 text-red-500 font-bold text-xs flex items-center justify-center gap-2">
              <AlertCircle size={14} /> Denunciar Perfil
            </button>
          </div>
        )}

        {view === 'create-request' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">O que você precisa?</label>
              <textarea 
                value={requestDesc}
                onChange={(e) => setRequestDesc(e.target.value)}
                placeholder="Descreva o serviço com detalhes..."
                className="w-full bg-gray-50 border border-gray-100 rounded-3xl p-4 min-h-[150px] focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700">Localização</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  value={requestLoc}
                  onChange={(e) => setRequestLoc(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>
            </div>

            <button 
              onClick={handleCreateRequest}
              className="w-full py-5 bg-blue-600 text-white rounded-3xl font-bold text-lg shadow-xl shadow-blue-200 active:scale-95 transition-transform"
            >
              Publicar Pedido
            </button>
          </div>
        )}

        {view === 'my-requests' && (
          <div className="space-y-6">
            <div className="space-y-4">
              {serviceRequests.filter(r => r.userId === user.id).map(req => (
                <div key={req.id} className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="bg-blue-100 text-blue-600 text-[10px] font-black px-2 py-1 rounded uppercase">{req.category}</span>
                      <h4 className="font-bold text-gray-900 mt-2">{req.description}</h4>
                    </div>
                    <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full">Aberto</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <MapPin size={12} /> {req.location} • {req.timestamp}
                  </div>
                  <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                    <p className="text-xs font-bold text-gray-500">3 propostas recebidas</p>
                    <button className="text-blue-600 font-bold text-sm">Ver Propostas</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'provider-dashboard' && (
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-900 to-blue-900 rounded-[40px] p-8 text-white space-y-6 relative overflow-hidden">
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Saldo Prestador</p>
                  <h3 className="text-3xl font-black mt-1">R$ 342,00</h3>
                </div>
                <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-md">
                  <Briefcase size={24} />
                </div>
              </div>
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Serviços</p>
                  <p className="text-lg font-bold">12</p>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Avaliação</p>
                  <p className="text-lg font-bold">4.9 ★</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setView('available-requests')}
                className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center gap-3"
              >
                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
                  <Search size={32} />
                </div>
                <span className="font-bold text-gray-800 text-sm">Buscar Bicos</span>
              </button>
              <button className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center gap-3">
                <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center">
                  <User size={32} />
                </div>
                <span className="font-bold text-gray-800 text-sm">Meu Perfil</span>
              </button>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-gray-900 text-lg">Propostas Enviadas</h3>
              <div className="bg-gray-100 rounded-3xl p-8 text-center border-2 border-dashed border-gray-200">
                <p className="text-gray-400 font-bold">Nenhuma proposta ativa.</p>
                <button 
                  onClick={() => setView('available-requests')}
                  className="text-blue-600 text-sm font-bold mt-2"
                >
                  Ver pedidos abertos
                </button>
              </div>
            </div>
          </div>
        )}

        {view === 'available-requests' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-gray-500">{serviceRequests.length} pedidos encontrados</p>
              <button className="p-2 bg-gray-100 rounded-xl text-gray-600">
                <Filter size={20} />
              </button>
            </div>

            <div className="space-y-4">
              {serviceRequests.map(req => (
                <button 
                  key={req.id}
                  onClick={() => {
                    setSelectedRequest(req);
                    setView('request-detail');
                  }}
                  className="w-full bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm text-left space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                        {req.userName[0]}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{req.userName}</h4>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">{req.category}</p>
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-gray-300" />
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">{req.description}</p>
                  <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold">
                    <MapPin size={12} /> {req.location} • {req.timestamp}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {view === 'request-detail' && selectedRequest && (
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-[40px] border border-gray-100 shadow-sm space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl font-black">
                  {selectedRequest.userName[0]}
                </div>
                <div>
                  <h3 className="text-xl font-black text-gray-900">{selectedRequest.userName}</h3>
                  <span className="bg-blue-100 text-blue-600 text-[10px] font-black px-2 py-1 rounded uppercase">{selectedRequest.category}</span>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Descrição do Serviço</p>
                <p className="text-gray-700 leading-relaxed">{selectedRequest.description}</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin size={16} className="text-blue-600" />
                <span>{selectedRequest.location}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-gray-900">Enviar Proposta</h4>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase">Sua Mensagem</label>
                  <textarea 
                    value={proposalMsg}
                    onChange={(e) => setProposalMsg(e.target.value)}
                    placeholder="Olá! Posso te ajudar com isso..."
                    className="w-full bg-gray-50 border border-gray-100 rounded-3xl p-4 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase">Valor Estimado (Opcional)</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="number" 
                      value={proposalPrice}
                      onChange={(e) => setProposalPrice(e.target.value)}
                      placeholder="0,00"
                      className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                    />
                  </div>
                </div>
                <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 flex items-start gap-3">
                  <AlertCircle size={20} className="text-orange-500 shrink-0" />
                  <p className="text-[10px] text-orange-700 font-medium">
                    Para enviar esta proposta, será descontado 1 crédito do seu plano.
                  </p>
                </div>
                <button 
                  onClick={handleSendProposal}
                  className="w-full py-5 bg-blue-600 text-white rounded-3xl font-bold text-lg shadow-xl shadow-blue-200 active:scale-95 transition-transform"
                >
                  Enviar Proposta
                </button>
              </div>
            </div>
          </div>
        )}

        {view === 'all-categories' && (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-3">
              {SERVICE_CATEGORIES.map(cat => (
                <button 
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.name);
                    setView('category');
                  }}
                  className="flex flex-col items-center gap-2 bg-white p-4 rounded-3xl border border-gray-100 shadow-sm active:scale-95 transition-transform"
                >
                  <span className="text-3xl">{cat.icon}</span>
                  <span className="text-[10px] font-bold text-gray-600 uppercase text-center">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {view === 'all-professionals' && (
          <div className="space-y-6">
            <div className="space-y-4">
              {professionals.map(pro => (
                <button 
                  key={pro.id}
                  onClick={() => {
                    setSelectedProfessional(pro);
                    setView('professional');
                  }}
                  className="w-full bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4 text-left"
                >
                  <img src={pro.avatar} alt={pro.name} className="w-16 h-16 rounded-2xl object-cover" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-gray-900">{pro.name}</h4>
                      <div className="flex items-center gap-1 text-yellow-500 font-bold text-xs">
                        <Star size={12} fill="currentColor" /> {pro.rating}
                      </div>
                    </div>
                    <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{pro.category}</p>
                    <p className="text-xs text-gray-500 mt-1 line-clamp-1">{pro.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {view === 'register-provider' && (
          <div className="space-y-8 pb-12">
            <div className="bg-blue-50 p-6 rounded-[32px] border border-blue-100 flex flex-col items-center text-center space-y-3">
              <div className="w-20 h-20 bg-white rounded-[24px] shadow-sm flex items-center justify-center text-blue-600">
                <Camera size={32} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Foto de Perfil</h4>
                <p className="text-xs text-gray-500">Uma boa foto transmite confiança</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 flex items-center gap-2">
                  <User size={18} className="text-blue-600" /> Dados Pessoais
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  <input type="text" placeholder="Nome Completo" className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium" />
                  <input type="text" placeholder="CPF" className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium" />
                  <input type="text" placeholder="Telefone / WhatsApp" className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium" />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 flex items-center gap-2">
                  <Briefcase size={18} className="text-blue-600" /> Atuação Profissional
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  <select className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium appearance-none">
                    <option value="">Tipo de Serviço</option>
                    {SERVICE_CATEGORIES.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                  </select>
                  <input type="text" placeholder="Profissão / Especialidade" className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium" />
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input type="text" placeholder="Preço Médio (ex: R$ 100/hora)" className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium" />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-gray-900 flex items-center gap-2">
                  <FileText size={18} className="text-blue-600" /> Experiência e Currículo
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  <textarea placeholder="O que você faz? Descreva seus serviços..." className="w-full bg-gray-50 border border-gray-100 rounded-3xl p-4 min-h-[120px] focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium" />
                  <textarea placeholder="Sua experiência profissional..." className="w-full bg-gray-50 border border-gray-100 rounded-3xl p-4 min-h-[100px] focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium" />
                  
                  <div className="border-2 border-dashed border-gray-200 rounded-3xl p-8 flex flex-col items-center text-center space-y-2">
                    <Upload size={32} className="text-gray-400" />
                    <div>
                      <p className="font-bold text-gray-700">Subir Currículo (PDF)</p>
                      <p className="text-[10px] text-gray-400 uppercase">Opcional - Máximo 5MB</p>
                    </div>
                  </div>

                  <div className="border-2 border-dashed border-gray-200 rounded-3xl p-8 flex flex-col items-center text-center space-y-2">
                    <Shield size={32} className="text-gray-400" />
                    <div>
                      <p className="font-bold text-gray-700">Documentos (RG/CNH)</p>
                      <p className="text-[10px] text-gray-400 uppercase">Para verificação de segurança</p>
                    </div>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setView('provider-dashboard')}
                className="w-full py-5 bg-blue-600 text-white rounded-3xl font-bold text-lg shadow-xl shadow-blue-200 active:scale-95 transition-transform"
              >
                Finalizar Cadastro
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MuralServicos;
