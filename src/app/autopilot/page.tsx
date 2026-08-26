'use client';

import React from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { ArrowLeft, TrendingUp, AlertTriangle, Download, Info } from 'lucide-react';
import Link from 'next/link';

export default function AutopilotDashboard() {
  const incomeBreakdown = [
    { name: 'Salary (After Std. Deduction)', value: 1450000, color: '#1c2b59' },
    { name: 'Business / Profession', value: 350000, color: '#3b82f6' },
    { name: 'Capital Gains', value: 120000, color: '#10b981' },
    { name: 'Other Sources (Interest, etc.)', value: 80000, color: '#f97316' },
  ];

  const taxComparisonData = [
    { name: 'Apr', Estimated: 35000, Paid: 35000 },
    { name: 'May', Estimated: 35000, Paid: 35000 },
    { name: 'Jun', Estimated: 40000, Paid: 42000 },
    { name: 'Jul', Estimated: 35000, Paid: 35000 },
    { name: 'Aug', Estimated: 35000, Paid: 35000 },
    { name: 'Sep', Estimated: 45000, Paid: 46500 },
  ];

  return (
    <ProtectedRoute>
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 w-full">
        {/* Header */}
        <div className="mb-8">
          <Link href="/dashboard" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Dashboard
          </Link>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                Detailed Tax Autopilot
                <div className="relative inline-block group/info ml-2">
                  <Info className="w-5 h-5 text-itd-orange cursor-pointer" />
                  <div className="absolute hidden group-hover/info:block z-50 w-72 p-3 mt-2 text-xs text-white bg-gray-900 rounded shadow-lg left-0 top-full pointer-events-none">
                    Vision: A dynamic projection of the user's income and tax liability based on real-time data from banks, employers, and markets. It eliminates end-of-year surprises.
                  </div>
                </div>
              </h1>
              <p className="text-gray-500">Continuous AI-driven tax estimation for FY 2026-27</p>
            </div>
            <button className="px-4 py-2 bg-[#1c2b59] text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-[#121c3b]">
              <Download className="w-4 h-4" /> Download Projection
            </button>
          </div>
        </div>

        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <div className="text-gray-500 text-sm font-medium mb-1">Estimated Total Income</div>
            <div className="text-3xl font-bold text-gray-900">₹20,00,000</div>
            <div className="text-sm text-gray-500 mt-2">Projected for entire FY based on current run-rate</div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <div className="text-gray-500 text-sm font-medium mb-1">Estimated Tax Liability</div>
            <div className="text-3xl font-bold text-gray-900">₹4,25,000</div>
            <div className="text-sm text-gray-500 mt-2">Under New Tax Regime</div>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl shadow-sm border border-green-200">
            <div className="text-green-800 text-sm font-medium mb-1">Tax Already Paid (TDS/Advance)</div>
            <div className="text-3xl font-bold text-green-700">₹2,28,500</div>
            <div className="text-sm text-green-700 mt-2 font-medium flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" /> On track. No immediate action required.
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          
          {/* Income Split */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Estimated Income Breakdown</h3>
            <div className="h-[300px] flex items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={incomeBreakdown}
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {incomeBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip formatter={(value: any) => `₹${value.toLocaleString()}`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="w-full pl-4">
                {incomeBreakdown.map((item, index) => (
                  <div key={index} className="mb-4 last:mb-0">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-sm font-medium text-gray-700">{item.name}</span>
                    </div>
                    <div className="text-lg font-bold text-gray-900 ml-5">₹{(item.value / 100000).toFixed(2)}L</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tax Comparison */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Estimated Liability vs. Paid</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={taxComparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} tickFormatter={(value) => `₹${value/1000}k`} />
                  <RechartsTooltip cursor={{ fill: '#f3f4f6' }} formatter={(value: any) => `₹${value.toLocaleString()}`} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Bar dataKey="Estimated" fill="#f97316" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  <Bar dataKey="Paid" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-[#1c2b59] mb-4">AI Tax Insights</h3>
          <div className="space-y-3">
            <div className="flex gap-3 bg-white p-4 rounded-xl shadow-sm">
              <div className="mt-0.5"><AlertTriangle className="w-5 h-5 text-yellow-500" /></div>
              <div>
                <div className="font-bold text-gray-900 text-sm">Advance Tax Alert</div>
                <div className="text-gray-600 text-sm">Based on your recent Capital Gains, you may need to pay an advance tax installment of ₹15,000 by Sept 15 to avoid 234C interest.</div>
              </div>
            </div>
            <div className="flex gap-3 bg-white p-4 rounded-xl shadow-sm">
              <div className="mt-0.5"><TrendingUp className="w-5 h-5 text-green-500" /></div>
              <div>
                <div className="font-bold text-gray-900 text-sm">Regime Optimization</div>
                <div className="text-gray-600 text-sm">You are currently on track to save ₹12,400 under the New Tax Regime compared to the Old Regime.</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </ProtectedRoute>
  );
}
