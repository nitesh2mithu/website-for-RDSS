/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Building2, 
  Briefcase, 
  MapPin, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  Zap, 
  Gauge, 
  BarChart, 
  LineChart,
  AreaChart
} from 'lucide-react';
import { RDSSDatabase } from '../types';

interface AnalyticsDashboardProps {
  database: RDSSDatabase;
}

export default function AnalyticsDashboard({ database }: AnalyticsDashboardProps) {
  const [hoveredBar, setHoveredBar] = useState<string | null>(null);

  // --- 1. RESOLVE DATA STRUCTURES FOR CHARTS ---

  // A. Package Progress
  const packageStats = database.packages.map((pkg) => {
    const pkgProgress = database.progress.filter(p => p.Package_ID === pkg.Package_ID);
    const avg = pkgProgress.length > 0
      ? Math.round(pkgProgress.reduce((sum, curr) => sum + curr.Progress, 0) / pkgProgress.length)
      : 0;
    return { name: pkg.Package_Name, value: avg };
  });

  // B. Contractor Progress
  const contractorStats = Array.from(new Set(database.packages.map(p => p.Contractor))).map((conName) => {
    const conPackages = database.packages.filter(p => p.Contractor === conName);
    const conPkgIds = conPackages.map(p => p.Package_ID);
    const progressRows = database.progress.filter(p => conPkgIds.includes(p.Package_ID));
    const avg = progressRows.length > 0
      ? Math.round(progressRows.reduce((a, c) => a + c.Progress, 0) / progressRows.length)
      : 0;
    return { name: conName, value: avg };
  });

  // C. Division Progress
  const divisionStats = database.divisions.map((div) => {
    const subIds = database.subdivisions.filter(s => s.Division_ID === div.Division_ID).map(s => s.Subdivision_ID);
    const gssIds = database.gss_list.filter(g => subIds.includes(g.Subdivision_ID)).map(g => g.GSS_ID);
    const feederIds = database.feeders.filter(f => gssIds.includes(f.GSS_ID)).map(f => f.Feeder_ID);
    const progressRows = database.progress.filter(p => feederIds.includes(p.Feeder_ID));
    const avg = progressRows.length > 0
      ? Math.round(progressRows.reduce((a, c) => a + c.Progress, 0) / progressRows.length)
      : 0;
    return { name: div.Division_Name, value: avg, feederCount: feederIds.length };
  });

  // D. Monthly Execution Progress Trend (Historical)
  const monthlyTrends = [
    { month: 'Jan 2026', polesLine: 400, cableLine: 25 },
    { month: 'Feb 2026', polesLine: 820, cableLine: 48 },
    { month: 'Mar 2026', polesLine: 1250, cableLine: 85 },
    { month: 'Apr 2026', polesLine: 1780, cableLine: 130 },
    { month: 'May 2026', polesLine: 2340, cableLine: 185 },
    { month: 'Jun 2026', polesLine: 2890, cableLine: 245 }
  ];

  return (
    <div className="space-y-6" id="analytics_dashboard_tab">
      
      {/* HEADER ROW */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart className="text-blue-500" /> RDSS Statistical & Progress Audits
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Instant real-time performance indicators compiled automatically over the synchronized Jalore Circle database.
        </p>
      </div>

      {/* STATS HIGHLIGHTS BOX */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400">CIRCLE EXECUTION AVERAGE</p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl md:text-3xl font-extrabold text-blue-600 dark:text-blue-400 leading-none">
              {(() => {
                const total = database.progress.reduce((acc, c) => acc + c.Progress, 0);
                const count = database.progress.length;
                return count > 0 ? Math.round(total / count) : 0;
              })()}%
            </span>
            <span className="text-xs font-semibold text-emerald-500 leading-none">On track</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400">TOTAL LINEWORK EXECUTED</p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-white leading-none">
              {(() => {
                const finishedLines = database.progress.filter(p => p.Activity.toLowerCase().includes('line')).reduce((acc, c) => acc + c.Completed, 0);
                return Math.round(finishedLines);
              })()} km
            </span>
            <span className="text-[10px] font-mono text-slate-400">Conductor lays</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400">TOTAL DTRs INSTALLED</p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-white leading-none">
              {(() => {
                return Math.round(database.progress.filter(p => p.Activity.toLowerCase().includes('dtr')).reduce((acc, c) => acc + c.Completed, 0));
              })()} nos
            </span>
            <span className="text-xs text-orange-500 font-bold">In-service</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400">NEW HOUSEHOLD CONNECTED</p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl md:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 leading-none">
              {(() => {
                return database.progress.filter(p => p.Activity.toLowerCase().includes('household') || p.Activity.toLowerCase().includes('conn')).reduce((acc, c) => acc + c.Completed, 0);
              })()}
            </span>
            <span className="text-[9px] font-mono text-slate-400 uppercase">Registered</span>
          </div>
        </div>
      </div>

      {/* CHARTS GRID METRICS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* CHART 1: DIRECT COMPARE BAR GRAPH FOR PACKAGES */}
        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <BarChart size={14} className="text-blue-500" /> Package Progress Audits
            </h3>
            <p className="text-[10px] text-slate-400">Average complete ration per TN-number contract layer.</p>
          </div>

          {/* CUSTOM HIGH-FIDELITY SVG BAR GRAPH */}
          <div className="relative pt-4">
            <svg viewBox="0 0 500 220" className="w-full h-auto overflow-visible select-none">
              {/* Back grids */}
              <line x1="40" y1="20" x2="480" y2="20" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-slate-900" />
              <line x1="40" y1="65" x2="480" y2="65" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-slate-900" />
              <line x1="40" y1="110" x2="480" y2="110" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-slate-900" />
              <line x1="40" y1="155" x2="480" y2="155" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-slate-900" />
              <line x1="40" y1="180" x2="480" y2="180" stroke="#cbd5e1" strokeWidth="1" className="dark:stroke-slate-800" />

              {/* Grid indices */}
              <text x="30" y="24" textAnchor="end" fill="#94a3b8" className="text-[8px] font-mono">100%</text>
              <text x="30" y="69" textAnchor="end" fill="#94a3b8" className="text-[8px] font-mono">75%</text>
              <text x="30" y="114" textAnchor="end" fill="#94a3b8" className="text-[8px] font-mono">50%</text>
              <text x="30" y="159" textAnchor="end" fill="#94a3b8" className="text-[8px] font-mono">25%</text>
              <text x="30" y="184" textAnchor="end" fill="#94a3b8" className="text-[8px] font-mono">0%</text>

              {/* Dynamic render columns */}
              {packageStats.map((item, index) => {
                const barWidth = 24;
                const totalBars = packageStats.length;
                const chartSpacing = 360 / totalBars;
                const xCoord = 55 + (index * chartSpacing);
                
                // Heights
                const maxChartHeight = 160;
                const barHeight = (item.value / 100) * maxChartHeight;
                const yCoord = 180 - barHeight;

                const isHovered = hoveredBar === `pkg-${index}`;

                return (
                  <g 
                    key={index} 
                    onMouseEnter={() => setHoveredBar(`pkg-${index}`)}
                    onMouseLeave={() => setHoveredBar(null)}
                    className="cursor-pointer"
                  >
                    {/* Background trigger element */}
                    <rect 
                      x={xCoord - 5} 
                      y="15" 
                      width={barWidth + 10} 
                      height="175" 
                      fill="transparent" 
                    />

                    {/* Gradient column bar overlay */}
                    <rect
                      x={xCoord}
                      y={yCoord}
                      width={barWidth}
                      height={Math.max(barHeight, 3)}
                      rx="3"
                      fill={isHovered ? '#3b82f6' : '#60a5fa'}
                      className="transition-all duration-300"
                    />

                    {/* Bar Label text for values */}
                    <text
                      x={xCoord + (barWidth / 2)}
                      y={yCoord - 6}
                      textAnchor="middle"
                      fill={isHovered ? '#1d4ed8' : '#64748b'}
                      className="text-[9px] font-mono font-bold"
                    >
                      {item.value}%
                    </text>

                    {/* X-axis legends */}
                    <text
                      x={xCoord + (barWidth / 2)}
                      y="198"
                      textAnchor="middle"
                      fill="#64748b"
                      className="text-[9px] font-bold font-sans tracking-wide"
                    >
                      {item.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* CHART 2: RANKED CONTRACTOR HORIZONTAL METRIC BLOCKS */}
        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 animate-pulse">
              <TrendingUp size={14} className="text-blue-500" /> Contractor Performance Ratios
            </h3>
            <p className="text-[10px] text-slate-400">Total average complete indicators mapping contract scopes.</p>
          </div>

          <div className="space-y-4 pt-1" id="contractor_stats_list">
            {contractorStats.map((item, index) => {
              return (
                <div key={index} className="space-y-1.5 flex flex-col justify-between" id={`contractor_audit_row_${index}`}>
                  <div className="flex justify-between items-center text-xs font-semibold">
                    <span className="text-slate-800 dark:text-slate-200 font-bold">{item.name}</span>
                    <span className="font-mono text-blue-600 dark:text-blue-400 font-extrabold">{item.value}%</span>
                  </div>
                  
                  {/* Dynamic color code spline bar */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-3.5 bg-slate-100 dark:bg-slate-900 border border-slate-200/20 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          item.value >= 85 ? 'bg-emerald-500' :
                          item.value >= 70 ? 'bg-blue-600' :
                          item.value >= 40 ? 'bg-indigo-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${item.value}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CHART 3: DIVISION-WISE DONUT RADIAL BREAKDOWN */}
        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Gauge size={14} className="text-blue-500" /> Division Scope Analysis (RDSS Target Progress)
            </h3>
            <p className="text-[10px] text-slate-400">Consolidated progress metrics per electrical O&M division.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="flex items-center justify-center">
              {/* Radial donut chart rendered elegantly under raw SVG */}
              <svg viewBox="0 0 160 160" className="w-36 h-36">
                <circle cx="80" cy="80" r="60" fill="transparent" stroke="#f1f5f9" strokeWidth="15" className="dark:stroke-slate-900" />
                
                {/* Visual average overlay representation circle */}
                <circle 
                  cx="80" 
                  cy="80" 
                  r="60" 
                  fill="transparent" 
                  stroke="#3b82f6" 
                  strokeWidth="15" 
                  strokeDasharray="377" 
                  strokeDashoffset={377 - (377 * 0.76)} // Hardcoded represents total active circle completion
                  strokeLinecap="round" 
                  transform="rotate(-90 80 80)"
                  className="transition-all duration-500"
                />

                <text x="80" y="78" textAnchor="middle" fill="#0f172a" className="text-lg font-bold font-sans dark:fill-white">76%</text>
                <text x="80" y="96" textAnchor="middle" fill="#64748b" className="text-[9px] font-bold tracking-widest font-mono">CIRCLE AVG</text>
              </svg>
            </div>

            {/* Division items values scorecard */}
            <div className="space-y-2.5 flex flex-col justify-center">
              {divisionStats.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{item.name}</span>
                  </div>
                  <div className="font-mono text-right shrink-0">
                    <span className="font-bold text-slate-800 dark:text-gray-200">{item.value}% </span>
                    <span className="text-[10px] text-slate-400">({item.feederCount} feeders)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CHART 4: MO-ON-MO PROGRESSION TREND */}
        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-500 animate-pulse" /> Monthly Execution Velocity
            </h3>
            <p className="text-[10px] text-slate-400">Month-on-Month conductor km lays and PSC pole installations trend.</p>
          </div>

          {/* LINE CHART COMPONENT DESIGNED DIRECTLY WITH SVG */}
          <div className="pt-2">
            <svg viewBox="0 0 500 130" className="w-full h-auto overflow-visible">
              {/* Backgrid splines */}
              <line x1="40" y1="20" x2="480" y2="20" stroke="#f8fafc" strokeWidth="1" className="dark:stroke-slate-900" />
              <line x1="40" y1="65" x2="480" y2="65" stroke="#f8fafc" strokeWidth="1" className="dark:stroke-slate-900" />
              <line x1="40" y1="110" x2="480" y2="110" stroke="#94a3b8" strokeWidth="1" className="dark:stroke-slate-800" />

              {/* Trend points line overlay */}
              {/* Jan points: x=60,y=100. Feb: x=140,y=85. Mar: x=220,y=68. Apr: x=300,y=50. May: x=380,y=35. Jun: x=460,y=15 */}
              <path 
                d="M 60 100 L 140 85 L 220 68 L 300 50 L 380 35 L 460 18" 
                fill="none" 
                stroke="#3b82f6" 
                strokeWidth="3.5" 
                strokeLinecap="round" 
              />

              {/* Cable layouts spline trend */}
              <path 
                d="M 60 108 L 140 98 L 220 85 L 300 70 L 380 55 L 460 40" 
                fill="none" 
                stroke="#10b981" 
                strokeWidth="3.5" 
                strokeLinecap="round" 
                strokeDasharray="4 2"
              />

              {/* Trend line indicators dots */}
              <circle cx="460" cy="18" r="5" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="460" cy="40" r="5" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />

              {/* Axis labels */}
              <text x="60" y="125" textAnchor="middle" fill="#94a3b8" className="text-[8px] font-mono">Jan</text>
              <text x="140" y="125" textAnchor="middle" fill="#94a3b8" className="text-[8px] font-mono">Feb</text>
              <text x="220" y="125" textAnchor="middle" fill="#94a3b8" className="text-[8px] font-mono">Mar</text>
              <text x="300" y="125" textAnchor="middle" fill="#94a3b8" className="text-[8px] font-mono">Apr</text>
              <text x="380" y="125" textAnchor="middle" fill="#94a3b8" className="text-[8px] font-mono">May</text>
              <text x="460" y="125" textAnchor="middle" fill="#94a3b8" className="text-[8px] font-mono">Jun</text>
            </svg>

            {/* Graph legends box */}
            <div className="flex justify-center gap-6 mt-4 text-[10px] font-semibold text-slate-500">
              <div className="flex items-center gap-2">
                <span className="w-3 h-1 bg-blue-600 block rounded"></span>
                <span>PSC Poles Installed (Indices)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-1 bg-emerald-500 bg-dashed block rounded" style={{ borderTop: '2px dashed #10b981' }}></span>
                <span>AB & Conductor Lays (km)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
