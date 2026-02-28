import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  INITIAL_USER, 
  Mission, 
  DAILY_MISSIONS, 
  Order, 
  Professional, 
  ServiceRequest, 
  Proposal, 
  Review, 
  PROFESSIONALS, 
  MOCK_REQUESTS,
  ProtectionSubscription,
  ProtectionBenefitUsage,
  CreditRequest,
  Loan,
  CreditPayment,
  WalletTransaction
} from './lib/utils';

interface AppContextType {
  user: User;
  missions: Mission[];
  orders: Order[];
  professionals: Professional[];
  serviceRequests: ServiceRequest[];
  proposals: Proposal[];
  reviews: Review[];
  protectionSubscription: ProtectionSubscription | null;
  benefitUsage: ProtectionBenefitUsage[];
  creditRequests: CreditRequest[];
  loans: Loan[];
  creditPayments: CreditPayment[];
  userCreditScore: number;
  walletTransactions: WalletTransaction[];
  checkIn: (terminalId: string) => void;
  addPoints: (amount: number) => void;
  useScratchCard: () => void;
  completeMission: (missionId: string) => void;
  subscribeToClub: () => void;
  placeOrder: (order: Omit<Order, 'id' | 'status' | 'timestamp'>) => void;
  addServiceRequest: (request: Omit<ServiceRequest, 'id' | 'status' | 'timestamp' | 'userId' | 'userName'>) => void;
  addProposal: (proposal: Omit<Proposal, 'id' | 'timestamp'>) => void;
  addReview: (review: Omit<Review, 'id' | 'timestamp'>) => void;
  subscribeToProtection: (planId: string) => void;
  useProtectionBenefit: (benefitName: string, storeName: string) => void;
  requestCredit: (data: Omit<CreditRequest, 'id' | 'userId' | 'status' | 'timestamp'>) => void;
  payLoan: (loanId: string, amount: number) => void;
  addBalance: (amount: number, description: string) => void;
  transferBalance: (amount: number, pixKey: string, description?: string) => void;
  payWithBalance: (amount: number, description: string) => boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(INITIAL_USER);
  const [missions, setMissions] = useState<Mission[]>(DAILY_MISSIONS);
  const [orders, setOrders] = useState<Order[]>([]);
  const [professionals, setProfessionals] = useState<Professional[]>(PROFESSIONALS);
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>(MOCK_REQUESTS);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [protectionSubscription, setProtectionSubscription] = useState<ProtectionSubscription | null>(null);
  const [benefitUsage, setBenefitUsage] = useState<ProtectionBenefitUsage[]>([]);
  const [creditRequests, setCreditRequests] = useState<CreditRequest[]>([]);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [creditPayments, setCreditPayments] = useState<CreditPayment[]>([]);
  const [userCreditScore, setUserCreditScore] = useState(450); // Initial score
  const [walletTransactions, setWalletTransactions] = useState<WalletTransaction[]>([]);

  const checkIn = (terminalId: string) => {
    const today = new Date().toISOString().split('T')[0];
    if (user.lastCheckIn === today) return;

    const pointsEarned = user.isClubMember ? 100 : 50; // 2x points for club members
    const xpEarned = user.isClubMember ? 200 : 100;

    setUser(prev => ({
      ...prev,
      points: prev.points + pointsEarned,
      xp: prev.xp + xpEarned,
      streak: prev.streak + 1,
      lastCheckIn: today,
    }));
    completeMission('m1');
  };

  const addPoints = (amount: number) => {
    const finalAmount = user.isClubMember ? amount * 2 : amount;
    setUser(prev => ({ ...prev, points: prev.points + finalAmount }));
  };

  const useScratchCard = () => {
    if (user.scratchCards > 0) {
      setUser(prev => ({ ...prev, scratchCards: prev.scratchCards - 1 }));
    }
  };

  const completeMission = (missionId: string) => {
    setMissions(prev => prev.map(m => {
      if (m.id === missionId && !m.completed) {
        addPoints(m.reward);
        return { ...m, completed: true, progress: m.total };
      }
      return m;
    }));
  };

  const subscribeToClub = () => {
    setUser(prev => ({ ...prev, isClubMember: true }));
  };

  const placeOrder = (newOrderData: Omit<Order, 'id' | 'status' | 'timestamp'>) => {
    const newOrder: Order = {
      ...newOrderData,
      id: `ord-${Math.random().toString(36).substr(2, 9)}`,
      status: 'preparing',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setOrders(prev => [newOrder, ...prev]);
    
    // Simulate order progress
    setTimeout(() => {
      setOrders(prev => prev.map(o => o.id === newOrder.id ? { ...o, status: 'ready' } : o));
    }, 5000);
  };

  const addServiceRequest = (requestData: Omit<ServiceRequest, 'id' | 'status' | 'timestamp' | 'userId' | 'userName'>) => {
    const newRequest: ServiceRequest = {
      ...requestData,
      id: `req-${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      userName: user.name,
      status: 'open',
      timestamp: 'Agora mesmo',
    };
    setServiceRequests(prev => [newRequest, ...prev]);
  };

  const addProposal = (proposalData: Omit<Proposal, 'id' | 'timestamp'>) => {
    const newProposal: Proposal = {
      ...proposalData,
      id: `prop-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: 'Agora mesmo',
    };
    setProposals(prev => [newProposal, ...prev]);
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'timestamp'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `rev-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: 'Agora mesmo',
    };
    setReviews(prev => [newReview, ...prev]);
  };

  const subscribeToProtection = (planId: string) => {
    const newSub: ProtectionSubscription = {
      id: `sub-${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      planId,
      startDate: new Date().toISOString(),
      status: 'active'
    };
    setProtectionSubscription(newSub);
  };

  const useProtectionBenefit = (benefitName: string, storeName: string) => {
    if (!protectionSubscription) return;
    const newUsage: ProtectionBenefitUsage = {
      id: `use-${Math.random().toString(36).substr(2, 9)}`,
      subscriptionId: protectionSubscription.id,
      benefitName,
      storeName,
      timestamp: new Date().toLocaleString('pt-BR'),
      status: 'used'
    };
    setBenefitUsage(prev => [newUsage, ...prev]);
  };

  const requestCredit = (creditData: Omit<CreditRequest, 'id' | 'userId' | 'status' | 'timestamp'>) => {
    const newRequest: CreditRequest = {
      ...creditData,
      id: `cre-${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      status: 'approved', // Auto-approve for demo
      approvedAmount: creditData.requestedAmount,
      timestamp: new Date().toISOString(),
    };
    setCreditRequests(prev => [newRequest, ...prev]);

    // Create a loan if approved
    const newLoan: Loan = {
      id: `loan-${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      amount: creditData.requestedAmount,
      totalToPay: creditData.requestedAmount * 1.05, // 5% fee
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 days
      status: 'active',
      timestamp: new Date().toISOString(),
    };
    setLoans(prev => [newLoan, ...prev]);
  };

  const payLoan = (loanId: string, amount: number) => {
    const newPayment: CreditPayment = {
      id: `pay-${Math.random().toString(36).substr(2, 9)}`,
      loanId,
      amount,
      timestamp: new Date().toISOString(),
    };
    setCreditPayments(prev => [newPayment, ...prev]);
    setLoans(prev => prev.map(l => l.id === loanId ? { ...l, status: 'paid' } : l));
    setUserCreditScore(prev => Math.min(prev + 50, 1000)); // Increase score on payment
  };

  const addBalance = (amount: number, description: string) => {
    const newTransaction: WalletTransaction = {
      id: `trx-${Math.random().toString(36).substr(2, 9)}`,
      type: 'deposit',
      amount,
      description,
      timestamp: new Date().toISOString(),
      status: 'completed'
    };
    setWalletTransactions(prev => [newTransaction, ...prev]);
    setUser(prev => ({ ...prev, balance: prev.balance + amount }));
  };

  const transferBalance = (amount: number, pixKey: string, description?: string) => {
    if (user.balance < amount) return;
    const newTransaction: WalletTransaction = {
      id: `trx-${Math.random().toString(36).substr(2, 9)}`,
      type: 'transfer',
      amount,
      description: description || `Transferência para ${pixKey}`,
      timestamp: new Date().toISOString(),
      status: 'completed'
    };
    setWalletTransactions(prev => [newTransaction, ...prev]);
    setUser(prev => ({ ...prev, balance: prev.balance - amount }));
  };

  const payWithBalance = (amount: number, description: string) => {
    if (user.balance < amount) return false;
    const newTransaction: WalletTransaction = {
      id: `trx-${Math.random().toString(36).substr(2, 9)}`,
      type: 'payment',
      amount,
      description,
      timestamp: new Date().toISOString(),
      status: 'completed'
    };
    setWalletTransactions(prev => [newTransaction, ...prev]);
    setUser(prev => ({ ...prev, balance: prev.balance - amount }));
    return true;
  };

  return (
    <AppContext.Provider value={{ 
      user, 
      missions, 
      orders, 
      professionals,
      serviceRequests,
      proposals,
      reviews,
      protectionSubscription,
      benefitUsage,
      creditRequests,
      loans,
      creditPayments,
      userCreditScore,
      walletTransactions,
      checkIn, 
      addPoints, 
      useScratchCard, 
      completeMission, 
      subscribeToClub, 
      placeOrder,
      addServiceRequest,
      addProposal,
      addReview,
      subscribeToProtection,
      useProtectionBenefit,
      requestCredit,
      payLoan,
      addBalance,
      transferBalance,
      payWithBalance
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
