'use client';

import React, { useState } from 'react';
import { History, Calendar, Download, Filter, Search, CheckCircle2, AlertTriangle, ArrowRight, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAppContext } from '@/context/AppContext';

export default function AisTimeline() {
  const { aisData, updateAisStatus } = useAppContext();

  // For the confirm/dispute animations
  const [animatingId, setAnimatingId] = useState<number | null>(null);
  
  // Filter and Load More states
  const [filterType, setFilterType] = useState<'all' | 'pending'>('all');
  const [monthsToShow, setMonthsToShow] = useState(2);

  const loadMoreMonths = () => setMonthsToShow(prev => prev + 2); // Show 2 months initially

  const handleAction = (id: number, status: string) => {
    setAnimatingId(id);
    setTimeout(() => {
      updateAisStatus(id, status);
      setAnimatingId(null);
    }, 400); // Wait for animation
  };

  // Get filtered and sliced data
  const processedData = aisData
    .map(monthGroup => {
      if (filterType === 'pending') {
        return {
          ...monthGroup,
          items: monthGroup.items.filter((item: any) => item.status === 'Pending Verification')
        };
      }
      return monthGroup;
    })
    .filter(monthGroup => monthGroup.items.length > 0)
    .slice(0, monthsToShow);

  const pendingCount = aisData.reduce((acc, monthGroup) => {
    return acc + monthGroup.items.filter((item: any) => item.status === 'Pending Verification').length;
  }, 0);

  return (
    <ProtectedRoute>
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-6 md:py-8 w-full">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center">
              Interactive AIS Timeline
              <div className="relative inline-block group/info ml-2">
                <Info className="w-5 h-5 text-itd-orange cursor-pointer" />
                <div className="absolute hidden group-hover/info:block z-50 w-64 p-3 mt-2 text-xs text-white bg-gray-900 rounded shadow-lg left-0 top-full pointer-events-none">
                  Vision: Transform the complex AIS tabular report into an intuitive social-media-style timeline. Users can verify or flag transactions continuously throughout the year.
                </div>
              </div>
            </h1>
            <p className="text-sm md:text-base text-gray-500 mt-1">Review your financial footprint as reported by banks and institutions.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button 
              onClick={() => setFilterType('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filterType === 'all' ? 'bg-[#1c2b59] text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
            >
              All Data
            </button>
            <button 
              onClick={() => setFilterType('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${filterType === 'pending' ? 'bg-[#1c2b59] text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}
            >
              Pending Only
              {pendingCount > 0 && (
                <span className={`${filterType === 'pending' ? 'bg-white text-[#1c2b59]' : 'bg-red-500 text-white'} text-[10px] px-1.5 py-0.5 rounded-full`}>
                  {pendingCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Load More Button (Top) */}
        {monthsToShow < aisData.length && (
          <div className="flex justify-center mb-10">
            <button 
              onClick={loadMoreMonths}
              className="flex items-center gap-2 text-itd-blue font-semibold hover:bg-blue-50 px-6 py-2 rounded-full transition-colors border border-blue-100 shadow-sm bg-white"
            >
              <History className="w-4 h-4" /> Load Previous Months
            </button>
          </div>
        )}

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {processedData.length === 0 ? (
            <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-gray-200 border-dashed">
              No transactions match this filter.
            </div>
          ) : (
            processedData.map((monthGroup, groupIdx) => (
              <div key={groupIdx} className="mb-12">
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-bold shadow-md">
                    {monthGroup.month}
                  </div>
                  <div className="h-px bg-gray-200 flex-1"></div>
                </div>

                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-4 before:translate-x-[2px] md:before:ml-6 md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-gray-200 before:via-gray-200 before:to-transparent">
                  {monthGroup.items.map((item: any) => (
                    <motion.div 
                      key={item.id}
                      layout
                      className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                    >
                      {/* Timeline Dot */}
                      <div className="flex items-center justify-center w-9 h-9 md:w-12 md:h-12 rounded-full border-2 md:border-4 border-white bg-white shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
                        <div className={`w-3 h-3 md:w-4 md:h-4 rounded-full ${item.color}`}></div>
                      </div>
                      
                      {/* Card Content */}
                      <motion.div 
                        animate={animatingId === item.id ? { scale: 0.95, opacity: 0.8 } : { scale: 1, opacity: 1 }}
                        className="w-[calc(100%-3rem)] md:w-[calc(50%-3rem)] bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow relative"
                      >
                        {/* Arrow connecting dot to card */}
                        <div className="absolute top-4 md:top-5 -left-2.5 md:group-odd:-left-3 md:group-even:-right-3 md:group-even:left-auto w-3 h-3 bg-white border-t border-l md:group-even:border-l-0 md:group-even:border-r border-gray-200 transform -rotate-45 md:group-even:rotate-45"></div>
                        
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-xs font-bold text-gray-500 tracking-wider uppercase">{item.date}</span>
                          {item.status === 'Verified' && (
                            <span className="bg-green-100 text-green-700 p-1 rounded-full"><CheckCircle2 className="w-4 h-4" /></span>
                          )}
                          {item.status === 'Disputed' && (
                            <span className="bg-red-100 text-red-700 p-1 rounded-full"><AlertTriangle className="w-4 h-4" /></span>
                          )}
                        </div>
                        
                        <h4 className="font-bold text-gray-900 text-lg mb-1">{item.type}</h4>
                        <p className="text-gray-500 text-sm mb-4">{item.source}</p>
                        
                        <div className="flex justify-between items-end border-t border-gray-100 pt-4">
                          <div>
                            <div className="text-xs text-gray-400 mb-0.5">Reported Amount</div>
                            <div className="font-bold text-[#1c2b59] text-xl">{item.amount}</div>
                          </div>
                          
                          {item.status === 'Pending Verification' ? (
                            <div className="flex gap-2">
                              <button 
                                onClick={() => handleAction(item.id, 'Disputed')}
                                className="px-3 py-1.5 border border-red-200 text-red-600 bg-red-50 rounded text-xs font-medium hover:bg-red-100 transition-colors"
                              >
                                Dispute
                              </button>
                              <button 
                                onClick={() => handleAction(item.id, 'Verified')}
                                className="px-3 py-1.5 bg-green-600 text-white rounded text-xs font-medium hover:bg-green-700 transition-colors"
                              >
                                Confirm
                              </button>
                            </div>
                          ) : (
                            <div className={`text-xs font-bold ${item.status === 'Verified' ? 'text-green-600' : 'text-red-600'}`}>
                              {item.status}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))
          )}
          
          {filterType === 'all' && monthsToShow < aisData.length && (
            <div className="text-center pb-12">
              <button 
                onClick={() => setMonthsToShow(prev => prev + 2)}
                className="bg-white border border-gray-300 text-gray-600 px-6 py-2.5 rounded-full font-medium hover:bg-gray-50 transition-colors shadow-sm"
              >
                Load Previous Months
              </button>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
