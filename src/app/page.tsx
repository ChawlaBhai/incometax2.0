'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ArrowRight, Fingerprint, Lock, Info } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';

export default function Home() {
  const [panInput, setPanInput] = useState('');
  const router = useRouter();
  const { login, isAuthenticated } = useAppContext();
  
  // Tooltip state
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (panInput.length >= 10) {
      login(panInput);
      router.push('/dashboard');
    }
  };

  const TooltipButton = ({ text, tooltipId }: { text: string, tooltipId: string }) => (
    <div className="relative inline-block ml-2 group">
      <button 
        type="button" 
        className="text-itd-orange hover:text-orange-300"
        onMouseEnter={() => setActiveTooltip(tooltipId)}
        onMouseLeave={() => setActiveTooltip(null)}
      >
        <Info className="w-4 h-4" />
      </button>
      <AnimatePresence>
        {activeTooltip === tooltipId && (
          <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-xl z-50 pointer-events-none"
          >
            {text}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl shadow-xl overflow-hidden min-h-[550px] border border-gray-200">
        {/* Left Side: Info */}
        <div className="bg-gradient-to-b from-[#1c2b59] to-[#0c59ba] p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Welcome to e-Filing 2.0</h2>
            <p className="text-blue-100 mb-10 text-sm">
              A smarter, continuous, and automated way to manage your taxes.
            </p>
            
            <ul className="space-y-6">
              <li className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-itd-orange shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold flex items-center">
                    My PAN Identity
                    <TooltipButton 
                      tooltipId="pan" 
                      text="Vision: Give citizens absolute control over their financial identity. Prevent fraud by allowing users to instantly pause unauthorized PAN connections (like a fake loan)." 
                    />
                  </h4>
                  <p className="text-sm text-blue-200 mt-1">See everywhere your PAN is used securely.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Fingerprint className="w-6 h-6 text-itd-orange shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold flex items-center">
                    Year-Round Autopilot
                    <TooltipButton 
                      tooltipId="autopilot" 
                      text="Vision: Move away from stressful yearly filing. Taxes should be continuous, transparent, and predictable year-round." 
                    />
                  </h4>
                  <p className="text-sm text-blue-200 mt-1">Know your tax liability at any point in the year.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Lock className="w-6 h-6 text-itd-orange shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold flex items-center">
                    Auto ITR Filing
                    <TooltipButton 
                      tooltipId="autoitr" 
                      text="Vision: Financial inclusion. A farmer or daily wager shouldn't need a CA. A multilingual AI on WhatsApp files it instantly based on verified backend data." 
                    />
                  </h4>
                  <p className="text-sm text-blue-200 mt-1">File in 1-click via WhatsApp & AI.</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="mt-12 pt-6 border-t border-white/20 relative z-10">
            <p className="text-xs text-blue-200">
              * This is a simulated prototype for the buildathon. Enter any mock PAN (10 chars) to continue and experience the future of taxation.
            </p>
          </div>
          
          {/* Decorative background element */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        </div>

        {/* Right Side: Login Form */}
        <div className="p-8 md:p-14 flex flex-col justify-center">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8">
              <span className="bg-blue-100 text-[#1c2b59] px-3 py-1 rounded-full text-xs font-bold tracking-wide mb-4 inline-block">PROTOTYPE LOGIN</span>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">Access Dashboard</h3>
              <p className="text-gray-500 text-sm">Enter a mock PAN to access the interactive experience.</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Permanent Account Number (PAN)
                </label>
                <input 
                  type="text" 
                  value={panInput}
                  onChange={(e) => setPanInput(e.target.value.toUpperCase())}
                  placeholder="e.g. ABCDE1234F"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1c2b59] focus:border-[#1c2b59] transition-all uppercase placeholder:normal-case font-medium tracking-wide"
                  required
                  maxLength={10}
                  minLength={10}
                />
                <p className="text-xs text-gray-400 mt-2">Just type any 10 characters to mock the login.</p>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-itd-orange hover:bg-orange-600 text-white font-bold py-3.5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg disabled:opacity-50 hover:-translate-y-0.5"
                disabled={panInput.length < 10}
              >
                Simulate Login <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
