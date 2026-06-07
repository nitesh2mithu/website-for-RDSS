/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  HelpCircle, 
  FileSpreadsheet, 
  ChevronRight, 
  Terminal, 
  ExternalLink,
  Layers,
  Settings,
  ShieldCheck,
  Server
} from 'lucide-react';

export default function DeploymentGuide() {
  return (
    <div className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-8" id="deployment_guide_tab">
      
      {/* COLUMN HEADER */}
      <div className="border-b border-slate-100 dark:border-slate-900 pb-4">
        <h2 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <BookOpen className="text-blue-500 animate-bounce" /> Hostinger & Google Sheets Deployment Plan
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Complete structural blueprint and pipeline steps. Zero coding knowledge required for daily maintenance.
        </p>
      </div>

      {/* PIPELINE OVERVIEW VISUAL BOARD */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
        <div className="p-4 bg-blue-50/50 dark:bg-blue-950/20 rounded-2xl border border-blue-100/50 dark:border-blue-900/30">
          <span className="inline-block p-2 bg-blue-600 text-white rounded-full font-bold text-xs shrink-0 w-8 h-8 mb-2">1</span>
          <h4 className="text-xs font-bold text-slate-800 dark:text-white">Workbook Setup</h4>
          <p className="text-[10px] text-slate-400 mt-1">Formulate Google Sheet with 9 required templates.</p>
        </div>
        <div className="p-4 bg-blue-50/50 dark:bg-blue-950/20 rounded-2xl border border-blue-100/50 dark:border-blue-900/30">
          <span className="inline-block p-2 bg-blue-600 text-white rounded-full font-bold text-xs shrink-0 w-8 h-8 mb-2">2</span>
          <h4 className="text-xs font-bold text-slate-800 dark:text-white">Apps Script API</h4>
          <p className="text-[10px] text-slate-400 mt-1">Paste the CORS JSON code and deploy Web App.</p>
        </div>
        <div className="p-4 bg-blue-50/50 dark:bg-blue-950/20 rounded-2xl border border-blue-100/50 dark:border-blue-900/30">
          <span className="inline-block p-2 bg-blue-600 text-white rounded-full font-bold text-xs shrink-0 w-8 h-8 mb-2">3</span>
          <h4 className="text-xs font-bold text-slate-800 dark:text-white">Static Build ZIP</h4>
          <p className="text-[10px] text-slate-400 mt-1">Export React build from AI Studio menu.</p>
        </div>
        <div className="p-4 bg-blue-50/50 dark:bg-blue-950/20 rounded-2xl border border-blue-100/50 dark:border-blue-900/30">
          <span className="inline-block p-2 bg-blue-600 text-white rounded-full font-bold text-xs shrink-0 w-8 h-8 mb-2">4</span>
          <h4 className="text-xs font-bold text-slate-800 dark:text-white">Hostinger Upload</h4>
          <p className="text-[10px] text-slate-400 mt-1">Extract in public_html and configure .htaccess.</p>
        </div>
      </div>

      <div className="space-y-6">
        
        {/* PHASE 1: WORKSHEET REGISTRY */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileSpreadsheet className="text-emerald-500" size={18} /> Phase 1: Creating Workbook Master Template
          </h3>
          <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-100 dark:border-slate-900/40 text-xs text-slate-600 dark:text-slate-400 space-y-2">
            <p>
              1. Open your <strong>Google Drive</strong>, click <strong>New</strong> &gt; <strong>Google Sheets</strong>, and title it: <code className="font-mono bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-1 py-0.5 rounded">RDSS Jalore Circle Master</code>.
            </p>
            <p>
              2. Rename the first default sheet to <code className="font-mono">divisions</code>, and create 8 other sheets named EXACTLY: <code className="font-mono">subdivisions</code>, <code className="font-mono">gss_list</code>, <code className="font-mono">feeders</code>, <code className="font-mono">packages</code>, <code className="font-mono">mappings</code>, <code className="font-mono">progress</code>, <code className="font-mono">documents</code>, and <code className="font-mono">photos</code>.
            </p>
            <p>
              3. Set the columns header on Row 1 for each tab using the exactly spelled headers from the <strong>Sheets Synchronization</strong> guide.
            </p>
          </div>
        </div>

        {/* PHASE 2: APPS SCRIPT GATEWAY */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Settings className="text-blue-500" size={18} /> Phase 2: Deploying the Google Apps Script Web App API
          </h3>
          <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-100 dark:border-slate-900/40 text-xs text-slate-600 dark:text-slate-400 space-y-2">
            <p>
              1. Inside your newly created Google Sheet, click on <strong>Extensions (शीर्ष मेन्यू)</strong> &gt; <strong>Apps Script (एप्स स्क्रिप्ट)</strong>.
            </p>
            <p>
              2. Completely clear any default starter codes in the editor window.
            </p>
            <p>
              3. Copy the full Javascript API code provided under our portal's <strong>Sheets Synchronization</strong> tab, and paste it directly into the script editor. Click save (disk icon).
            </p>
            <p>
              4. Click <strong>Deploy (परिनियोजन)</strong> &gt; <strong>New deployment (नया परिनियोजन)</strong>.
            </p>
            <p>
              5. Click the gear icon (Configuration) and select <strong>Web app (वेब ऐप)</strong>. Configure as:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-1 font-mono text-[11px] text-slate-500">
              <li><strong>Description:</strong> Jalore RDSS Portal Sync Gateway</li>
              <li><strong>Execute as:</strong> Me (your-account@gmail.com)</li>
              <li><strong>Who has access:</strong> Anyone (This is crucial to allow the website to read data securely)</li>
            </ul>
            <p className="mt-2">
              6. Click <strong>Deploy</strong>. Google will ask you to authorize access; click "Authorize Access" and confirm your account guidelines (if you see "Google hasn't verified this app", click "Advanced" and then click "Go to Untitled project (unsafe)").
            </p>
            <p>
              7. Once deployed, copy the generated <strong>Web app URL</strong>. It looks like: <code className="font-mono break-all text-[11px] block bg-slate-100 dark:bg-slate-900 p-1.5 rounded mt-1 text-slate-400">https://script.google.com/macros/s/.../exec</code>
            </p>
          </div>
        </div>

        {/* PHASE 3: HOSTINGER INTEGRATION */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Server className="text-purple-500" size={18} /> Phase 3: Loading Static SPA files on Hostinger Web Hosting
          </h3>
          <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-100 dark:border-slate-900/40 text-xs text-slate-600 dark:text-slate-400 space-y-2">
            <p>
              1. Build your static React web bundle. In AI Studio, open the <strong>Settings Menu</strong> and select <strong>Download ZIP</strong> or connect directly to your <strong>GitHub Repository</strong>.
            </p>
            <p>
              2. When compiling locally, run: <code className="font-mono bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-1 py-0.5 rounded">npm run build</code>. This generates a compiled, optimized <code className="font-mono">dist/</code> directory containing your index.html, static JS assets, and images.
            </p>
            <p>
              3. Log into your <strong>Hostinger hPanel</strong>, select your registered Domain name, and launch the <strong>File Manager (फाइल मैनेजर)</strong>.
            </p>
            <p>
              4. Open the <code className="font-mono">public_html</code> directory of your Hostinger server.
            </p>
            <p>
              5. Drag and upload the complete contents of the <code className="font-mono">dist/</code> directory directly into <code className="font-mono">public_html</code> (so that <code className="font-mono">public_html/index.html</code> is present).
            </p>
          </div>
        </div>

        {/* APACHE REDIRECT CONFIG */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Terminal className="text-amber-500" size={18} /> Phase 4: Apache .htaccess Redirection Optimizations
          </h3>
          <p className="text-xs text-slate-500">
            Because React runs as a Single Page Application (SPA), when a user refreshes a subroute directly, Hostinger (Apache) will throw a 404 page not found error unless you tell the server to route requests through index.html.
          </p>
          <div className="bg-slate-900 text-slate-300 p-4 rounded-xl border border-slate-800 text-xs space-y-2">
            <p className="font-bold text-slate-400 uppercase tracking-widest text-[9px]">File name: public_html/.htaccess</p>
            <pre className="font-mono bg-slate-950 p-3 rounded-lg overflow-x-auto text-[11px]">
{`# Route all web traffic through React SPA Router
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>`}
            </pre>
            <p className="text-[10px] text-slate-500">
              Create a file named exactly <code className="font-mono bg-slate-950 px-1 py-0.5 rounded">.htaccess</code> inside Hostinger's <code className="font-mono text-slate-400">public_html</code> folder and paste the rewrite lines above.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
