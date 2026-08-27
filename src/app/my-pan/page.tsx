'use client';

import React, { useState } from 'react';
import { ShieldAlert, Building2, CreditCard, Landmark, CheckCircle2, History, AlertTriangle, Fingerprint, Lock, FileText, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAppContext } from '@/context/AppContext';

export default function MyPanHub() {
  const [activeTab, setActiveTab] = useState('connections');
  const [selectedConnection, setSelectedConnection] = useState<any>(null);
  const [showDisputeModal, setShowDisputeModal] = useState(false);
  const [disputeReason, setDisputeReason] = useState('');
  
  const { pan, disputes, addDispute } = useAppContext();

  const connections = [
    { id: 1, type: 'Bank Account', name: 'HDFC Bank - Savings', number: 'XXXX-4321', date: 'Jan 2018', icon: Landmark, status: 'Active', verified: true },
    { id: 2, type: 'Bank Account', name: 'ICICI Bank - Current', number: 'XXXX-9876', date: 'Mar 2020', icon: Landmark, status: 'Active', verified: true },
    { id: 3, type: 'Bank Account', name: 'SBI - Salary', number: 'XXXX-1122', date: 'Jun 2022', icon: Landmark, status: 'Active', verified: true },
    { id: 4, type: 'Credit Card', name: 'SBI Prime Credit Card', number: 'XXXX-5544', date: 'Aug 2021', icon: CreditCard, status: 'Active', verified: true },
    { id: 5, type: 'Credit Card', name: 'HDFC Regalia', number: 'XXXX-8899', date: 'Dec 2023', icon: CreditCard, status: 'Active', verified: true },
    { id: 6, type: 'Demat Account', name: 'Zerodha Broking', number: 'DP-12345', date: 'Feb 2021', icon: Building2, status: 'Active', verified: true },
    { id: 7, type: 'Demat Account', name: 'Upstox', number: 'DP-98765', date: 'Jul 2024', icon: Building2, status: 'Active', verified: true },
    { id: 8, type: 'Loan', name: 'Bajaj Finserv - Personal Loan', number: 'LN-556677', date: 'Oct 2025', icon: FileText, status: 'Active', verified: false, warning: true },
    { id: 9, type: 'Digital Wallet', name: 'Paytm Payments Bank', number: 'XXXX-7788', date: 'May 2019', icon: Smartphone, status: 'Closed', verified: true },
  ];

  const activities = [
    { id: 1, action: 'KYC Verified', entity: 'Groww App', date: '2 days ago', location: 'Mumbai, India', ip: '192.168.1.5', device: 'iPhone 13' },
    { id: 2, action: 'Credit Score Checked', entity: 'CIBIL', date: '1 week ago', location: 'Delhi, India', ip: 'System Auto', device: 'Server' },
    { id: 3, action: 'PAN Linked to Aadhaar', entity: 'UIDAI', date: '2 weeks ago', location: 'System', ip: '-', device: '-' },
    { id: 4, action: 'ITR-1 Filed', entity: 'Income Tax Dept', date: '1 month ago', location: 'Bengaluru, India', ip: '112.134.55.12', device: 'MacBook Pro' },
    { id: 5, action: 'New Credit Card Issued', entity: 'HDFC Bank', date: '2 months ago', location: 'Chennai, India', ip: 'Auto-verify', device: 'Bank System' },
    { id: 6, action: 'Address Updated', entity: 'NSDL', date: '3 months ago', location: 'Pune, India', ip: '103.45.67.89', device: 'Windows PC' },
    { id: 7, action: 'KYC Verified', entity: 'Zerodha', date: '5 months ago', location: 'Mumbai, India', ip: '192.168.1.5', device: 'iPhone 13' },
    { id: 8, action: 'Personal Loan Query', entity: 'Bajaj Finserv', date: '6 months ago', location: 'Unknown', ip: '45.22.11.90', device: 'Android', warning: true },
    { id: 9, action: 'TDS Certificate Generated', entity: 'Tech Corp India', date: '8 months ago', location: 'Hyderabad, India', ip: 'System Auto', device: '-' },
    { id: 10, action: 'Savings Account Opened', entity: 'SBI', date: '1 year ago', location: 'Delhi, India', ip: 'Branch System', device: '-' },
  ];

  const handleDisputeSubmit = () => {
    addDispute({
      entity: selectedConnection.name,
      type: 'Unauthorized Connection',
      reason: disputeReason,
      itemDetails: selectedConnection
    });
    setShowDisputeModal(false);
    setSelectedConnection(null);
    setDisputeReason('');
    setActiveTab('security');
  };

  return (
    <ProtectedRoute>
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-6 md:py-8 w-full">
        
        <div className="mb-6 md:mb-8">
          <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3 mb-2">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">My PAN Hub</h1>
            <span className="bg-[#1c2b59] text-white px-2 py-0.5 md:px-3 md:py-1 rounded text-xs md:text-sm font-bold tracking-widest w-fit">{pan}</span>
          </div>
          <p className="text-sm md:text-base text-gray-500 max-w-2xl">
            Complete visibility of where your Permanent Account Number is being used across the financial ecosystem. 
            Protect your identity from fraudulent loans or unauthorized access.
          </p>
        </div>

        {/* Custom Tabs */}
        <div className="flex overflow-x-auto no-scrollbar space-x-1 mb-6 bg-gray-200 p-1 rounded-xl w-full">
          <button 
            onClick={() => setActiveTab('connections')}
            className={`whitespace-nowrap flex-1 min-w-[140px] md:min-w-0 py-2 px-3 md:px-4 rounded-lg text-xs md:text-sm font-medium transition-colors ${activeTab === 'connections' ? 'bg-white text-[#1c2b59] shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
          >
            Active Connections
          </button>
          <button 
            onClick={() => setActiveTab('activity')}
            className={`whitespace-nowrap flex-1 min-w-[120px] md:min-w-0 py-2 px-3 md:px-4 rounded-lg text-xs md:text-sm font-medium transition-colors ${activeTab === 'activity' ? 'bg-white text-[#1c2b59] shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
          >
            Activity Log
          </button>
          <button 
            onClick={() => setActiveTab('security')}
            className={`whitespace-nowrap flex-1 min-w-[160px] md:min-w-0 py-2 px-3 md:px-4 rounded-lg text-xs md:text-sm font-medium transition-colors flex items-center justify-center gap-1.5 md:gap-2 ${activeTab === 'security' ? 'bg-white text-[#1c2b59] shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
          >
            Security & Disputes
            {disputes.length > 0 && (
              <span className="bg-red-500 text-white text-[10px] w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full">{disputes.length}</span>
            )}
          </button>
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 min-h-[500px]">
          
          {/* CONNECTIONS TAB */}
          {activeTab === 'connections' && (
            <div className="p-4 md:p-6">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-3">
                <h3 className="text-base md:text-lg font-bold text-gray-900">Linked Financial Entities ({connections.length})</h3>
                <button className="text-xs md:text-sm text-itd-blue font-medium hover:underline self-start sm:self-auto">Download Report</button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {connections.map((conn) => (
                  <div key={conn.id} className={`border rounded-xl p-5 relative overflow-hidden transition-all hover:shadow-md ${conn.warning ? 'border-red-200 bg-red-50/30' : 'border-gray-200'}`}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                        <conn.icon className="w-5 h-5" />
                      </div>
                      {conn.verified ? (
                        <span className="text-green-600 flex items-center text-xs font-medium bg-green-50 px-2 py-1 rounded-full"><CheckCircle2 className="w-3 h-3 mr-1" /> Verified</span>
                      ) : (
                        <span className="text-red-600 flex items-center text-xs font-medium bg-red-50 px-2 py-1 rounded-full"><AlertTriangle className="w-3 h-3 mr-1" /> Unverified</span>
                      )}
                    </div>
                    
                    <div className="text-xs text-gray-500 mb-1">{conn.type}</div>
                    <h4 className="font-bold text-gray-900 mb-1">{conn.name}</h4>
                    <div className="text-sm font-mono text-gray-600 mb-4">{conn.number}</div>
                    
                    <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                      <div className="text-xs text-gray-500">Linked: {conn.date}</div>
                      <button 
                        onClick={() => {
                          setSelectedConnection(conn);
                          setShowDisputeModal(true);
                        }}
                        className={`text-xs font-medium px-3 py-1.5 rounded transition-colors ${conn.warning ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                      >
                        Not Mine?
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ACTIVITY TAB */}
          {activeTab === 'activity' && (
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Recent PAN Activities</h3>
              <div className="relative border-l-2 border-gray-200 ml-4 space-y-8">
                {activities.map((act) => (
                  <div key={act.id} className="relative pl-6">
                    <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white ${act.warning ? 'bg-red-500' : 'bg-itd-blue'}`}></div>
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                        <h4 className="font-bold text-gray-900 flex items-center gap-2">
                          {act.action}
                          {act.warning && <span className="bg-red-100 text-red-600 text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">Suspicious</span>}
                        </h4>
                        <span className="text-xs text-gray-500 mt-1 md:mt-0">{act.date}</span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3">
                        <div>
                          <div className="text-xs text-gray-400">Entity</div>
                          <div className="text-sm font-medium">{act.entity}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-400">Location</div>
                          <div className="text-sm font-medium">{act.location}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-400">IP Address</div>
                          <div className="text-sm font-mono text-gray-600">{act.ip}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-400">Device</div>
                          <div className="text-sm font-medium">{act.device}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECURITY TAB */}
          {activeTab === 'security' && (
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="md:col-span-2">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Ongoing Disputes</h3>
                
                {disputes.length === 0 ? (
                  <div className="bg-gray-50 rounded-xl border border-gray-200 border-dashed p-8 text-center text-gray-500">
                    <ShieldAlert className="w-10 h-10 mx-auto text-gray-400 mb-3" />
                    <p>No active disputes regarding PAN usage.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {disputes.map((dispute) => (
                      <div key={dispute.id} className="bg-white border border-red-200 rounded-xl p-5 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">ID: DSP-{dispute.id.slice(-6)}</span>
                            <h4 className="font-bold text-gray-900 mt-2">{dispute.entity}</h4>
                          </div>
                          <span className="text-xs text-gray-500">{dispute.date}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3"><strong>Reason:</strong> {dispute.reason}</p>
                        
                        <div className="bg-gray-50 p-3 rounded-lg text-xs mt-3 flex items-center justify-between">
                          <span className="text-gray-500">Status: <span className="font-bold text-orange-600">Investigation Pending</span></span>
                          <span className="text-itd-blue font-medium cursor-pointer hover:underline">Track Status</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Security Controls</h3>
                <div className="space-y-3">
                  <div className="p-4 border border-gray-200 rounded-xl hover:border-[#1c2b59] transition-colors cursor-pointer group">
                    <div className="flex justify-between items-center mb-2">
                      <div className="font-bold text-gray-900 flex items-center gap-2"><Lock className="w-4 h-4 text-gray-400 group-hover:text-[#1c2b59]" /> Lock PAN</div>
                      <div className="w-10 h-5 bg-gray-200 rounded-full relative">
                        <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 left-0.5 shadow-sm"></div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">Temporarily block all new connections to your PAN.</p>
                  </div>

                  <div className="p-4 border border-gray-200 rounded-xl hover:border-[#1c2b59] transition-colors cursor-pointer group">
                    <div className="flex justify-between items-center mb-2">
                      <div className="font-bold text-gray-900 flex items-center gap-2"><Smartphone className="w-4 h-4 text-gray-400 group-hover:text-green-500" /> WhatsApp Alerts</div>
                      <div className="relative inline-block group/tooltip">
                        <div className="w-10 h-5 bg-green-500 rounded-full relative">
                          <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5 shadow-sm"></div>
                        </div>
                        {/* Custom Tooltip on Hover */}
                        <div className="absolute hidden group-hover/tooltip:block z-50 w-48 p-2 mt-2 text-xs text-white bg-gray-900 rounded shadow-lg right-0 top-full">
                          Vision: Real-time alerts on WhatsApp when a bank queries your PAN.
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">Get notified instantly when your PAN is queried.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Dispute Modal */}
      <AnimatePresence>
        {showDisputeModal && selectedConnection && (
          <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl"
            >
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-center text-gray-900 mb-2">Report Unauthorized Usage</h3>
              <p className="text-center text-sm text-gray-500 mb-6">
                You are about to report <strong className="text-gray-900">{selectedConnection.name}</strong> as an unauthorized connection to your PAN.
              </p>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Reason for dispute</label>
                <textarea 
                  className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
                  rows={3}
                  placeholder="e.g. I never applied for this loan/credit card."
                  value={disputeReason}
                  onChange={(e) => setDisputeReason(e.target.value)}
                ></textarea>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowDisputeModal(false)}
                  className="flex-1 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleDisputeSubmit}
                  disabled={!disputeReason.trim()}
                  className="flex-1 py-2.5 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  Submit Dispute
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </ProtectedRoute>
  );
}
