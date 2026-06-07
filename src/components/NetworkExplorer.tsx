/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Network, 
  MapPin, 
  Building2, 
  Zap, 
  Activity, 
  User, 
  Briefcase, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle, 
  FileCheck, 
  Image, 
  ArrowRight,
  Gauge,
  ArrowRightCircle,
  Clock,
  Search
} from 'lucide-react';
import { RDSSDatabase, Division, Subdivision, GSS, Feeder, Package, ProgressData, DocumentRow, PhotoRow } from '../types';

interface NetworkExplorerProps {
  database: RDSSDatabase;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedFeederId: string | null;
  setSelectedFeederId: (id: string | null) => void;
  onSelectPackage: (packageId: string) => void;
  onSelectContractor: (contractor: string) => void;
}

export default function NetworkExplorer({
  database,
  searchTerm,
  setSearchTerm,
  selectedFeederId,
  setSelectedFeederId,
  onSelectPackage,
  onSelectContractor
}: NetworkExplorerProps) {
  // Breadcrumb Selection States
  const [selDivId, setSelDivId] = useState<string | null>(null);
  const [selSubId, setSelSubId] = useState<string | null>(null);
  const [selGssId, setSelGssId] = useState<string | null>(null);

  // Derive structures based on selections
  const filteredSubdivisions = selDivId 
    ? database.subdivisions.filter(s => s.Division_ID === selDivId)
    : [];

  const filteredGssList = selSubId
    ? database.gss_list.filter(g => g.Subdivision_ID === selSubId)
    : [];

  const filteredFeeders = selGssId
    ? database.feeders.filter(f => f.GSS_ID === selGssId)
    : [];

  // Reset helper functions
  const handleDivSelect = (divId: string) => {
    setSelDivId(divId);
    setSelSubId(null);
    setSelGssId(null);
    setSelectedFeederId(null);
  };

  const handleSubSelect = (subId: string) => {
    setSelSubId(subId);
    setSelGssId(null);
    setSelectedFeederId(null);
  };

  const handleGssSelect = (gssId: string) => {
    setSelGssId(gssId);
    setSelectedFeederId(null);
  };

  const handleFeederSelect = (feederId: string) => {
    setSelectedFeederId(feederId);
  };

  // GLOBAL SEARCH RESULT SCANNER
  const getSearchResults = () => {
    if (!searchTerm || searchTerm.trim().length === 0) return [];

    const query = searchTerm.toLowerCase();
    const results: Array<{
      type: 'Feeder' | 'GSS' | 'Subdivision' | 'Package' | 'Contractor';
      title: string;
      subtitle: string;
      id: string; // Target ID for navigation
      meta?: any;
    }> = [];

    // Scan Feeders
    database.feeders.forEach(f => {
      if (f.Feeder_Name.toLowerCase().includes(query)) {
        const gss = database.gss_list.find(g => g.GSS_ID === f.GSS_ID);
        results.push({
          type: 'Feeder',
          title: f.Feeder_Name,
          subtitle: `GSS: ${gss?.GSS_Name || 'Unknown'}`,
          id: f.Feeder_ID,
          meta: { gssId: f.GSS_ID, subId: gss?.Subdivision_ID }
        });
      }
    });

    // Scan GSS Name
    database.gss_list.forEach(g => {
      if (g.GSS_Name.toLowerCase().includes(query)) {
        const sub = database.subdivisions.find(s => s.Subdivision_ID === g.Subdivision_ID);
        results.push({
          type: 'GSS',
          title: g.GSS_Name,
          subtitle: `Subdivision: ${sub?.Subdivision_Name || 'Unknown'}`,
          id: g.GSS_ID,
          meta: { subId: g.Subdivision_ID, divId: sub?.Division_ID }
        });
      }
    });

    // Scan Subdivisions
    database.subdivisions.forEach(s => {
      if (s.Subdivision_Name.toLowerCase().includes(query)) {
        const div = database.divisions.find(d => d.Division_ID === s.Division_ID);
        results.push({
          type: 'Subdivision',
          title: s.Subdivision_Name,
          subtitle: `Division: ${div?.Division_Name || 'Unknown'} Junction`,
          id: s.Subdivision_ID,
          meta: { divId: s.Division_ID }
        });
      }
    });

    // Scan Packages
    database.packages.forEach(p => {
      if (p.Package_Name.toLowerCase().includes(query) || p.Package_Type.toLowerCase().includes(query)) {
        results.push({
          type: 'Package',
          title: `${p.Package_Name} - ${p.Package_Type}`,
          subtitle: `Contractor: ${p.Contractor}`,
          id: p.Package_ID
        });
      }
    });

    // Scan Contractors
    const contractors = Array.from(new Set(database.packages.map(p => p.Contractor)));
    contractors.forEach(c => {
      if (c.toLowerCase().includes(query)) {
        results.push({
          type: 'Contractor',
          title: c,
          subtitle: 'Assigned RDSS Contractor Partner',
          id: c
        });
      }
    });

    return results.slice(0, 15); // cap at 15 items for instant UX speed
  };

  const searchResults = getSearchResults();

  // Selected Feeder Dashboard data resolution
  const activeFeeder = database.feeders.find(f => f.Feeder_ID === selectedFeederId);
  const activeGss = activeFeeder ? database.gss_list.find(g => g.GSS_ID === activeFeeder.GSS_ID) : null;
  const activeSub = activeGss ? database.subdivisions.find(s => s.Subdivision_ID === activeGss.Subdivision_ID) : null;
  const activeDiv = activeSub ? database.divisions.find(d => d.Division_ID === activeSub.Division_ID) : null;

  // Find all packages working on this active feeder
  const feederPackages = activeFeeder 
    ? database.packages.filter(p => 
        database.mappings.some(m => m.Package_ID === p.Package_ID && m.Feeder_ID === activeFeeder.Feeder_ID)
      )
    : [];

  // Find progress metrics and photos for this feeder
  const feederProgress = activeFeeder 
    ? database.progress.filter(p => p.Feeder_ID === activeFeeder.Feeder_ID)
    : [];

  const feederPhotos = activeFeeder
    ? database.photos.filter(p => p.Feeder_ID === activeFeeder.Feeder_ID)
    : [];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6" id="network_explorer_panel">
      
      {/* LEFT COLUMN: DRILL-DOWN SELECTOR OR SEARCH RESULTS */}
      <div className="xl:col-span-4 space-y-6">
        
        {/* INSTANT SEARCH SEARCH-CARD */}
        {searchTerm ? (
          <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-900 pb-2">
              <Search size={14} className="text-blue-500" /> Instant Search Results ({searchResults.length})
            </h3>

            {searchResults.length === 0 ? (
              <div className="text-center py-6 space-y-2">
                <p className="text-xs text-slate-500 font-medium">No records match your exact search criteria.</p>
                <button 
                  onClick={() => setSearchTerm('')} 
                  className="text-xs text-blue-600 dark:text-blue-400 font-bold underline"
                >
                  Reset search parameter
                </button>
              </div>
            ) : (
              <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1" id="search_results_container">
                {searchResults.map((res, i) => (
                  <button
                    key={`${res.type}-${res.id}-${i}`}
                    onClick={() => {
                      if (res.type === 'Feeder') {
                        // resolve navigation
                        const gss = database.gss_list.find(g => g.GSS_ID === res.meta?.gssId);
                        const sub = database.subdivisions.find(s => s.Subdivision_ID === res.meta?.subId);
                        if (sub) setSelDivId(sub.Division_ID);
                        if (res.meta?.subId) setSelSubId(res.meta.subId);
                        if (res.meta?.gssId) setSelGssId(res.meta.gssId);
                        setSelectedFeederId(res.id);
                      } else if (res.type === 'Package') {
                        onSelectPackage(res.id);
                      } else if (res.type === 'Contractor') {
                        onSelectContractor(res.id);
                      } else if (res.type === 'GSS') {
                        setSelDivId(res.meta?.divId);
                        setSelSubId(res.meta?.subId);
                        setSelGssId(res.id);
                        setSelectedFeederId(null);
                      } else if (res.type === 'Subdivision') {
                        setSelDivId(res.meta?.divId);
                        setSelSubId(res.id);
                        setSelGssId(null);
                        setSelectedFeederId(null);
                      }
                      setSearchTerm('');
                    }}
                    className="w-full flex items-center gap-3 p-3 text-left rounded-xl border border-slate-200/50 dark:border-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-900 hover:border-blue-500/35 transition-all outline-none"
                  >
                    <div className={`p-2 rounded-lg text-white ${
                      res.type === 'Feeder' ? 'bg-blue-600' :
                      res.type === 'GSS' ? 'bg-amber-500' :
                      res.type === 'Subdivision' ? 'bg-emerald-500' :
                      res.type === 'Package' ? 'bg-indigo-600' : 'bg-purple-600'
                    }`}>
                      {res.type === 'Feeder' ? <Zap size={14} /> :
                       res.type === 'GSS' ? <Building2 size={14} /> :
                       res.type === 'Subdivision' ? <Network size={14} /> :
                       res.type === 'Package' ? <Briefcase size={14} /> : <User size={14} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-xs text-slate-800 dark:text-slate-100 truncate">{res.title}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5 uppercase tracking-wide font-mono truncate">{res.subtitle}</p>
                    </div>
                    <ArrowRight size={14} className="text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : null}

        {/* BREADCRUMB DRILL DOWN EXPLORER */}
        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-900 pb-3">
            <Network size={18} className="text-blue-500 animate-pulse" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Circle Hierarchy Explorer</h3>
          </div>

          <div className="space-y-4 text-xs font-semibold">
            {/* 1. DIVISION SELECTOR */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Division</label>
              <div className="grid grid-cols-2 gap-1.5">
                {database.divisions.map((div) => {
                  const isActive = selDivId === div.Division_ID;
                  return (
                    <button
                      key={div.Division_ID}
                      onClick={() => handleDivSelect(div.Division_ID)}
                      className={`px-3 py-2 text-center rounded-lg border text-[11px] truncate transition-all ${
                        isActive 
                          ? 'bg-blue-600 border-blue-500 text-white shadow shadow-blue-600/10' 
                          : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200/60 dark:border-slate-800/60'
                      }`}
                    >
                      {div.Division_Name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. SUBDIVISION SELECTOR */}
            {selDivId && (
              <div className="space-y-1.5 animate-fadeIn">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Subdivision</label>
                {filteredSubdivisions.length === 0 ? (
                  <p className="text-[11px] text-slate-500 font-bold italic">No indexed subdivisions for this division.</p>
                ) : (
                  <div className="grid grid-cols-2 gap-1.5">
                    {filteredSubdivisions.map((sub) => {
                      const isActive = selSubId === sub.Subdivision_ID;
                      return (
                        <button
                          key={sub.Subdivision_ID}
                          onClick={() => handleSubSelect(sub.Subdivision_ID)}
                          className={`px-3 py-2 text-center rounded-lg border text-[11px] truncate transition-all ${
                            isActive 
                              ? 'bg-blue-600 border-blue-500 text-white shadow' 
                              : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200/60 dark:border-slate-800/60'
                          }`}
                        >
                          {sub.Subdivision_Name}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 3. GSS SELECTOR */}
            {selSubId && (
              <div className="space-y-1.5 animate-fadeIn">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select GSS Node</label>
                {filteredGssList.length === 0 ? (
                  <p className="text-[11px] text-slate-500 font-bold italic">No GSS mapped onto this subdivision yet.</p>
                ) : (
                  <div className="grid grid-cols-1 gap-1.5">
                    {filteredGssList.map((gss) => {
                      const isActive = selGssId === gss.GSS_ID;
                      return (
                        <button
                          key={gss.GSS_ID}
                          onClick={() => handleGssSelect(gss.GSS_ID)}
                          className={`w-full flex justify-between items-center px-3 py-2.5 rounded-lg border text-left transition-all ${
                            isActive 
                              ? 'bg-blue-600 border-blue-500 text-white shadow' 
                              : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200/60 dark:border-slate-800/60'
                          }`}
                        >
                          <span className="text-[11px] font-bold truncate">{gss.GSS_Name}</span>
                          <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${isActive ? 'bg-blue-500/30 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'}`}>{gss.Capacity}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 4. FEEDERS SELECTOR */}
            {selGssId && (
              <div className="space-y-1.5 animate-fadeIn">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Select Target Feeder</label>
                {filteredFeeders.length === 0 ? (
                  <p className="text-[11px] text-slate-500 font-bold italic">No feeders mapped under this GSS.</p>
                ) : (
                  <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
                    {filteredFeeders.map((fdr) => {
                      const isActive = selectedFeederId === fdr.Feeder_ID;
                      return (
                        <button
                          key={fdr.Feeder_ID}
                          onClick={() => handleFeederSelect(fdr.Feeder_ID)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs font-bold transition-all transition-colors flex items-center justify-between ${
                            isActive 
                              ? 'bg-blue-600 border-blue-500 text-white shadow' 
                              : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200/60 dark:border-slate-800/60'
                          }`}
                        >
                          <span className="truncate">{fdr.Feeder_Name}</span>
                          <ArrowRightCircle size={14} className={isActive ? 'text-white' : 'text-slate-400'} />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: DETAILED FEEDER PROFILE AND WORK STATUS */}
      <div className="xl:col-span-8">
        {!selectedFeederId ? (
          <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-12 text-center flex flex-col items-center justify-center h-full min-h-[450px]">
            <div className="p-4 bg-blue-50 dark:bg-blue-950/40 rounded-full text-blue-500 mb-4 shadow-inner">
              <Network size={36} className="animate-pulse" />
            </div>
            <h3 className="text-md font-bold text-slate-800 dark:text-white">Grid Node Exploration Dashboard</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mt-1 mb-4 leading-relaxed">
              Drill down into Jalore Circle subdivisions to audit physical assets, contracts, execution targets, maps/DPR drawings, and photographic progress feedback. Or find any feeder instantly using search.
            </p>
            <div className="text-[11px] font-mono bg-slate-100 dark:bg-slate-900 px-3.5 py-1.5 rounded-lg border border-slate-200/50 dark:border-slate-800/80 text-slate-400">
              CIRCLE MASTER INDEX: {database.feeders.length} ACTIVE FEEDERS
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-fadeIn">
            
            {/* FEEDER BREADCRUMB CARD */}
            <div className="bg-slate-900 text-white p-5 rounded-2xl border border-blue-900 shadow-lg relative overflow-hidden">
              <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-48 h-48 bg-blue-600/10 rounded-full blur-2xl"></div>
              
              <div className="relative space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Zap className="text-blue-400 animate-spin" size={16} />
                    <span className="text-[10px] bg-blue-500/20 text-blue-300 font-bold px-2 py-0.5 rounded border border-blue-500/30">ACTIVE FEEDER</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">ID: {activeFeeder?.Feeder_ID}</span>
                </div>

                <div>
                  <h3 className="text-lg md:text-2xl font-bold tracking-tight text-white">
                    {activeFeeder?.Feeder_Name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-1.5 mt-2 text-slate-300 font-mono text-xs">
                    <span className="text-slate-400">Jalore</span>
                    <ArrowRight size={10} className="text-slate-600" />
                    <span>{activeDiv?.Division_Name} Div</span>
                    <ArrowRight size={10} className="text-slate-600" />
                    <span>{activeSub?.Subdivision_Name} Sub-Div</span>
                    <ArrowRight size={10} className="text-slate-600" />
                    <span className="text-blue-300 font-bold">{activeGss?.GSS_Name} GSS ({activeGss?.Capacity})</span>
                  </div>
                </div>
              </div>
            </div>

            {/* MAPPED PACKAGES LIST */}
            <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 dark:border-slate-900 pb-2">
                Simultaneous RDSS Project Packages ({feederPackages.length})
              </h4>

              {feederPackages.length === 0 ? (
                <div className="bg-amber-50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 p-3.5 rounded-xl text-xs flex items-center gap-2 border border-amber-200/20">
                  <AlertCircle size={16} />
                  <span>No active RDSS contracts mapped for this feeder yet. Click to sync Google Sheets.</span>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {feederPackages.map((pkg) => {
                    // Check progress for this package to display overall package complete ratio
                    const pkgFeederActivities = feederProgress.filter(pr => pr.Package_ID === pkg.Package_ID);
                    const avgProgress = pkgFeederActivities.length > 0
                      ? Math.round(pkgFeederActivities.reduce((acc, curr) => acc + curr.Progress, 0) / pkgFeederActivities.length)
                      : 0;

                    return (
                      <div 
                        key={pkg.Package_ID}
                        className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-200/60 dark:border-slate-900/60 hover:border-blue-500/30 transition-all flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex justify-between items-center gap-2">
                            <span 
                              onClick={() => onSelectPackage(pkg.Package_ID)}
                              className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                            >
                              {pkg.Package_Name}
                            </span>
                            <span className="text-[10px] font-mono uppercase bg-blue-100 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 border border-blue-200/20 px-2 py-0.5 rounded-full font-bold">
                              {pkg.Package_Type}
                            </span>
                          </div>

                          <button
                            onClick={() => onSelectContractor(pkg.Contractor)}
                            className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white mt-1 cursor-pointer flex items-center gap-1.5"
                          >
                            <User size={12} /> Contractor: {pkg.Contractor}
                          </button>
                        </div>

                        {/* MINI PROGRESS SPLINE */}
                        <div className="mt-4 pt-3 border-t border-slate-200/40 dark:border-slate-900/40 space-y-1.5">
                          <div className="flex justify-between text-[11px] font-mono">
                            <span className="text-slate-400">Package Work-scope Completion</span>
                            <span className="font-bold text-slate-700 dark:text-slate-300">{avgProgress}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-600 rounded-full transition-all duration-500" style={{ width: `${avgProgress}%` }}></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* EXPANDED FEEDER-WISE PROGRESS DATA ACTIVITY INDICATOR */}
            <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 dark:border-slate-900 pb-2">
                Physical Quantities & Scope Balances Tracker
              </h4>

              {feederProgress.length === 0 ? (
                <p className="text-xs text-slate-400 font-bold italic py-4">No breakdown stats mapped for this feeder yet.</p>
              ) : (
                <div className="space-y-3.5">
                  {feederProgress.map((pr, idx) => {
                    const mappedPkg = database.packages.find(p => p.Package_ID === pr.Package_ID);
                    return (
                      <div key={idx} className="space-y-1 text-xs">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <strong className="text-slate-700 dark:text-slate-300 font-bold">{pr.Activity}</strong>
                            <span className="text-[10px] bg-slate-100 dark:bg-slate-900 border border-slate-200/40 px-1.5 py-0.5 rounded text-slate-400 font-mono">
                              Pkg: {mappedPkg?.Package_Name}
                            </span>
                          </div>
                          <span className="font-mono text-slate-500 font-semibold">
                            Executed: {pr.Completed} / Target: {pr.Target} (Bal: {pr.Balance})
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-3 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden border border-slate-200/30 dark:border-slate-800/40">
                            <div 
                              className={`h-full rounded-full transition-all duration-300 ${
                                pr.Progress >= 100 ? 'bg-emerald-500' :
                                pr.Progress >= 70 ? 'bg-blue-600' :
                                pr.Progress >= 30 ? 'bg-indigo-500' : 'bg-rose-500 animate-pulse'
                              }`} 
                              style={{ width: `${Math.min(pr.Progress, 100)}%` }}
                            ></div>
                          </div>
                          <span className="w-10 text-right font-bold font-mono text-[11px] text-slate-700 dark:text-slate-300">
                            {pr.Progress}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* DOCUMENTS AND PHOTOGRAPHS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* STAGE DOCUMENTS (LOA, DPR, BOQ, DRAWINGS) */}
              <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 dark:border-slate-900 pb-2">
                  Engineering Files & Documents
                </h4>
                
                {/* Resolve all documents related to packages working on this feeder */}
                {(() => {
                  const correlatedDocs = database.documents.filter(doc =>
                    feederPackages.some(pkg => pkg.Package_ID === doc.Package_ID)
                  );

                  if (correlatedDocs.length === 0) {
                    return (
                      <p className="text-xs text-slate-400 font-semibold italic py-2">
                        No blueprint documentation linked to these Packages.
                      </p>
                    );
                  }

                  return (
                    <div className="space-y-2">
                      {correlatedDocs.map((doc, i) => {
                        const pkg = database.packages.find(p => p.Package_ID === doc.Package_ID);
                        return (
                          <a
                            key={i}
                            href={doc.Document_Link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-900 hover:bg-blue-50/20 dark:hover:bg-blue-950/20 hover:border-blue-500/20 transition-all text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="p-1.5 bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400 rounded-lg">
                                <FileCheck size={16} />
                              </div>
                              <div>
                                <p className="font-bold text-slate-700 dark:text-white capitalize">{doc.Document_Type} Sheet</p>
                                <p className="text-[10px] font-mono text-slate-400">Package: {pkg?.Package_Name} ({pkg?.Contractor})</p>
                              </div>
                            </div>
                            <ArrowRightCircle size={14} className="text-blue-500" />
                          </a>
                        );
                      })}
                    </div>
                  );
                })()}
              </div>

              {/* PHOTOGRAPHS OF VISUAL SITE PROGRESS */}
              <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100 dark:border-slate-900 pb-2">
                  Ground Site Photographs Feedback
                </h4>

                {feederPhotos.length === 0 ? (
                  <div className="text-center py-6 text-slate-400 font-semibold italic text-xs">
                    <p>No site inspection photographic logs registered for this feeder yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3" id="feeder_photo_gallery">
                    {feederPhotos.map((photo, i) => (
                      <div key={i} className="group relative rounded-xl overflow-hidden border border-slate-100 dark:border-slate-900 bg-slate-900 text-white shadow-sm flex flex-col justify-between">
                        <img 
                          src={photo.Photo_URL} 
                          alt={photo.Caption} 
                          referrerPolicy="no-referrer"
                          className="w-full h-24 object-cover group-hover:scale-105 transition-all duration-300" 
                        />
                        <div className="p-2 text-[10px]">
                          <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                            photo.Photo_Type === 'Before Work' ? 'bg-rose-600 text-white' :
                            photo.Photo_Type === 'During Work' ? 'bg-amber-500 text-white' : 'bg-emerald-600 text-white'
                          }`}>{photo.Photo_Type}</span>
                          <p className="mt-1.5 text-[9px] text-slate-400 leading-tight truncate-two-lines" title={photo.Caption}>{photo.Caption}</p>
                        </div>
                      </div>
                    ))}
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
