/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Building2, 
  Network, 
  Briefcase, 
  UserSquare2, 
  MapPin, 
  CheckCircle2, 
  TrendingUp, 
  Clock, 
  Gauge, 
  Search, 
  Zap, 
  RefreshCw, 
  ArrowRightCircle,
  HelpCircle,
  ShieldCheck,
  ChevronRight,
  TrendingDown,
  AlertTriangle
} from 'lucide-react';
import { RDSSDatabase, SyncStatus } from '../types';

interface HomeDashboardProps {
  database: RDSSDatabase;
  syncStatus: SyncStatus;
  setActiveTab: (tab: string) => void;
  triggerSync: () => void;
  setSearchTerm: (term: string) => void;
}

export default function HomeDashboard({
  database,
  syncStatus,
  setActiveTab,
  triggerSync,
  setSearchTerm
}: HomeDashboardProps) {

  // Derive all active metrics for counts
  const totalDivisions = database.divisions.length;
  const totalSubdivisions = database.subdivisions.length;
  const totalGSS = database.gss_list.length;
  const totalFeeders = database.feeders.length;
  const totalPackages = database.packages.length;
  
  // Aggregate unique contractors
  const contractors = Array.from(new Set(database.packages.map(p => p.Contractor)));
  const totalContractors = contractors.length;

  // Calculate overall average completion progress
  const averageProgress = database.progress.length > 0
    ? Math.round(database.progress.reduce((sum, current) => sum + current.Progress, 0) / database.progress.length)
    : 0;

  // Derive delayed feeders count
  const delayedFeedersCount = database.feeders.filter((f) => {
    const fdrProgress = database.progress.filter(p => p.Feeder_ID === f.Feeder_ID);
    if (fdrProgress.length === 0) return false;
    const avg = fdrProgress.reduce((sum, curr) => sum + curr.Progress, 0) / fdrProgress.length;
    return avg < 50; // slow progress threshold (< 50%)
  }).length;

  const quickNavCards = [
    { id: 'network', name: 'Explore Network Grid', desc: 'Interact, drill down, browse subdivisions, and review before/after site inspection reports.', icon: Network, bg: 'bg-blue-600' },
    { id: 'packages', name: 'Explore Packages', desc: 'Monitor Loss Reduction and Feeder Segregation progression, feeder assignments, and status metrics.', icon: Briefcase, bg: 'bg-indigo-600' },
    { id: 'contractors', name: 'Explore Contractors', desc: 'Audit work speed benchmarks, active pipelines, and check for slow-moving contractor groups.', icon: UserSquare2, bg: 'bg-purple-600' },
    { id: 'analytics', name: 'Analytics Dashboard', desc: 'Check monthly trends, comparative progress charts, and regional speed benchmarks.', icon: Gauge, bg: 'bg-emerald-600' },
  ];

  return (
    <div className="space-y-6" id="home_dashboard_panel">
      
      {/* MOTIF / HERO SECTION */}
      <div className="bg-slate-900 border border-blue-950 p-6 rounded-2xl text-white relative overflow-hidden shadow-xl" id="hero_section">
        {/* Abstract design elements */}
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute left-1/3 bottom-0 translate-y-12 w-48 h-48 bg-emerald-600/5 rounded-full blur-2xl"></div>

        <div className="relative space-y-4 max-w-2xl">
          <span className="text-[10px] font-bold tracking-widest uppercase bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2.5 py-1 rounded-full">
            Jodhpur Vidyut Vitran Nigam Limited
          </span>
          <h2 className="text-xl md:text-3xl font-extrabold tracking-tight text-white leading-tight">
            RDSS Jalore Project Monitoring Portal
          </h2>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans">
            A feeder-centric management workstation designed to audit electrical infrastructure deployment progress, balances, and documentation in Jalore Circle. Updates are powered directly by Google Sheets with zero administrative overhead.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
            <button
              onClick={() => setActiveTab('network')}
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 px-4 rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all flex items-center gap-2 group"
            >
              <span>Explore Network Grid</span>
              <ArrowRightCircle size={15} className="group-hover:translate-x-1 transition-all" />
            </button>

            <button
              onClick={() => setActiveTab('sync')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 py-2 px-4 rounded-xl transition-all flex items-center gap-2"
            >
              <span>Configure Google Sheets Sync</span>
            </button>
          </div>
        </div>
      </div>

      {/* CORE GRID STATISTICS BOARD */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-7 gap-4" id="stats_highlights">
        
        {/* TOTAL DIVISIONS */}
        <div className="bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-1">
          <p className="text-[9px] uppercase tracking-wider font-mono text-slate-400">Total Divisions</p>
          <div className="flex items-baseline justify-between gap-1 leading-none pt-1">
            <span className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-white">{totalDivisions}</span>
            <span className="text-[10px] text-slate-400">O&amp;M Keys</span>
          </div>
        </div>

        {/* TOTAL SUBDIVISIONS */}
        <div className="bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-1">
          <p className="text-[9px] uppercase tracking-wider font-mono text-slate-400">Subdivisions</p>
          <div className="flex items-baseline justify-between gap-1 leading-none pt-1">
            <span className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-white">{totalSubdivisions}</span>
            <span className="text-[10px] text-slate-400">Jurisdictions</span>
          </div>
        </div>

        {/* TOTAL GSS */}
        <div className="bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-1">
          <p className="text-[9px] uppercase tracking-wider font-mono text-slate-400">Substations (GSS)</p>
          <div className="flex items-baseline justify-between gap-1 leading-none pt-1">
            <span className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-white">{totalGSS}</span>
            <span className="text-[10px] text-slate-400">Grid Nodes</span>
          </div>
        </div>

        {/* TOTAL FEEDERS */}
        <div className="bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-1">
          <p className="text-[9px] uppercase tracking-wider font-mono text-slate-400">Total Feeders</p>
          <div className="flex items-baseline justify-between gap-1 leading-none pt-1">
            <span className="text-xl md:text-2xl font-extrabold text-blue-600 dark:text-blue-400">{totalFeeders}</span>
            <span className="text-[10px] text-slate-400 font-bold">11kV Outlets</span>
          </div>
        </div>

        {/* RDSS PACKAGES */}
        <div className="bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-1">
          <p className="text-[9px] uppercase tracking-wider font-mono text-slate-400">RDSS Packages</p>
          <div className="flex items-baseline justify-between gap-1 leading-none pt-1">
            <span className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-white">{totalPackages}</span>
            <span className="text-[10px] text-indigo-500 font-bold">TN Schemes</span>
          </div>
        </div>

        {/* ACTIVE CONTRACTORS */}
        <div className="bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-1">
          <p className="text-[9px] uppercase tracking-wider font-mono text-slate-400">Contractors</p>
          <div className="flex items-baseline justify-between gap-1 leading-none pt-1">
            <span className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-white">{totalContractors}</span>
            <span className="text-[10px] text-slate-400">Empaneled Partners</span>
          </div>
        </div>

        {/* CIRCLE PROGRESS METRIC */}
        <div className="bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-1 col-span-2 sm:col-span-1">
          <p className="text-[9px] uppercase tracking-wider font-mono text-slate-400">Overall Progress</p>
          <div className="flex items-baseline justify-between gap-1 leading-none pt-1">
            <span className="text-xl md:text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{averageProgress}%</span>
            <span className="text-[10px] text-emerald-500 font-bold">Consolidated</span>
          </div>
        </div>
      </div>

      {/* QUICK ACTIONS DOCK */}
      <div className="space-y-3.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Quick Navigation Rails</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" id="quick_nav_grid">
          {quickNavCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                onClick={() => setActiveTab(card.id)}
                className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500 dark:hover:border-blue-500/50 shadow-sm hover:shadow-md cursor-pointer transition-all duration-200 flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className={`p-2.5 rounded-xl ${card.bg} text-white shadow-md shadow-blue-500/5 w-10 h-10 flex items-center justify-center shrink-0`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {card.name}
                    </h4>
                    <p className="text-[10px] leading-relaxed text-slate-500 dark:text-slate-400 mt-1">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 mt-4 group-hover:gap-1.5 transition-all">
                  <span>Open panel</span>
                  <ChevronRight size={12} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SUB-DOCK: SLOW OR DELAYED SECTION EXposure */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* SLOW WORK ZONES WARNING */}
        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <AlertTriangle className="text-rose-500 animate-bounce" size={16} /> Timeline Constraints &amp; Slow Work-Zones
            </h4>
            <span className="text-[10px] bg-rose-50 text-rose-700 border border-rose-200/20 font-bold font-mono px-2 py-0.5 rounded">
              {delayedFeedersCount} Alert zones
            </span>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed font-sans">
            The following feeders under Jalore Circle represent slow progression parameters (concluded parameters measuring strictly lower than 50% average execution scope):
          </p>

          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {database.feeders.map((f) => {
              const fdrProgress = database.progress.filter(p => p.Feeder_ID === f.Feeder_ID);
              if (fdrProgress.length === 0) return null;
              
              const avg = Math.round(fdrProgress.reduce((sum, curr) => sum + curr.Progress, 0) / fdrProgress.length);
              if (avg >= 50) return null; // Only show slow ones

              const gss = database.gss_list.find(g => g.GSS_ID === f.GSS_ID);
              const sub = gss ? database.subdivisions.find(s => s.Subdivision_ID === gss.Subdivision_ID) : null;

              return (
                <div 
                  key={f.Feeder_ID}
                  className="flex items-center justify-between p-3 bg-rose-50/20 dark:bg-rose-950/10 border border-rose-100/30 dark:border-rose-900/30 rounded-xl"
                >
                  <div>
                    <h5 
                      onClick={() => {
                        setSearchTerm(f.Feeder_Name);
                        setActiveTab('network');
                      }}
                      className="text-xs font-bold text-slate-800 dark:text-rose-300 hover:underline cursor-pointer block text-left"
                    >
                      {f.Feeder_Name}
                    </h5>
                    <p className="text-[9px] text-slate-500 dark:text-slate-400 font-mono tracking-wide uppercase mt-0.5">
                      GSS: {gss?.GSS_Name} ({sub?.Subdivision_Name} sub-div)
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-xs font-extrabold text-rose-600 font-mono">{avg}% Complete</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SHEET SYNC SUMMARY REPORT */}
        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <ShieldCheck className="text-blue-500" size={16} /> Spreadsheet Sync &amp; Hostinger Integrity Report
              </h4>
            </div>

            <div className="text-xs text-slate-600 dark:text-slate-400 space-y-3">
              <p>
                To maintain real-time statistics, the circle office can coordinate updates inside a Google Spreadsheet.
              </p>
              
              <div className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-900 rounded-xl">
                <RefreshCw size={18} className="text-blue-500 animate-spin" />
                <div>
                  <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Active Sync Engine Mode</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Mode is set to: <strong className="text-blue-600 dark:text-blue-400 uppercase font-mono">{syncStatus.dataSource}</strong>
                  </p>
                </div>
              </div>

              <p className="text-[11px] leading-relaxed">
                Daily reports can be completed in excel, automatically updating the Hostinger domain endpoints with zero downtime, zero developer code involvement, and absolute schema safety.
              </p>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('sync')}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-850 dark:hover:bg-slate-800 dark:text-slate-300 font-bold text-xs py-2 px-4 rounded-xl mt-4"
          >
            Check Sync Configuration &amp; Documentation
          </button>
        </div>
      </div>
    </div>
  );
}
