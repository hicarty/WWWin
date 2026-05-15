'use client';

import { useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { ReturnerDashboard } from '@/components/ReturnerDashboard';
import { EmployerDashboard } from '@/components/EmployerDashboard';

export default function Home() {
  const [isEmployer, setIsEmployer] = useState(false);

  return (
    <div className={isEmployer ? 'employer-theme' : 'returner-theme'}>
      <div className="min-h-screen" style={{ backgroundColor: '#EFEDE7' }}>
        {/* Header with Toggle */}
        <header className="border-b border-[#EDBCC4]/30 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-3 md:py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center gap-2 md:gap-3">
                <div className="flex flex-col">
                  <span className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">her momentum</span>
                  <span className="text-[10px] md:text-xs text-[#E39B82] font-medium tracking-widest uppercase">Powered by Pearl AI</span>
                </div>
              </div>

              {/* View Toggle */}
              <div className="flex items-center gap-2 md:gap-3 bg-[#EFEDE7] rounded-full px-3 md:px-4 py-1.5 md:py-2 border border-[#EDBCC4]/30">
                <span className={`text-xs md:text-sm font-medium transition-colors ${!isEmployer ? 'text-[#E39B82]' : 'text-slate-400'}`}>
                  Returner
                </span>
                <Switch
                  checked={isEmployer}
                  onCheckedChange={setIsEmployer}
                  className="data-[state=checked]:bg-[#E39B82] data-[state=unchecked]:bg-[#EDBCC4]"
                />
                <span className={`text-xs md:text-sm font-medium transition-colors ${isEmployer ? 'text-[#E39B82]' : 'text-slate-400'}`}>
                  Employer
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main>
          {isEmployer ? <EmployerDashboard /> : <ReturnerDashboard />}
        </main>

        {/* Footer */}
        <footer className="border-t border-[#EDBCC4]/30 bg-white/50 py-6 mt-12">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm text-slate-600">
              Founded by{' '}
              <a
                href="https://www.linkedin.com/in/tolu-taiwo-adebayo-9282402a9/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E39B82] hover:underline font-medium"
              >
                Tolu Taiwo-Adebayo
              </a>
            </p>
            <p className="text-xs text-slate-500 mt-2">Unlocking overlooked talent.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
