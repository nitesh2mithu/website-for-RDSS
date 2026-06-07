/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Building2, 
  Briefcase, 
  User, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  TrendingUp,
  TrendingDown,
  ChevronRight,
  ShieldCheck,
  Percent
} from 'lucide-react';
import { RDSSDatabase, Package, Feeder } from '../types';

interface PackageExplorerProps {
  database: RDSSDatabase;
  selectedPackageId: string | null;
  setSelectedPackageId: (id: string | null) => void;
  onSelectFeeder: (feederId: string) => void;
}

export default function PackageExplorer({
  database,
  selectedPackageId,
  setSelectedPackageId,
  onSelectFeeder
}: PackageExplorerProps) {
  
  // Calculate stats for all packages
  const packagesWithStats = database.packages.map((pkg) => {
    // 1. Mapped feeders
    const mappings = database.mappings.filter(m => m.Package_ID === pkg.Package_ID);
    const mappedFeederIds = mappings.map(m => m.Feeder_ID);
    const totalFeeders = mappedFeederIds.length;

    // 2. Fetch progress metrics for this package's feeders
    const packageProgress = database.progress.filter(p => p.Package_ID === pkg.Package_ID);
    
    // Average completion percentage of all activities under this package
    const avgProgress = packageProgress.length > 0
      ? Math.round(packageProgress.reduce((sum, curr) => sum + curr.Progress, 0) / packageProgress.length)
      : 0;

    // Feeders are completed if all their activity parameters are at 100% (or we average them)
    // For statistical display: a feeder under a package is completed if its activities are done
    // Let's analyze completion per feeder
    const feederCompletions = mappedFeederIds.map((fdrId) => {
      const fdrActivities = packageProgress.filter(p => p.Feeder_ID === fdrId);
      if (fdrActivities.length === 0) return 0;
      const avg = fdrActivities.reduce((acc, curr) => acc + curr.Progress, 0) / fdrActivities.length;
      return avg;
    });

    const completedFeeders = feederCompletions.filter(p => p >= 95).length;
    const pendingFeeders = totalFeeders - completedFeeders;

    return {
      ...pkg,
      totalFeeders,
      completedFeeders,
      pendingFeeders,
      avgProgress
    };
  });

  const activePackage = packagesWithStats.find(p => p.Package_ID === selectedPackageId);

  // Mapped feeders under selected active package
  const activePackageFeeders = activePackage
    ? database.feeders.filter(f => 
        database.mappings.some(m => m.Package_ID === activePackage.Package_ID && m.Feeder_ID === f.Feeder_ID)
      )
    : [];

  return (
    <div className="space-y-6" id="package_explorer_panel">
      
      {/* HEADER SECTION */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">RDSS Project Packages</h2>
        <p className="text-xs text-slate-500 mt-1">Audit scope deliverables, contractor milestones, and feeder coverage per registered RDSS TN-series contract.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* ALL PACKAGES LIST AND PERFORMANCE METRICS */}
        <div className={`${selectedPackageId ? 'xl:col-span-6' : 'xl:col-span-12'} space-y-4`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {packagesWithStats.map((pkg) => {
              const isActive = selectedPackageId === pkg.Package_ID;
              return (
                <div
                  key={pkg.Package_ID}
                  onClick={() => setSelectedPackageId(pkg.Package_ID)}
                  className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isActive 
                      ? 'bg-white dark:bg-slate-950 border-blue-500 shadow-lg ring-2 ring-blue-500/20' 
                      : 'bg-white dark:bg-slate-950 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center gap-2">
                      <h3 className="text-md font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Briefcase size={16} className="text-blue-500" /> {pkg.Package_Name}
                      </h3>
                      <span className="text-[9px] font-mono tracking-wider font-bold bg-slate-100 dark:bg-slate-900 text-slate-400 border border-slate-200/40 px-2 py-0.5 rounded">
                        {pkg.Package_Type}
                      </span>
                    </div>

                    <div className="text-xs text-slate-500 flex items-center gap-1.5">
                      <User size={13} className="text-slate-400" />
                      <span>Contracted to: <strong>{pkg.Contractor}</strong></span>
                    </div>

                    {/* Mapped stats summary row */}
                    <div className="grid grid-cols-3 gap-2 py-2 text-center text-[10px] font-mono border-y border-slate-50 dark:border-slate-900/60 mt-1">
                      <div>
                        <p className="text-slate-400 uppercase tracking-widest text-[8px] leading-none mb-1">MAPPINGS</p>
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{pkg.totalFeeders} Feeders</p>
                      </div>
                      <div>
                        <p className="text-slate-400 uppercase tracking-widest text-[8px] leading-none mb-1 text-emerald-500">COMPLETE</p>
                        <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{pkg.completedFeeders}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 uppercase tracking-widest text-[8px] leading-none mb-1 text-amber-500">PENDING</p>
                        <p className="text-xs font-bold text-amber-600 dark:text-amber-400">{pkg.pendingFeeders}</p>
                      </div>
                    </div>
                  </div>

                  {/* BOTTOM PROGRESS METRIC */}
                  <div className="mt-4 space-y-1.5">
                    <div className="flex justify-between text-[10px] font-mono">
                      <span className="text-slate-400 font-bold">CIRCULAR PROGRESSION STATUS</span>
                      <strong className="text-blue-600 dark:text-blue-400 font-bold">{pkg.avgProgress}%</strong>
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden border border-slate-200/20">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          pkg.avgProgress >= 80 ? 'bg-emerald-500' : 'bg-blue-600'
                        }`} 
                        style={{ width: `${pkg.avgProgress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* FEEDER COVERAGE DIRECTORY FOR ACTIVE PACKAGE */}
        {selectedPackageId && activePackage && (
          <div className="xl:col-span-6 animate-fadeIn">
            <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-3">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white">
                    Feeders Mapped to <span className="text-blue-600 dark:text-blue-400">"{activePackage.Package_Name}"</span>
                  </h4>
                  <p className="text-[10px] text-slate-500">Listing {activePackageFeeders.length} indexed utility lines under this contract.</p>
                </div>
                <button 
                  onClick={() => setSelectedPackageId(null)}
                  className="text-xs text-slate-400 hover:text-slate-100"
                >
                  Close Pane
                </button>
              </div>

              {activePackageFeeders.length === 0 ? (
                <div className="text-center py-8 text-slate-400 italic text-xs">
                  No feeders mapped to this package. Click synchronization settings to reload.
                </div>
              ) : (
                <div className="space-y-1.5 max-h-[450px] overflow-y-auto pr-1">
                  {activePackageFeeders.map((feeder) => {
                    const gss = database.gss_list.find(g => g.GSS_ID === feeder.GSS_ID);
                    const sub = gss ? database.subdivisions.find(s => s.Subdivision_ID === gss.Subdivision_ID) : null;
                    
                    // Fetch progress specific to this feeder & this package
                    const fdrPkgProgress = database.progress.filter(
                      pr => pr.Feeder_ID === feeder.Feeder_ID && pr.Package_ID === activePackage.Package_ID
                    );
                    const fdrAvg = fdrPkgProgress.length > 0
                      ? Math.round(fdrPkgProgress.reduce((sum, c) => sum + c.Progress, 0) / fdrPkgProgress.length)
                      : 0;

                    return (
                      <button
                        key={feeder.Feeder_ID}
                        onClick={() => onSelectFeeder(feeder.Feeder_ID)}
                        className="w-full text-left p-3.5 rounded-xl border border-slate-100 dark:border-slate-900 hover:bg-blue-50/20 dark:hover:bg-blue-950/20 hover:border-blue-500/20 transition-all flex items-center justify-between group"
                      >
                        <div className="space-y-1">
                          <p className="font-bold text-xs text-slate-800 dark:text-white flex items-center gap-1.5 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                            {feeder.Feeder_Name}
                          </p>
                          <p className="text-[10px] font-mono text-slate-400 uppercase tracking-wide">
                            GSS: {gss?.GSS_Name} ({sub?.Subdivision_Name} sub-div)
                          </p>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-right space-y-0.5">
                            <span className="font-bold font-mono text-xs block text-slate-700 dark:text-slate-300">{fdrAvg}%</span>
                            <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded font-mono ${fdrAvg >= 95 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300' : 'bg-blue-100 text-blue-800 dark:bg-blue-950/30 dark:text-blue-300'}`}>
                              {fdrAvg >= 95 ? 'COMPLETE' : 'ACTIVE'}
                            </span>
                          </div>
                          <ChevronRight size={14} className="text-slate-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
