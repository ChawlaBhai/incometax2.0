import React from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { ExternalLink } from 'lucide-react';

export default function MyPitch() {
  return (
    <ProtectedRoute>
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-12 w-full min-h-[calc(100vh-120px)]">
        <div className="prose prose-lg text-gray-700 leading-relaxed space-y-6">
          <p className="font-bold text-gray-900 text-xl mb-2">
            My Pitch to the Government
          </p>
          
          <p className="text-xl font-medium text-gray-900">
            This working build shows how we can fix Income Tax Portal using first-principles product thinking and leveraging data the government already holds!
          </p>

          <p>
            PAN Card is India&apos;s strongest identity, connected to every financial instrument- bank accounts, credit cards, loans... Yet it&apos;s just one OTP away from scammers. Why not leverage these connections to give users real-time tracking of linked instruments with WhatsApp alerts? The new <strong>My PAN Hub</strong> solves this, letting you click &apos;Not mine?&apos; to flag misuse and raise disputes instantly.
          </p>

          <p>
            Second, most Indians don&apos;t skip ITR to steal from the government, but because they find it an unwanted hassle or don&apos;t know how to do themselves, and hiring someone is waste of money. Why is filing painful when the government already holds our financial data? The <strong>Auto-ITR Copilot</strong> (powered by an ITD-tailored mini-LLM) turns scary forms into a friendly chat. Taking your financial data, AIS, TIS, Form 16, and bank feeds, it auto-drafts returns in minutes with regional language support—so even a local rickshawala can file for free and build an ITR habit.
          </p>

          <p>
            Finally, the <strong>Live Tax Ledger</strong> replaces ugly 26AS PDFs with real-time TDS tracking, while the <strong>Autopilot dashboard</strong> and <strong>AIS Timeline</strong> make refunds visual and clear.
          </p>

          <p>
            To be honest about backend infrastructure: serving 140 crore citizens with heavy AI models during peak season will crash servers and cost a fortune. The fix is simple—lightweight local code rules for tax math, plus AI caching using a mini tailored LLM.
          </p>

          <p className="font-semibold text-[#1c2b59]">
            This build actually makes tax filing simple, safe, and stress-free for every Indian.
          </p>
          
          <p className="mt-8 text-right font-medium">
            <a href="https://www.linkedin.com/in/13sahajchawla/" target="_blank" rel="noopener noreferrer" className="text-[#1c2b59] hover:underline">
              ~ Sahaj Chawla
            </a>
          </p>
        </div>
        
        <div className="mt-16 border border-gray-200 rounded-xl p-6 bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 bg-white rounded-full border border-gray-200 flex items-center justify-center shrink-0 mx-auto sm:mx-0">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current text-gray-800" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">ChawlaBhai / incometax2.0</h3>
              <p className="text-gray-600 text-sm">Public repository for this prototype build.</p>
              <a href="https://incometax-2.vercel.app" target="_blank" rel="noopener noreferrer" className="text-sm text-[#1c2b59] hover:underline font-medium mt-1 inline-block">
                Live at incometax-2.vercel.app
              </a>
            </div>
          </div>
          <a 
            href="https://github.com/ChawlaBhai/incometax2.0" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-gray-800 transition-colors whitespace-nowrap w-full sm:w-auto"
          >
            View on GitHub <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </ProtectedRoute>
  );
}
