'use client';

import React from 'react';
import Link from 'next/link';
import { FileText, ShieldCheck, PieChart, Activity, ArrowRight, User } from 'lucide-react';
import { motion } from 'framer-motion';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAppContext } from '@/context/AppContext';

export default function Dashboard() {
  const { pan, logout } = useAppContext();

  return (
    <ProtectedRoute>
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 w-full">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome, User</h1>
            <p className="text-gray-500 flex items-center gap-2">
              <User className="w-4 h-4" /> PAN: {pan} 
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Verified</span>
            </p>
          </div>
          <button 
            onClick={logout}
            className="text-sm font-medium text-red-600 hover:text-red-800 bg-red-50 px-4 py-2 rounded-lg transition-colors"
          >
            Logout (Reset Demo)
          </button>
        </div>

        {/* Highlight Feature: Year-Round Autopilot */}
        <Link href="/autopilot" className="block mb-8 group">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-[#1c2b59] to-[#0c59ba] rounded-2xl p-8 text-white shadow-lg relative overflow-hidden transition-transform group-hover:scale-[1.01] cursor-pointer"
          >
            <div className="absolute right-0 top-0 w-64 h-full bg-white/5 skew-x-12 transform translate-x-20"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0">
                <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block shadow-sm">Live Status</span>
                <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
                  FY 2026-27 is on Autopilot
                  <ArrowRight className="w-6 h-6 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-orange-400" />
                </h2>
                <p className="text-blue-100 max-w-xl">
                  We are actively tracking your TDS, GST, and investments. Your estimated tax liability is currently in sync with your deductions. Click to view detailed projections.
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-xl min-w-[250px] group-hover:bg-white/20 transition-colors">
                <div className="text-sm text-blue-100 mb-1">Estimated Tax (so far)</div>
                <div className="text-3xl font-bold mb-4">₹4,25,000</div>
                
                <div className="text-sm text-blue-100 mb-1">Tax Already Paid</div>
                <div className="text-3xl font-bold text-green-400">₹2,28,500</div>
                
                <div className="mt-4 pt-3 border-t border-white/20 text-sm font-medium text-green-300">
                  On track. No immediate action needed.
                </div>
              </div>
            </div>
          </motion.div>
        </Link>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Tile 1: My PAN Hub */}
          <Link href="/my-pan">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full flex flex-col hover:border-itd-orange transition-colors cursor-pointer group"
            >
              <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-100 transition-colors">
                <ShieldCheck className="w-6 h-6 text-itd-orange" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">My PAN Hub</h3>
              <p className="text-gray-500 text-sm flex-1">Monitor where your PAN is used. Spot fake loans, block unauthorized access.</p>
              <div className="mt-4 flex items-center text-itd-blue font-medium text-sm group-hover:text-itd-orange transition-colors">
                Manage Security <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </motion.div>
          </Link>

          {/* Tile 2: Live Ledger */}
          <Link href="/my-tax">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full flex flex-col hover:border-itd-orange transition-colors cursor-pointer group"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                <PieChart className="w-6 h-6 text-itd-blue" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Live Ledger</h3>
              <p className="text-gray-500 text-sm flex-1">Real-time breakdown of TDS, TCS, and Advance Tax. Dispute mismatches instantly.</p>
              <div className="mt-4 flex items-center text-itd-blue font-medium text-sm group-hover:text-itd-orange transition-colors">
                View Ledger <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </motion.div>
          </Link>

          {/* Tile 3: AIS Timeline */}
          <Link href="/ais">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full flex flex-col hover:border-itd-orange transition-colors cursor-pointer group"
            >
              <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Interactive AIS</h3>
              <p className="text-gray-500 text-sm flex-1">Your financial transactions in a beautiful timeline. Confirm or dispute items on the go.</p>
              <div className="mt-4 flex items-center text-itd-blue font-medium text-sm group-hover:text-itd-orange transition-colors">
                Check Timeline <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </motion.div>
          </Link>

          {/* Tile 4: Auto ITR */}
          <Link href="/file">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full flex flex-col hover:border-itd-orange transition-colors cursor-pointer group"
            >
              <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-100 transition-colors">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Auto-ITR Copilot</h3>
              <p className="text-gray-500 text-sm flex-1">Chat-based filing experience. Multilingual AI drafts your return for you.</p>
              <div className="mt-4 flex items-center text-itd-blue font-medium text-sm group-hover:text-itd-orange transition-colors">
                Start Filing <ArrowRight className="w-4 h-4 ml-1" />
              </div>
            </motion.div>
          </Link>

        </div>
      </div>
    </ProtectedRoute>
  );
}
