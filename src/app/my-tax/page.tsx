'use client';

import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { ArrowDownRight, ArrowUpRight, Filter, Download, Info, CheckCircle2, AlertCircle, Calculator } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function MyTax() {
  const [showDisputeModal, setShowDisputeModal] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<any>(null);
  const [disputedItems, setDisputedItems] = useState<number[]>([]); // Array of IDs
  
  // New Calculation Modal
  const [showCalcModal, setShowCalcModal] = useState(false);
  const [selectedCalc, setSelectedCalc] = useState<any>(null);

  // Mock data for pie chart
  const taxBreakdown = [
    { name: 'TDS (Salary)', value: 450000, color: '#1c2b59' },
    { name: 'TDS (Interest)', value: 25000, color: '#f97316' },
    { name: 'TCS (Foreign Tour)', value: 15000, color: '#3b82f6' },
    { name: 'Advance Tax', value: 100000, color: '#10b981' },
  ];

  // Mock data for Bar chart (Monthly comparison)
  const monthlyData = [
    { name: 'Apr', tds: 37500 },
    { name: 'May', tds: 37500 },
    { name: 'Jun', tds: 37500, advance: 15000 },
    { name: 'Jul', tds: 39500 },
    { name: 'Aug', tds: 37500 },
    { name: 'Sep', tds: 37500, advance: 30000 },
    { name: 'Oct', tds: 42000 },
    { name: 'Nov', tds: 37500 },
  ];

  const transactions = [
    { id: 1, date: '05 Nov 2026', deductor: 'Tech Corp India Pvt Ltd', tan: 'MUMT12345E', section: '192 - Salary', amount: '₹1,50,000', tds: '₹37,500', status: 'Matched' },
    { id: 2, date: '31 Oct 2026', deductor: 'HDFC Bank Ltd', tan: 'MUMH98765A', section: '194A - Interest', amount: '₹45,000', tds: '₹4,500', status: 'Matched' },
    { id: 3, date: '15 Oct 2026', deductor: 'MakeMyTrip (India) Pvt Ltd', tan: 'DELM44556G', section: '206C(1G) - Foreign Remittance', amount: '₹3,00,000', tds: '₹15,000', status: 'Matched' },
    { id: 4, date: '05 Oct 2026', deductor: 'Tech Corp India Pvt Ltd', tan: 'MUMT12345E', section: '192 - Salary', amount: '₹1,50,000', tds: '₹37,500', status: 'Matched' },
    { id: 5, date: '12 Sep 2026', deductor: 'State Bank of India', tan: 'SBIN000001', section: '194A - Interest', amount: '₹80,000', tds: '₹8,000', status: 'Mismatch' },
    { id: 6, date: '05 Sep 2026', deductor: 'Tech Corp India Pvt Ltd', tan: 'MUMT12345E', section: '192 - Salary', amount: '₹1,50,000', tds: '₹37,500', status: 'Matched' },
    { id: 7, date: '20 Aug 2026', deductor: 'Zerodha Broking Ltd', tan: 'BLRZ45678W', section: '194 - Dividend', amount: '₹25,000', tds: '₹2,500', status: 'Matched' },
    { id: 8, date: '15 Jul 2026', deductor: 'Reliance Industries', tan: 'MUMR77889Q', section: '194 - Dividend', amount: '₹50,000', tds: '₹5,000', status: 'Matched' },
  ];

  const handleDispute = (entry: any) => {
    setSelectedEntry(entry);
    setShowDisputeModal(true);
  };

  const confirmDispute = () => {
    setDisputedItems([...disputedItems, selectedEntry.id]);
    setShowDisputeModal(false);
  };
  
  const handleViewCalc = (entry: any) => {
    setSelectedCalc(entry);
    setShowCalcModal(true);
  };

  return (
    <ProtectedRoute>
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 w-full">
        
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
              Live Tax Ledger
              <div className="relative inline-block group/info ml-2">
                <Info className="w-5 h-5 text-itd-orange cursor-pointer" />
                <div className="absolute hidden group-hover/info:block z-50 w-64 p-3 mt-2 text-xs text-white bg-gray-900 rounded shadow-lg left-0 top-full pointer-events-none">
                  Vision: Replace the archaic 26AS format. Provide a beautiful, real-time dashboard of all taxes deducted and collected, with a seamless dispute mechanism if the deductor made a mistake.
                </div>
              </div>
            </h1>
            <p className="text-sm md:text-base text-gray-500 mt-1">Real-time tracking of TDS, TCS, and Advance Tax for FY 2026-27</p>
          </div>
          <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-50 shadow-sm transition-colors">
            <Download className="w-4 h-4" /> Download 26AS Equivalent
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <div className="text-gray-500 text-sm font-bold tracking-wide uppercase mb-4">Total Tax Paid</div>
            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">₹5,90,000</div>
            <div className="text-sm text-gray-500 flex items-center mt-4">
              <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-600 font-medium">+12%</span> vs last year
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <div className="text-gray-500 text-sm font-bold tracking-wide uppercase mb-4">Unmatched Entries</div>
            <div className="text-3xl md:text-4xl font-bold text-red-600 mb-2">1</div>
            <div className="text-sm text-gray-500 flex items-center mt-4">
              <AlertCircle className="w-4 h-4 text-red-500 mr-1" />
              Action required to avoid notices
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded-2xl shadow-sm border border-green-200">
            <div className="text-green-800 text-sm font-bold tracking-wide uppercase mb-4">Current Status</div>
            <div className="text-xl md:text-2xl font-bold text-green-900 mb-1">Excess Tax Paid</div>
            <div className="text-lg text-green-700">Expected Refund: ₹15,000</div>
            <button 
              onClick={() => handleViewCalc({ deductor: 'Government of India', section: 'Refund', amount: '₹15,000', tds: '₹15,000' })}
              className="mt-4 text-xs bg-green-600 text-white px-3 py-1.5 rounded-full font-medium hover:bg-green-700 transition-colors"
            >
              View Calculation
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Tax Credit Breakdown</h3>
            <div className="h-[250px] flex items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={taxBreakdown} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {taxBreakdown.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                  </Pie>
                  <RechartsTooltip formatter={(value: any) => `₹${value.toLocaleString()}`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="w-1/2">
                {taxBreakdown.map((item, index) => (
                  <div key={index} className="flex items-center justify-between mb-3 last:mb-0">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-sm text-gray-600">{item.name}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">₹{(item.value / 1000).toFixed(0)}k</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Month-over-Month Accrual</h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} tickFormatter={(value) => `₹${value/1000}k`} />
                  <RechartsTooltip cursor={{ fill: '#f3f4f6' }} />
                  <Bar dataKey="tds" stackId="a" fill="#1c2b59" radius={[0, 0, 4, 4]} name="TDS Deducted" />
                  <Bar dataKey="advance" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} name="Advance Tax" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">Recent Transactions</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Deductor / Collector</th>
                  <th className="p-4 font-medium">Section</th>
                  <th className="p-4 font-medium">Amount Paid</th>
                  <th className="p-4 font-medium">Tax Deducted</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4 whitespace-nowrap text-gray-600">{tx.date}</td>
                    <td className="p-4">
                      <div className="font-bold text-gray-900">{tx.deductor}</div>
                      <div className="text-xs text-gray-500 font-mono mt-0.5">TAN: {tx.tan}</div>
                    </td>
                    <td className="p-4 text-gray-600">{tx.section}</td>
                    <td className="p-4 font-medium text-gray-900">{tx.amount}</td>
                    <td className="p-4 font-bold text-[#1c2b59]">{tx.tds}</td>
                    <td className="p-4">
                      {disputedItems.includes(tx.id) ? (
                         <span className="inline-flex items-center gap-1 bg-orange-50 text-orange-700 px-2.5 py-1 rounded-full text-xs font-medium border border-orange-200">
                           <AlertCircle className="w-3 h-3" /> Disputed
                         </span>
                      ) : tx.status === 'Matched' ? (
                        <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 px-2.5 py-1 rounded-full text-xs font-medium border border-green-200">
                          <CheckCircle2 className="w-3 h-3" /> {tx.status}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-red-50 text-red-700 px-2.5 py-1 rounded-full text-xs font-medium border border-red-200">
                          <AlertCircle className="w-3 h-3" /> {tx.status}
                        </span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2 items-center">
                        <button 
                          onClick={() => handleViewCalc(tx)}
                          className="text-xs font-medium bg-blue-50 text-blue-600 px-2 py-1 rounded hover:bg-blue-100 transition-colors"
                        >
                          View Calculation
                        </button>
                        {disputedItems.includes(tx.id) ? (
                          <button className="text-xs font-medium text-gray-400 cursor-not-allowed">
                             Under Review
                          </button>
                        ) : (
                          <button 
                            onClick={() => handleDispute(tx)}
                            className="text-xs font-medium text-itd-blue hover:text-itd-orange transition-colors"
                          >
                            Raise Dispute
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Dispute Modal */}
      <AnimatePresence>
        {showDisputeModal && selectedEntry && (
          <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2 border-b pb-3">Dispute Tax Entry</h3>
              
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-4 mt-4">
                <div className="text-sm font-bold text-gray-900">{selectedEntry.deductor}</div>
                <div className="text-xs text-gray-500 mb-2">TAN: {selectedEntry.tan}</div>
                <div className="flex justify-between border-t border-gray-200 pt-2 mt-2">
                  <span className="text-sm text-gray-600">TDS Claimed:</span>
                  <span className="text-sm font-bold text-red-600">{selectedEntry.tds}</span>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Reason for dispute</label>
                <select className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-[#1c2b59] outline-none bg-white">
                  <option>TDS deducted but not deposited</option>
                  <option>Incorrect amount reflected</option>
                  <option>I have no relation with this deductor</option>
                  <option>Other reason</option>
                </select>
                <p className="text-xs text-gray-500 mt-2">
                  Raising a dispute will automatically notify the deductor via the portal to rectify the return.
                </p>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowDisputeModal(false)}
                  className="flex-1 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmDispute}
                  className="flex-1 py-2.5 bg-[#1c2b59] text-white rounded-lg font-medium hover:bg-[#121c3b] transition-colors"
                >
                  Notify Deductor
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      {/* Calculation Preview Modal */}
      <AnimatePresence>
        {showCalcModal && selectedCalc && (
          <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
            >
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-[#1c2b59] text-white">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Calculator className="w-5 h-5" /> Tax Calculation Breakdown
                </h3>
                <button onClick={() => setShowCalcModal(false)} className="text-white hover:text-gray-300 text-xl font-bold">×</button>
              </div>
              <div className="p-6">
                <div className="mb-6 text-sm text-gray-600">
                  Detailed view of how the tax was computed for this specific transaction by <strong className="text-gray-900">{selectedCalc.deductor}</strong>.
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-dotted border-gray-300">
                    <span className="text-gray-600">Gross Amount Paid</span>
                    <span className="font-bold text-gray-900">{selectedCalc.amount}</span>
                  </div>
                  
                  {selectedCalc.section.includes('192') && (
                    <>
                      <div className="flex justify-between items-center py-2 border-b border-dotted border-gray-300">
                        <span className="text-gray-600">Standard Deduction Applied</span>
                        <span className="font-medium text-green-600">-₹50,000</span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-dotted border-gray-300">
                        <span className="text-gray-600">Applicable Tax Slab Rate</span>
                        <span className="font-medium text-gray-900">Average Rate (approx 12%)</span>
                      </div>
                    </>
                  )}

                  {selectedCalc.section.includes('194A') && (
                    <div className="flex justify-between items-center py-2 border-b border-dotted border-gray-300">
                      <span className="text-gray-600">Applicable Tax Rate (Sec 194A)</span>
                      <span className="font-medium text-gray-900">10%</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center py-3 bg-blue-50 px-3 rounded-lg mt-4">
                    <span className="font-bold text-[#1c2b59]">Total Tax Deducted</span>
                    <span className="font-bold text-xl text-[#1c2b59]">{selectedCalc.tds}</span>
                  </div>
                </div>

                <div className="mt-8 text-xs text-gray-500 text-center">
                  This mock calculation helps verify if the deductor applied the correct rates as per the Income Tax Act.
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </ProtectedRoute>
  );
}
