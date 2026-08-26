'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type UserContextType = {
  isAuthenticated: boolean;
  pan: string;
  login: (pan: string) => void;
  logout: () => void;
  disputes: any[];
  addDispute: (dispute: any) => void;
  aisData: any[];
  updateAisStatus: (id: number, status: string) => void;
};

const AppContext = createContext<UserContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pan, setPan] = useState('');
  
  const [disputes, setDisputes] = useState<any[]>([
    {
      id: '984532',
      entity: 'Bajaj Finserv - Personal Loan',
      type: 'Unauthorized Connection',
      reason: 'I never applied for this personal loan. This is fraudulent.',
      date: '12 Aug 2026',
      status: 'Under Review'
    },
    {
      id: '875643',
      entity: 'SBI Prime Credit Card',
      type: 'Incorrect Limit',
      reason: 'The credit limit reported is much higher than my actual limit.',
      date: '05 Jul 2026',
      status: 'Investigation Pending'
    }
  ]);

  // Initial AIS Data
  const [aisData, setAisData] = useState([
    {
      month: 'August 2026',
      items: [
        { id: 1, date: '28 Aug', type: 'Salary', source: 'Tech Corp India Pvt Ltd', amount: '₹1,20,000', status: 'Verified', color: 'bg-blue-500' },
        { id: 2, date: '15 Aug', type: 'Credit Card Bill Paid', source: 'HDFC Bank', amount: '₹45,230', status: 'Verified', color: 'bg-orange-500' },
        { id: 3, date: '10 Aug', type: 'Dividend', source: 'Reliance Industries', amount: '₹45,000', status: 'Pending Verification', color: 'bg-green-500' },
      ]
    },
    {
      month: 'July 2026',
      items: [
        { id: 4, date: '31 Jul', type: 'Salary', source: 'Tech Corp India Pvt Ltd', amount: '₹1,20,000', status: 'Verified', color: 'bg-blue-500' },
        { id: 5, date: '22 Jul', type: 'Mutual Fund Purchase', source: 'Zerodha Broking', amount: '₹25,000', status: 'Verified', color: 'bg-indigo-500' },
        { id: 6, date: '15 Jul', type: 'Property Purchase', source: 'Registrar, Mumbai', amount: '₹85,00,000', status: 'Verified', color: 'bg-purple-500' },
        { id: 7, date: '05 Jul', type: 'TDS Deducted', source: 'HDFC Bank (FD Interest)', amount: '₹4,500', status: 'Verified', color: 'bg-orange-500' },
      ]
    },
    {
      month: 'June 2026',
      items: [
        { id: 8, date: '30 Jun', type: 'Salary', source: 'Tech Corp India Pvt Ltd', amount: '₹1,20,000', status: 'Verified', color: 'bg-blue-500' },
        { id: 9, date: '12 Jun', type: 'Credit Card Bill Paid', source: 'SBI Card', amount: '₹1,12,000', status: 'Pending Verification', color: 'bg-orange-500' },
        { id: 10, date: '05 Jun', type: 'Foreign Remittance', source: 'MakeMyTrip', amount: '₹1,50,000', status: 'Verified', color: 'bg-purple-500' },
      ]
    },
    {
      month: 'May 2026',
      items: [
        { id: 11, date: '31 May', type: 'Salary', source: 'Tech Corp India Pvt Ltd', amount: '₹1,20,000', status: 'Verified', color: 'bg-blue-500' },
        { id: 12, date: '18 May', type: 'Cash Deposit', source: 'ICICI Bank', amount: '₹2,50,000', status: 'Pending Verification', color: 'bg-red-500' },
      ]
    }
  ]);

  useEffect(() => {
    const savedPan = localStorage.getItem('mockPan');
    if (savedPan) {
      setIsAuthenticated(true);
      setPan(savedPan);
    }
  }, []);

  const login = (newPan: string) => {
    localStorage.setItem('mockPan', newPan);
    setPan(newPan);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('mockPan');
    setPan('');
    setIsAuthenticated(false);
  };

  const addDispute = (dispute: any) => {
    setDisputes(prev => [{ ...dispute, id: Date.now().toString(), date: new Date().toLocaleDateString(), status: 'Under Review' }, ...prev]);
  };

  const updateAisStatus = (id: number, status: string) => {
    setAisData(prev => prev.map(group => ({
      ...group,
      items: group.items.map(item => item.id === id ? { ...item, status } : item)
    })));
  };

  return (
    <AppContext.Provider value={{ isAuthenticated, pan, login, logout, disputes, addDispute, aisData, updateAisStatus }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
