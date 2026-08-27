import React from 'react';
import Link from 'next/link';
import { Search, Phone, Globe, ChevronDown, Bell, ChevronLeft, ChevronRight, Pause, Info } from 'lucide-react';
import MockLink from './ui/MockLink';

export default function Header() {
  return (
    <header className="w-full flex flex-col bg-white border-b border-gray-200">
      {/* Top Bar (White) */}
      <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-8 py-3 max-w-[1440px] mx-auto w-full">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="/">
            <img 
              src="https://www.incometax.gov.in/iec/foportal/themes/custom/itdbase/logo.svg" 
              alt="Income Tax Department Logo" 
              className="h-10 md:h-16"
            />
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mt-4 md:mt-0 text-[12px] md:text-[13px] font-medium text-gray-700">
          <MockLink className="hidden md:flex items-center gap-1 cursor-pointer hover:text-[#1b3281]">
            <Phone className="w-4 h-4" />
            <span>Call Us</span>
            <ChevronDown className="w-3 h-3" />
          </MockLink>
          
          <div className="hidden md:block w-px h-4 bg-gray-300"></div>
          
          <MockLink className="flex items-center gap-1 cursor-pointer hover:text-[#1b3281]">
            <Globe className="w-4 h-4" />
            <span>English</span>
            <ChevronDown className="w-3 h-3" />
          </MockLink>
          
          <div className="hidden md:block w-px h-4 bg-gray-300"></div>
          
          <div className="hidden md:flex items-center gap-2">
            <button className="px-1.5 py-0.5 border border-transparent hover:border-gray-300 rounded text-xs">A-</button>
            <button className="px-1.5 py-0.5 bg-[#1b3281] text-white rounded text-xs">A</button>
            <button className="px-1.5 py-0.5 border border-transparent hover:border-gray-300 rounded text-xs">A+</button>
          </div>
          
          <div className="hidden md:block w-px h-4 bg-gray-300"></div>
          
          {/* Contrast Toggle */}
          <button className="hidden md:flex w-5 h-5 rounded-full bg-gray-800 text-white items-center justify-center relative overflow-hidden">
             <div className="absolute left-0 top-0 bottom-0 w-1/2 bg-white"></div>
          </button>
          
          <div className="flex items-center gap-2 ml-0 md:ml-2">
            <MockLink className="px-4 md:px-5 py-1.5 border border-[#1b3281] text-[#1b3281] bg-white rounded font-semibold hover:bg-gray-50 transition-colors inline-block">
              Login
            </MockLink>
            <MockLink className="px-4 md:px-5 py-1.5 bg-[#253b80] text-white rounded font-semibold hover:bg-[#1b3281] transition-colors inline-block">
              Register
            </MockLink>
          </div>
        </div>
      </div>

      {/* Main Navigation (Blue) */}
      <div className="bg-[#1b3281] text-white">
        <div className="max-w-[1440px] mx-auto w-full px-2 md:px-8 flex justify-between items-center h-12 text-[13px] md:text-[14px] font-semibold">
          <nav className="flex items-center h-full gap-1 overflow-x-auto no-scrollbar whitespace-nowrap">
            <Link href="/" className="flex items-center h-full px-3 hover:bg-[#253b80] transition-colors">Home</Link>
            <Link href="/dashboard" className="flex items-center h-full px-3 hover:bg-[#253b80] transition-colors gap-1">Dashboard <ChevronDown className="w-4 h-4 hidden md:block" /></Link>
            <Link href="/my-pan" className="flex items-center h-full px-3 hover:bg-[#253b80] transition-colors gap-1">My PAN <ChevronDown className="w-4 h-4 hidden md:block" /></Link>
            <Link href="/my-tax" className="flex items-center h-full px-3 hover:bg-[#253b80] transition-colors gap-1">Live Ledger <ChevronDown className="w-4 h-4 hidden md:block" /></Link>
            <Link href="/ais" className="flex items-center h-full px-3 hover:bg-[#253b80] transition-colors gap-1">AIS Timeline <ChevronDown className="w-4 h-4 hidden md:block" /></Link>
            <Link href="/file" className="flex items-center h-full px-3 hover:bg-[#253b80] transition-colors">Auto-ITR</Link>
            <Link href="/pitch" className="flex items-center h-full px-3 hover:bg-[#253b80] transition-colors text-itd-orange">My Pitch</Link>
          </nav>
          
          <button className="w-12 h-12 bg-[#0070d2] flex items-center justify-center hover:bg-[#005bb5] transition-colors shrink-0 hidden md:flex">
            <Search className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="bg-[#f0f4f8] border-b border-gray-200 py-2">
        <div className="max-w-[1440px] mx-auto w-full px-4 md:px-8 flex items-center justify-between text-[13px] text-[#1b3281] font-medium">
          <button className="p-1 hover:bg-gray-200 rounded text-gray-600"><ChevronLeft className="w-4 h-4" /></button>
          
          <div className="flex-1 flex items-center overflow-hidden px-4 gap-4">
            <div className="flex items-center gap-2 bg-gray-200 px-2 py-1 rounded text-gray-700 text-xs shrink-0">
              <Bell className="w-3 h-3" />
              <span>Update</span>
            </div>
            <div className="truncate flex-1">
              Welcome to the new Income Tax Portal 2.0 (Prototype). Experience the new Auto-ITR, Live Ledger and PAN security features seamlessly.
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            <button className="p-1 hover:bg-gray-200 rounded text-[#1b3281]"><Pause className="w-4 h-4" fill="currentColor" /></button>
            <button className="p-1 hover:bg-gray-200 rounded text-gray-600"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </header>
  );
}
