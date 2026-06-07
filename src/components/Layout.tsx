/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  Network, 
  Briefcase, 
  UserSquare2, 
  Search, 
  RefreshCw, 
  Clock, 
  FileText, 
  Menu, 
  X,
  Gauge,
  BookOpen,
  Wifi,
  WifiOff,
  CloudLightning
} from 'lucide-react';
import { SyncStatus } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  syncStatus: SyncStatus;
  triggerSync: () => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export default function Layout({
  children,
  activeTab,
  setActiveTab,
  syncStatus,
  triggerSync,
  searchTerm,
  setSearchTerm
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState('');

  // Update IST clock every second (UTC + 5:30)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Adjust to IST (UTC + 5:30)
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const istDate = new Date(utc + (3600000 * 5.5));
      
      const timeStr = istDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
      const dateStr = istDate.toLocaleDateString('en-US', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
      setIstTime(`${dateStr} | ${timeStr} (IST)`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'dashboard', name: 'Home Dashboard', icon: BarChart3 },
    { id: 'network', name: 'Explore Network', icon: Network },
    { id: 'packages', name: 'RDSS Packages', icon: Briefcase },
    { id: 'contractors', name: 'Contractors', icon: UserSquare2 },
    { id: 'analytics', name: 'Analytics & Trends', icon: Gauge },
    { id: 'sync', name: 'Sheets Synchronization', icon: RefreshCw },
    { id: 'deployment', name: 'Hostinger Deploy Guide', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200" id="main_wrapper">
      
      {/* GLOBAL HEADER */}
      <header className="bg-slate-900 border-b border-blue-900 text-white shadow-xl sticky top-0 z-50 flex items-center justify-between p-3 md:px-6 transition-all" id="global_header">
        <div className="flex items-center gap-3">
          <button 
            id="mobile_menu_trigger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white rounded-lg focus:outline-none"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <div className="p-2 bg-blue-600 rounded-lg text-white shadow-lg animate-pulse" id="utility_badge">
            <CloudLightning size={24} className="fill-current" />
          </div>
          <div>
            <h1 className="text-sm md:text-lg font-bold tracking-tight text-white flex items-center gap-1.5" id="circle_title">
              RDSS Jalore Circle <span className="text-xs bg-blue-500/20 text-blue-300 font-medium px-2 py-0.5 rounded-full border border-blue-500/30">JDVVNL</span>
            </h1>
            <p className="text-[10px] md:text-xs text-slate-400 font-mono tracking-wide" id="portal_subtitle">
              PROJECT LIFECYCLE MONITORING PORTAL
            </p>
          </div>
        </div>

        {/* CLOCK & STATUS SECTION */}
        <div className="hidden lg:flex items-center gap-6" id="header_status_section">
          {/* Indian Standard Time Clock */}
          <div className="flex items-center gap-2 text-slate-300 bg-slate-950 px-3.5 py-1.5 rounded-lg border border-slate-800 font-mono text-xs shadow-inner">
            <Clock size={14} className="text-blue-400" />
            <span id="ist_clock">{istTime || 'Loading Delhi Time...'}</span>
          </div>

          {/* Sync Badge */}
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium shadow-sm transition-all ${
              syncStatus.dataSource === 'GoogleSheets'
                ? 'bg-emerald-950/40 text-emerald-300 border-emerald-500/30'
                : 'bg-amber-950/40 text-amber-300 border-amber-500/30'
            }`} id="sync_source_badge">
              {syncStatus.dataSource === 'GoogleSheets' ? (
                <>
                  <Wifi size={14} className="text-emerald-400" />
                  <span>SYNC_ACTIVE</span>
                </>
              ) : (
                <>
                  <WifiOff size={14} className="text-amber-400" />
                  <span>LOCAL_FALLBACK</span>
                </>
              )}
            </div>

            <button
              id="header_sync_trigger"
              disabled={syncStatus.isSyncing}
              onClick={triggerSync}
              className={`p-1.5 rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-all disabled:opacity-50 flex items-center justify-center`}
              title="Synchronize Google Sheets Master Data"
            >
              <RefreshCw size={16} className={syncStatus.isSyncing ? 'animate-spin text-blue-400' : ''} />
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 flex" id="main_layout_body">
        {/* SIDEBAR FOR DESKTOP */}
        <aside className="w-64 hidden md:flex flex-col bg-slate-950 text-slate-300 border-r border-slate-950 shadow-2xl p-4 shrink-0 justify-between" id="desktop_sidebar">
          <div className="space-y-6">
            <div className="px-2">
              {/* GLOBAL SEARCH IN SIDEBAR */}
              <div className="relative mt-2" id="sidebar_search_container">
                <Search className="absolute left-3 top-2.5 text-slate-500" size={16} />
                <input
                  id="sidebar_search_input"
                  type="text"
                  placeholder="Search Feeder, Package..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-900 border border-slate-800 hover:border-slate-700 focus:border-blue-500 rounded-lg text-xs placeholder-slate-500 text-slate-200 outline-none transition-all shadow-inner"
                />
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm('')} 
                    className="absolute right-2 top-2 text-[10px] bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 px-1.5 py-0.5 rounded"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <nav className="space-y-1.5" id="desktop_navigation">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2">OPERATIONAL RAILS</p>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    id={`nav_btn_${item.id}`}
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                      isActive 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/10 border border-blue-500/50' 
                        : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100 border border-transparent'
                    }`}
                  >
                    <Icon size={16} className={isActive ? 'text-white' : 'text-slate-400'} />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* JALORE CIRCLE OFFICE SIGNATURE */}
          <div className="border-t border-slate-800 pt-4" id="circle_metadata">
            <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-900 text-center">
              <p className="text-[9px] font-mono text-slate-500 tracking-wider">OFFICE OF SUPERINTENDING ENGINEER</p>
              <p className="text-[10px] font-bold text-slate-400 mt-1">Jalore Discom Circle (O&M)</p>
              <p className="text-[9px] text-slate-600 font-mono mt-1">Hostinger Standalone Direct</p>
            </div>
          </div>
        </aside>

        {/* MOBILE MENU NAV DRAWER */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 md:hidden flex" id="mobile_modal_drawer">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)}></div>
            <div className="relative w-64 bg-slate-950 text-slate-300 h-full flex flex-col p-4 shadow-2xl justify-between">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                  <div className="flex items-center gap-2">
                    <CloudLightning className="text-blue-500" size={18} />
                    <span className="font-bold text-sm text-white">Menu Navigation</span>
                  </div>
                  <button onClick={() => setMobileMenuOpen(false)} className="p-1 text-slate-400 hover:text-white bg-slate-900 rounded">
                    <X size={18} />
                  </button>
                </div>

                <div className="relative" id="mobile_search_container">
                  <Search className="absolute left-3 top-2.5 text-slate-500-xs" size={14} />
                  <input
                    id="mobile_search_input"
                    type="text"
                    placeholder="Search master indexes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 bg-slate-900 border border-slate-800 focus:border-blue-500 rounded-lg text-xs placeholder-slate-500 outline-none text-white"
                  />
                </div>

                <nav className="space-y-1.5">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        id={`mobile_nav_btn_${item.id}`}
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                          isActive 
                            ? 'bg-blue-600 text-white shadow shadow-blue-600/15' 
                            : 'text-slate-400 hover:bg-slate-900 hover:text-slate-100'
                        }`}
                      >
                        <Icon size={16} />
                        <span>{item.name}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Status footer for mobile */}
              <div className="space-y-2 border-t border-slate-900 pt-3">
                <p className="text-[10px] text-slate-500 text-center font-mono">
                  Clock: {istTime.split('|')[1] || 'IST'}
                </p>
                <div className="flex items-center justify-center gap-2 text-xs">
                  <span className={`w-2 h-2 rounded-full ${syncStatus.isConnected ? 'bg-emerald-500 animate-ping' : 'bg-amber-500 animate-pulse'}`}></span>
                  <span className="text-[10px] text-slate-400">{syncStatus.dataSource} active</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* WORKSTAGE VIEWPORT */}
        <main className="flex-grow p-4 md:p-6 overflow-y-auto max-w-full" id="workstage_viewport">
          <div className="max-w-7xl mx-auto space-y-6">
            {searchTerm && (
              <div className="bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/60 p-3 rounded-lg text-xs text-blue-800 dark:text-blue-300 flex items-center justify-between" id="active_search_alert">
                <span>Active Search Filter: Showing results matching "<strong>{searchTerm}</strong>" across all modules.</span>
                <button onClick={() => setSearchTerm('')} className="underline text-blue-600 dark:text-blue-400 hover:text-blue-800 font-bold">Clear Filter</button>
              </div>
            )}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
