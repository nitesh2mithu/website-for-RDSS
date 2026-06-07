/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Database, 
  Copy, 
  Check, 
  HelpCircle, 
  Download, 
  RefreshCw, 
  AlertTriangle, 
  CheckCircle,
  FileSpreadsheet,
  Link2,
  ExternalLink,
  TableProperties
} from 'lucide-react';
import { SyncStatus } from '../types';
import { GOOGLE_APPS_SCRIPT_CODE } from '../utils/syncEngine';

interface SyncSettingsProps {
  syncStatus: SyncStatus;
  onUpdateStatus: (newStatus: SyncStatus) => void;
  onSync: (url: string) => Promise<void>;
  onResetToLocal: () => void;
}

export default function SyncSettings({
  syncStatus,
  onUpdateStatus,
  onSync,
  onResetToLocal
}: SyncSettingsProps) {
  const [urlInput, setUrlInput] = useState(syncStatus.appsScriptUrl || '');
  const [copied, setCopied] = useState(false);
  const [activeSchemaTab, setActiveSchemaTab] = useState('divisions');

  const handleCopyCode = () => {
    navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveAndSync = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    await onSync(urlInput.trim());
  };

  const schemaDefinitions = [
    {
      id: 'divisions',
      name: '1. Divisions Master',
      columns: ['Division_ID', 'Division_Name'],
      rows: [
        { Division_ID: 'DIV-BHN', Division_Name: 'Bhinmal' },
        { Division_ID: 'DIV-JAL', Division_Name: 'Jalore' }
      ]
    },
    {
      id: 'subdivisions',
      name: '2. Subdivisions Master',
      columns: ['Subdivision_ID', 'Division_ID', 'Subdivision_Name'],
      rows: [
        { Subdivision_ID: 'SUB-BHN-01', Division_ID: 'DIV-BHN', Subdivision_Name: 'Bhinmal' },
        { Subdivision_ID: 'SUB-JAL-02', Division_ID: 'DIV-JAL', Subdivision_Name: 'Ahore' }
      ]
    },
    {
      id: 'gss_list',
      name: '3. GSS Master',
      columns: ['GSS_ID', 'Subdivision_ID', 'GSS_Name', 'Capacity', 'Configuration'],
      rows: [
        { GSS_ID: 'GSS-BHN-01', Subdivision_ID: 'SUB-BHN-01', GSS_Name: 'Arno Bagawas', Capacity: '6.3 MVA', Configuration: '2 X 3.15' },
        { GSS_ID: 'GSS-JAL-02', Subdivision_ID: 'SUB-JAL-01', GSS_Name: 'Leta', Capacity: '3.15 MVA', Configuration: '1 X 3.15' }
      ]
    },
    {
      id: 'feeders',
      name: '4. Feeders Master',
      columns: ['Feeder_ID', 'GSS_ID', 'Feeder_Name'],
      rows: [
        { Feeder_ID: 'FDR-BHN-01', GSS_ID: 'GSS-BHN-01', Feeder_Name: 'Bagawas' },
        { Feeder_ID: 'FDR-JAL-03', GSS_ID: 'GSS-JAL-02', Feeder_Name: 'CITY' }
      ]
    },
    {
      id: 'packages',
      name: '5. Performance Packages',
      columns: ['Package_ID', 'Package_Name', 'Package_Type', 'Contractor'],
      rows: [
        { Package_ID: 'PKG-634', Package_Name: 'TN-634', Package_Type: 'Loss Reduction', Contractor: 'Bhanwariya Infra' },
        { Package_ID: 'PKG-771', Package_Name: 'TN-771', Package_Type: 'Feeder Segregation', Contractor: 'Bhanwariya Infra' }
      ]
    },
    {
      id: 'mappings',
      name: '6. Package-Feeder Map',
      columns: ['Package_ID', 'Feeder_ID'],
      notes: 'Supports multiple active packages for single feeders (Many-to-Many rule).',
      rows: [
        { Package_ID: 'PKG-634', Feeder_ID: 'FDR-BHN-01' },
         { Package_ID: 'PKG-771', Feeder_ID: 'FDR-BHN-01' }
      ]
    },
    {
      id: 'progress',
      name: '7. Progress Quantities',
      columns: ['Package_ID', 'Feeder_ID', 'Activity', 'Target', 'Completed'],
      rows: [
        { Package_ID: 'PKG-634', Feeder_ID: 'FDR-BHN-01', Activity: '11kV Line (km)', Target: '12.5', Completed: '11.2' },
        { Package_ID: 'PKG-634', Feeder_ID: 'FDR-BHN-01', Activity: 'DTR Installation (Nos)', Target: '6', Completed: '5' }
      ]
    },
    {
      id: 'documents',
      name: '8. Office Documents',
      columns: ['Package_ID', 'Document_Type', 'Document_Link'],
      rows: [
        { Package_ID: 'PKG-634', Document_Type: 'LOA', Document_Link: 'https://jdvvnl.org/LOA-634.pdf' },
        { Package_ID: 'PKG-634', Document_Type: 'DPR', Document_Link: 'https://jdvvnl.org/DPR-634.pdf' }
      ]
    },
    {
      id: 'photos',
      name: '9. Site Photographs',
      columns: ['Feeder_ID', 'Photo_Type', 'Photo_URL', 'Caption'],
      rows: [
        { Feeder_ID: 'FDR-BHN-01', Photo_Type: 'Before Work', Photo_URL: 'https://domain.com/before.jpg', Caption: 'Damaged conductor pole.' },
        { Feeder_ID: 'FDR-BHN-01', Photo_Type: 'After Work', Photo_URL: 'https://domain.com/after.jpg', Caption: 'Replacement DTR installed.' }
      ]
    }
  ];

  return (
    <div className="space-y-6" id="sync_settings_tab">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white" id="sync_head">
            Google Sheets Synchronizer
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Maintain Jalore Circle's complete power grid upgrade data entirely via Google Sheets. Daily updates synchronize instantly.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* API CONNECTION CARD */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Link2 size={16} className="text-blue-500" /> Connection Parameters
            </h3>

            {syncStatus.isConnected ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/40 p-4 rounded-xl text-xs space-y-2">
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold">
                  <CheckCircle size={16} /> Fully Connected to Sheets API
                </div>
                <p className="text-slate-500 dark:text-slate-400 font-medium">
                  Last verified fetch was completed successfully on: <br />
                  <span className="font-mono text-emerald-600 dark:text-emerald-400">{syncStatus.lastSyncedAt || 'N/A'}</span>
                </p>
                <p className="text-slate-500 dark:text-slate-400">
                  Data source is set to <strong className="text-emerald-700 dark:text-emerald-300">Live Sheets API</strong>. Local mock values are suppressed.
                </p>
              </div>
            ) : (
              <div className="bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 p-4 rounded-xl text-xs space-y-2">
                <div className="flex items-center gap-2 text-blue-800 dark:text-blue-300 font-bold">
                  <Database size={16} /> Standalone Playroom Active
                </div>
                <p className="text-slate-500 dark:text-slate-400">
                  Currently running in offline sandbox Mode. Pre-loaded with Jalore Circle profile master data (Divisions: Raniwara, Bhinmal, Sayla, Sanchore, etc.).
                </p>
              </div>
            )}

            {syncStatus.error && (
              <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/40 p-4 rounded-xl text-xs text-rose-800 dark:text-rose-300 space-y-1">
                <div className="flex items-center gap-1.5 font-bold">
                  <AlertTriangle size={16} /> Connection Failure Alert
                </div>
                <p className="font-mono text-[11px] leading-tight text-rose-600 dark:text-rose-400">
                  {syncStatus.error}
                </p>
              </div>
            )}

            <form onSubmit={handleSaveAndSync} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Apps Script Web App Endpoint URL
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://script.google.com/macros/s/.../exec"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 focus:border-blue-500 text-xs rounded-lg outline-none text-slate-800 dark:text-white"
                />
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="submit"
                  disabled={syncStatus.isSyncing}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2 px-4 rounded-lg font-semibold text-xs tracking-wider transition-all shadow-md shadow-blue-600/10 hover:shadow-blue-600/20 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <RefreshCw size={14} className={syncStatus.isSyncing ? 'animate-spin' : ''} />
                  {syncStatus.isSyncing ? 'Connecting Sheets API...' : 'Sync Live Sheet Database'}
                </button>

                {syncStatus.isConnected && (
                  <button
                    type="button"
                    onClick={onResetToLocal}
                    className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300 py-2 px-4 rounded-lg font-semibold text-xs tracking-wider transition-all"
                  >
                    Reset to Local Default Jalore DB
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/20 p-5 rounded-2xl border border-amber-200/40 dark:border-amber-900/30 text-xs text-amber-800 dark:text-amber-300 space-y-3.5">
            <h4 className="font-bold flex items-center gap-1.5">
              <AlertTriangle size={15} /> Deployment Guidelines for Hostinger
            </h4>
            <div className="space-y-2 text-slate-600 dark:text-slate-400">
              <p>
                No heavy backends (Node, Python) or complex relational services are required at runtime.
              </p>
              <p>
                This Next.js app exports as a pure <strong>Static Site Structure (SPA)</strong>. You have zero server hosting costs! Just zip and extract directly into Hostinger's <code className="font-mono bg-amber-100 dark:bg-amber-900/50 px-1 py-0.5 rounded text-amber-900 dark:text-amber-200">public_html</code> explorer list.
              </p>
              <p>
                The frontend communicates directly with Google's CDN networks on behalf of browser sessions securely.
              </p>
            </div>
          </div>
        </div>

        {/* WORKBOOK SCHEMAS */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-900 pb-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <TableProperties size={16} className="text-blue-500" /> Workbook Sheet Master Schema
              </h3>
              <p className="text-[10px] bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 font-mono px-2 py-1 rounded">
                Sheets Required: 9
              </p>
            </div>

            <p className="text-xs text-slate-500">
              Configure your Google Sheets workbook with exactly 9 worksheets. Ensure the Sheet titles and column Headers match the schema indexes outlined below to trigger synchronization.
            </p>

            {/* TAB SELECTOR FOR SCHEMAS */}
            <div className="flex flex-wrap gap-1 border-b border-slate-100 dark:border-slate-800 pb-2">
              {schemaDefinitions.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSchemaTab(tab.id)}
                  className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all ${
                    activeSchemaTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700'
                  }`}
                >
                  {tab.id}
                </button>
              ))}
            </div>

            {/* RENDER ACTIVE TAB SCHEMA */}
            {schemaDefinitions.map((schema) => {
              if (schema.id !== activeSchemaTab) return null;
              return (
                <div key={schema.id} className="space-y-4 animate-fadeIn">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white">
                      Sheet Tab Title: <span className="font-mono text-blue-600 dark:text-blue-400">"{schema.id}"</span>
                    </h4>
                    {schema.notes && (
                      <span className="text-[10px] bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400 border border-amber-200/40 px-2 py-0.5 rounded font-mono">
                        {schema.notes}
                      </span>
                    )}
                  </div>

                  {/* COLUMNS LIST CARD */}
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-200/40 dark:border-slate-900/50">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Column Headers (Order Independent)</p>
                    <div className="flex flex-wrap gap-2">
                      {schema.columns.map((col) => (
                        <code key={col} className="bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-mono px-2 py-1 rounded text-xs border border-blue-200/20">
                          {col}
                        </code>
                      ))}
                    </div>
                  </div>

                  {/* SAMPLE PREVIEW TABLE */}
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-100 dark:bg-slate-900 text-slate-500 font-bold">
                          {schema.columns.map((col) => (
                            <th key={col} className="p-2.5 font-mono border-b border-slate-200 dark:border-slate-800">{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-900 text-slate-600 dark:text-slate-400 font-mono text-[11px]">
                        {schema.rows.map((row: any, idx: number) => (
                          <tr key={idx} className="hover:bg-slate-50/50">
                            {schema.columns.map((col) => (
                              <td key={col} className="p-2.5">{row[col]}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}

            {/* APPS SCRIPT CODE VIEWER */}
            <div className="border-t border-slate-100 dark:border-slate-900 pt-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Google Apps Script Implementation
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    Copy and deploy this API gateway code within your Google Spreadsheet script editor.
                  </p>
                </div>
                <button
                  onClick={handleCopyCode}
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition-all shadow"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy Script Code'}
                </button>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 max-h-64 overflow-y-auto font-mono text-xs text-slate-300 shadow-inner">
                <pre>{GOOGLE_APPS_SCRIPT_CODE}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
