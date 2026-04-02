import React, { useState } from 'react';
import { useRole } from '../hooks/useRole';
import { ChevronDown, User, Shield, ShieldCheck, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

export const Navbar: React.FC = () => {
  const { role, setRole, isAdmin } = useRole();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="h-20 border-b border-white/10 flex items-center justify-between px-8 bg-background sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-semibold hidden md:block">Welcome back, User</h1>
        <div className="md:hidden flex items-center gap-2">
          <div className="bg-accent/20 p-1.5 rounded-lg">
            <Eye className="w-5 h-5 text-accent" />
          </div>
          <span className="text-lg font-bold">Finance.io</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Role Badge */}
        <div className={clsx(
          "px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2 border",
          isAdmin ? "bg-accent/10 text-accent border-accent/20" : "bg-slate-500/10 text-slate-400 border-slate-500/20"
        )}>
          {isAdmin ? <ShieldCheck size={14} /> : <Eye size={14} />}
          {role} Mode
        </div>

        {/* Profile/Role Switcher */}
        <div className="relative">
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 p-1 rounded-full hover:bg-white/5 transition-colors"
          >
            <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center border border-white/10">
              <User size={20} className="text-slate-300" />
            </div>
            <ChevronDown size={16} className={clsx("text-slate-400 transition-transform", isDropdownOpen && "rotate-180")} />
          </button>

          <AnimatePresence>
            {isDropdownOpen && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setIsDropdownOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-48 glass-card border-white/10 p-2 z-20"
                >
                  <p className="px-3 py-2 text-xs text-slate-500 uppercase tracking-wider font-semibold">Switch Role</p>
                  
                  <button
                    onClick={() => {
                      setRole('Viewer');
                      setIsDropdownOpen(false);
                    }}
                    className={clsx(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                      role === 'Viewer' ? "bg-white/5 text-white" : "text-slate-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <Eye size={16} />
                    Viewer
                  </button>

                  <button
                    onClick={() => {
                      setRole('Admin');
                      setIsDropdownOpen(false);
                    }}
                    className={clsx(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors",
                      role === 'Admin' ? "bg-white/5 text-white" : "text-slate-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <Shield size={16} />
                    Admin
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};
