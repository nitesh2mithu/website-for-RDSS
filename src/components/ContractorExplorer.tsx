/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  UserSquare2, 
  Briefcase, 
  MapPin, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ShieldCheck, 
  ChevronRight,
  TrendingDown,
  Gauge
} from 'lucide-react';
import { RDSSDatabase, Package, Feeder } from '../types';

interface ContractorExplorerProps {
  database: RDSSDatabase;
  selectedContractor: string | null;
  setSelectedContractor: (name: string | null) => void;
  onSelectFeeder: (feederId: string) => void;
}

export default function ContractorExplorer({
  database,
  selectedContractor,
  setSelectedContractor,
  onSelectFeeder
}: ContractorExplorerProps) {
  
  const contractorsList = [
    { name: "Bhanwariya Infra", rating: "Class A", cap: "High Capacity" },
    { name: "Star Rising Energy", rating: "Class A", cap: "Medium Capacity" },
    { name: "Santosh Electricals", rating: "Class B", cap: "Medium Capacity" },
    { name: "K3 Construction", rating: "Class B", cap: "Specialist Team" },
    { name: "India Commercial Services", rating: "Class A", cap: "All Round Contractor" },
    { name: "Hind Construction", rating: "Class B", cap: "Subcontractor Network" }
  ];

  // Resolve statistics per contractor
  const contractorsWithStats = contractorsList.map((con) => {
    // 1. Packaged assigned
    const assignedPkgs = database.packages.filter(p => p.Contractor === con.name);
    const assignedPkgIds = assignedPkgs.map(p => p.Package_ID);
    
    // 2. Feeders mapped to these packages
    const mappings = database.mappings.filter(m => assignedPkgIds.includes(m.Package_ID));
    const uniqueFeederIds = Array.from(new Set(mappings.map(m => m.Feeder_ID)));
    const totalFeeders = uniqueFeederIds.length;

    // 3. Progress tracking
    const progressRows = database.progress.filter(p => assignedPkgIds.includes(p.Package_ID));
    const avgProgress = progressRows.length > 0
      ? Math.round(progressRows.reduce((acc, curr) => acc + curr.Progress, 0) / progressRows.length)
      : 0;

    // Identify Delayed Feeders (where avg progress on contractor activities < 40%)
    const delayedFeeders = uniqueFeederIds.filter((fId) => {
      const fdrPrg = progressRows.filter(p => p.Feeder_ID === fId);
      if (fdrPrg.length === 0) return false;
      const avg = fdrPrg.reduce((sum, curr) => sum + curr.Progress, 0) / fdrPrg.length;
      return avg < 50; // Progress below 50% classifies as slow/delayed
    });

    return {
      ...con,
      assignedPkgs,
      totalFeeders,
      avgProgress,
      delayedCount: delayedFeeders.length,
      delayedFeeders
    };
  });

  const activeContractor = contractorsWithStats.find(c => c.name === selectedContractor);

  // Detail list of feeders under the active contractor
  const activeContractorFeeders = activeContractor
    ? database.feeders.filter(f => 
        database.mappings.some(m => 
          activeContractor.assignedPkgs.some(pkg => pkg.Package_ID === m.Package_ID) && m.Feeder_ID === f.Feeder_ID
        )
      )
    : [];

  return (
    <div className="space-y-6" id="contractor_explorer_panel">
      
      {/* HEADER SECTION */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Contractors Progress Scoreboard</h2>
        <p className="text-xs text-slate-500 mt-1">Audit execution velocities, assigned grid scopes, and timeline slow-downs across contracted structural partners.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* CONTRACTORS RANKING LIST */}
        <div className={`${selectedContractor ? 'lg:col-span-5' : 'lg:col-span-12'} space-y-4`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
            {contractorsWithStats.map((con) => {
              const isActive = selectedContractor === con.name;
              return (
                <div
                  key={con.name}
                  onClick={() => setSelectedContractor(con.name)}
                  className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isActive 
                      ? 'bg-white dark:bg-slate-950 border-blue-500 shadow-lg ring-2 ring-blue-500/20' 
                      : 'bg-white dark:bg-slate-950 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="text-xs font-bold tracking-tight text-slate-900 dark:text-white truncate" title={con.name}>
                        {con.name}
                      </h3>
                      <span className="text-[9px] font-mono tracking-wider font-bold bg-blue-50 text-blue-800 border border-blue-200/20 px-2 py-0.5 rounded shrink-0">
                        {con.rating}
                      </span>
                    </div>

                    <div className="text-[10px] text-slate-400 font-mono tracking-wide">{con.cap}</div>

                    {/* Scoreboard table */}
                    <div className="grid grid-cols-3 gap-2 py-2 text-center text-[10px] font-mono border-y border-slate-50 dark:border-slate-950 mt-1 shrink-0">
                      <div>
                        <p className="text-slate-400 tracking-wider text-[8px] leading-none mb-1">PACKAGES</p>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{con.assignedPkgs.length}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 tracking-wider text-[8px] leading-none mb-1">GRID COV</p>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{con.totalFeeders}</p>
                      </div>
                      <div>
                        <p className="text-rose-500 tracking-wider text-[8px] leading-none mb-1">SLOW / DELAYED</p>
                        <p className={`text-xs font-bold ${con.delayedCount > 0 ? 'text-rose-500 animate-pulse' : 'text-slate-500'}`}>{con.delayedCount}</p>
                      </div>
                    </div>
                  </div>

                  {/* PROGRESS PROGRESSION ROW */}
                  <div className="mt-4 space-y-1.5 shrink-0">
                    <div className="flex justify-between text-[10px] font-mono">
                      <span className="text-slate-400 font-bold">CIRCULAR PERFORMANCE SCORES</span>
                      <strong className="text-blue-600 dark:text-blue-400 font-bold">{con.avgProgress}%</strong>
                    </div>
                    <div className="h-1.5 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden border border-slate-200/20">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          con.avgProgress >= 80 ? 'bg-emerald-500' : 'bg-blue-600'
                        }`} 
                        style={{ width: `${con.avgProgress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* DETAILED DRILLDOWN FOR CONTRACTOR */}
        {selectedContractor && activeContractor && (
          <div className="lg:col-span-7 animate-fadeIn">
            <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
              
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-3.5">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                    <ShieldCheck size={16} className="text-blue-500" /> Ground Performance Panel: <span className="text-blue-600 dark:text-blue-400">{activeContractor.name}</span>
                  </h4>
                  <p className="text-[10px] text-slate-500">Mapping overall scope and project status indicators across segments.</p>
                </div>
                <button 
                  onClick={() => setSelectedContractor(null)}
                  className="text-xs text-slate-400 hover:text-slate-100 font-semibold"
                >
                  Hide Details
                </button>
              </div>

              {/* OVERVIEW STATS BOX */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-900">
                <div className="space-y-1">
                  <p className="text-[9px] font-mono text-slate-400 tracking-wider">CONTRACT COUNT</p>
                  <p className="text-md font-bold text-slate-800 dark:text-white leading-none">{activeContractor.assignedPkgs.length} Packages</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-mono text-slate-400 tracking-wider">FEEDER SCOPE</p>
                  <p className="text-md font-bold text-slate-800 dark:text-white leading-none">{activeContractor.totalFeeders} Mapped</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-mono text-slate-400 tracking-wider">OVERALL PROGRESS</p>
                  <p className="text-md font-bold text-blue-600 dark:text-blue-400 leading-none">{activeContractor.avgProgress}%</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-mono text-slate-400 tracking-wider">Slow Work-zones</p>
                  <p className={`text-md font-bold leading-none ${activeContractor.delayedCount > 0 ? 'text-rose-500' : 'text-slate-500'}`}>
                    {activeContractor.delayedCount} Areas
                  </p>
                </div>
              </div>

              {/* FEEDERS AUDIT SECTION */}
              <div className="space-y-3.5">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Grid Feeder Operations Directory</p>
                
                {activeContractorFeeders.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">No assigned feeders. Sync Google Sheets to register mapping entries.</p>
                ) : (
                  <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                    {activeContractorFeeders.map((feeder) => {
                      const gss = database.gss_list.find(g => g.GSS_ID === feeder.GSS_ID);
                      const sub = gss ? database.subdivisions.find(s => s.Subdivision_ID === gss.Subdivision_ID) : null;
                      
                      // Calculate constructor progress on this particular feeder
                      const constructorPkgIds = activeContractor.assignedPkgs.map(p => p.Package_ID);
                      const prgOnFeeder = database.progress.filter(
                        pr => pr.Feeder_ID === feeder.Feeder_ID && constructorPkgIds.includes(pr.Package_ID)
                      );
                      const avgPrg = prgOnFeeder.length > 0
                        ? Math.round(prgOnFeeder.reduce((sum, current) => sum + current.Progress, 0) / prgOnFeeder.length)
                        : 0;

                      // Identify slowing segments on this feeder
                      const isSlow = avgPrg < 50;

                      return (
                        <div
                          key={feeder.Feeder_ID}
                          className="p-3.5 bg-slate-50/50 dark:bg-slate-900/10 rounded-xl border border-slate-100 dark:border-slate-900/60 flex items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <button
                              onClick={() => onSelectFeeder(feeder.Feeder_ID)}
                              className="font-bold text-xs text-slate-800 dark:text-white hover:text-blue-600 block text-left"
                            >
                              {feeder.Feeder_Name}
                            </button>
                            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wide">
                              GSS: {gss?.GSS_Name} ({sub?.Subdivision_Name} sub-div)
                            </p>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            {isSlow ? (
                              <div className="flex items-center gap-1 text-[9px] bg-rose-50 text-rose-700 dark:bg-rose-950/20 dark:text-rose-400 px-2 py-1 rounded font-bold font-mono">
                                <AlertTriangle size={12} />
                                <span>SLOW</span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1 text-[9px] bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 px-2 py-1 rounded font-bold font-mono">
                                <CheckCircle2 size={12} />
                                <span>ON-TRACK</span>
                              </div>
                            )}

                            <div className="text-right">
                              <span className="font-bold font-mono text-xs text-slate-800 dark:text-slate-200">{avgPrg}%</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
