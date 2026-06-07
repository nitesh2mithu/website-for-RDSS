/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RDSSDatabase, SyncStatus } from '../types';
import { DIVISIONS, SUBDIVISIONS, GSS_LIST, FEEDERS } from '../data/networkMaster';
import { PACKAGES, MAPPINGS, PROGRESS, DOCUMENTS, PHOTOS } from '../data/sampleProjects';

// Define the absolute baseline default database parsed from Circle Profile PDF
export const LOCAL_DEFAULT_DATABASE: RDSSDatabase = {
  divisions: DIVISIONS,
  subdivisions: SUBDIVISIONS,
  gss_list: GSS_LIST,
  feeders: FEEDERS,
  packages: PACKAGES,
  mappings: MAPPINGS,
  progress: PROGRESS,
  documents: DOCUMENTS,
  photos: PHOTOS
};

const SYNC_STATUS_KEY = 'rdss_jalore_sync_status';
const CACHED_DATA_KEY = 'rdss_jalore_cached_db_v1';

export function getInitialSyncStatus(): SyncStatus {
  try {
    const stored = localStorage.getItem(SYNC_STATUS_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        ...parsed,
        isSyncing: false
      };
    }
  } catch (e) {
    console.error('Error reading sync status from localStorage:', e);
  }

  return {
    isConnected: false,
    appsScriptUrl: '',
    lastSyncedAt: null,
    error: null,
    isSyncing: false,
    dataSource: 'LocalData'
  };
}

export function saveSyncStatus(status: SyncStatus) {
  try {
    localStorage.setItem(SYNC_STATUS_KEY, JSON.stringify(status));
  } catch (e) {
    console.error('Error saving sync status to localStorage:', e);
  }
}

export function getCachedDatabase(): RDSSDatabase {
  try {
    const cached = localStorage.getItem(CACHED_DATA_KEY);
    if (cached) {
      return JSON.parse(cached);
    }
  } catch (e) {
    console.error('Error reading cached database:', e);
  }
  return LOCAL_DEFAULT_DATABASE;
}

export function saveCachedDatabase(db: RDSSDatabase) {
  try {
    localStorage.setItem(CACHED_DATA_KEY, JSON.stringify(db));
  } catch (e) {
    console.error('Error saving database cache:', e);
  }
}

export function clearDatabaseCache() {
  localStorage.removeItem(CACHED_DATA_KEY);
  localStorage.removeItem(SYNC_STATUS_KEY);
}

// Highly robust fetch & validate function
export async function syncWithGoogleSheets(url: string): Promise<{ success: boolean; data?: RDSSDatabase; error?: string }> {
  if (!url || !url.startsWith('https://script.google.com')) {
    return { success: false, error: 'Invalid Google Apps Script URL. Must start with https://script.google.com' };
  }

  try {
    // Append redirect parameters just in case
    const fetchUrl = url.includes('?') ? `${url}&action=readAll` : `${url}?action=readAll`;
    
    const response = await fetch(fetchUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
      mode: 'cors'
    });

    if (!response.ok) {
      throw new Error(`HTTP fetch failed with status: ${response.status}`);
    }

    const json = await response.json();

    if (!json || typeof json !== 'object') {
      throw new Error('Received invalid data payload. Action did not return a valid JSON object.');
    }

    // Standard structural schema check over returned Sheets
    const requiredSheets = ['divisions', 'subdivisions', 'gss_list', 'feeders', 'packages', 'mappings', 'progress', 'documents', 'photos'];
    const missingSheets: string[] = [];

    for (const sheet of requiredSheets) {
      if (!json[sheet] || !Array.isArray(json[sheet])) {
        missingSheets.push(sheet);
      }
    }

    if (missingSheets.length > 0) {
      throw new Error(`Invalid schema. Missing or malformed sheets: ${missingSheets.join(', ')}`);
    }

    // Structurally sanitize and map data strictly to typings
    const sanitizedDb: RDSSDatabase = {
      divisions: json.divisions.map((item: any, i: number) => ({
        Division_ID: String(item.Division_ID || item.division_id || `DIV-${i + 1}`).trim(),
        Division_Name: String(item.Division_Name || item.division_name || '').trim()
      })).filter((d: any) => d.Division_Name),

      subdivisions: json.subdivisions.map((item: any, i: number) => ({
        Subdivision_ID: String(item.Subdivision_ID || item.subdivision_id || `SUB-${i + 1}`).trim(),
        Division_ID: String(item.Division_ID || item.division_id || '').trim(),
        Subdivision_Name: String(item.Subdivision_Name || item.subdivision_name || '').trim()
      })).filter((s: any) => s.Subdivision_Name),

      gss_list: json.gss_list.map((item: any, i: number) => ({
        GSS_ID: String(item.GSS_ID || item.gss_id || `GSS-${i + 1}`).trim(),
        Subdivision_ID: String(item.Subdivision_ID || item.subdivision_id || '').trim(),
        GSS_Name: String(item.GSS_Name || item.gss_name || '').trim(),
        Capacity: String(item.Capacity || item.capacity || '3.15 MVA').trim(),
        Configuration: String(item.Configuration || item.configuration || '1 X 3.15').trim()
      })).filter((g: any) => g.GSS_Name),

      feeders: json.feeders.map((item: any, i: number) => ({
        Feeder_ID: String(item.Feeder_ID || item.feeder_id || `FDR-${i + 1}`).trim(),
        GSS_ID: String(item.GSS_ID || item.gss_id || '').trim(),
        Feeder_Name: String(item.Feeder_Name || item.feeder_name || '').trim()
      })).filter((f: any) => f.Feeder_Name),

      packages: json.packages.map((item: any, i: number) => ({
        Package_ID: String(item.Package_ID || item.package_id || `PKG-${i + 1}`).trim(),
        Package_Name: String(item.Package_Name || item.package_name || '').trim(),
        Package_Type: String(item.Package_Type || item.package_type || 'General').trim(),
        Contractor: String(item.Contractor || item.contractor || 'Other').trim()
      })).filter((p: any) => p.Package_Name),

      mappings: json.mappings.map((item: any) => ({
        Package_ID: String(item.Package_ID || item.package_id || '').trim(),
        Feeder_ID: String(item.Feeder_ID || item.feeder_id || '').trim()
      })).filter((m: any) => m.Package_ID && m.Feeder_ID),

      progress: json.progress.map((item: any) => {
        const target = Number(item.Target || item.target || 0);
        const completed = Number(item.Completed || item.completed || 0);
        const balance = target - completed;
        return {
          Package_ID: String(item.Package_ID || item.package_id || '').trim(),
          Feeder_ID: String(item.Feeder_ID || item.feeder_id || '').trim(),
          Activity: String(item.Activity || item.activity || '').trim(),
          Target: target,
          Completed: completed,
          Balance: isNaN(balance) ? 0 : balance,
          Progress: target > 0 ? Math.round((completed / target) * 10000) / 100 : 0
        };
      }).filter((pr: any) => pr.Package_ID && pr.Feeder_ID && pr.Activity),

      documents: json.documents.map((item: any) => ({
        Package_ID: String(item.Package_ID || item.package_id || '').trim(),
        Document_Type: String(item.Document_Type || item.document_type || 'General').trim(),
        Document_Link: String(item.Document_Link || item.document_link || '#').trim()
      })).filter((doc: any) => doc.Package_ID),

      photos: json.photos.map((item: any) => ({
        Feeder_ID: String(item.Feeder_ID || item.feeder_id || '').trim(),
        Photo_Type: String(item.Photo_Type || item.photo_type || 'After').trim(),
        Photo_URL: String(item.Photo_URL || item.photo_url || '').trim(),
        Caption: String(item.Caption || item.caption || '').trim()
      })).filter((ph: any) => ph.Feeder_ID && ph.Photo_URL)
    };

    // Sanity assertion checking that data is not empty
    if (sanitizedDb.feeders.length === 0) {
      throw new Error('Sync returned an empty list of feeders. Please ensure the Google Sheets templates are populated.');
    }

    return { success: true, data: sanitizedDb };
  } catch (error: any) {
    console.error('Failed to sync with Google Sheets API:', error);
    return { success: false, error: error?.message || 'Network connection failed or server did not respond with valid Access-Control-Allow-Origin headers.' };
  }
}

// Generate the EXACT Google Apps Script code for copy-pasting
export const GOOGLE_APPS_SCRIPT_CODE = `/**
 * Google Apps Script API endpoint for RDSS Jalore Portal
 * Serves fully structured, CORS-safe JSON representation of all RDSS monitoring sheets.
 * 
 * Instructions:
 * 1. Open your Google Drive, create a Google Sheet called "RDSS Jalore Projects".
 * 2. Setup 9 sheets with the corresponding name:
 *    - "divisions"
 *    - "subdivisions"
 *    - "gss_list"
 *    - "feeders"
 *    - "packages"
 *    - "mappings"
 *    - "progress"
 *    - "documents"
 *    - "photos"
 * 3. Fill the top rows with respective column Headers (exact capitalization is optional).
 * 4. From Extensions -> Apps Script, delete all default code and paste this script.
 * 5. Click "Deploy" -> "New deployment" -> Select "Web app".
 * 6. Set "Execute as" to "Me", set "Who has access" to "Anyone".
 * 7. Deploy, copy the Web App URL, and paste it under the Sync menu of your dashboard.
 */

function doGet(e) {
  var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = ["divisions", "subdivisions", "gss_list", "feeders", "packages", "mappings", "progress", "documents", "photos"];
  var responsePayload = {};
  
  try {
    for (var i = 0; i < sheets.length; i++) {
      var sheetName = sheets[i];
      var sheetObj = spreadsheet.getSheetByName(sheetName);
      if (!sheetObj) {
        responsePayload[sheetName] = [];
        continue;
      }
      
      var dataRange = sheetObj.getDataRange();
      var values = dataRange.getValues();
      if (values.length <= 1) {
        responsePayload[sheetName] = [];
        continue;
      }
      
      var headers = values[0];
      var rows = [];
      for (var r = 1; r < values.length; r++) {
        var row = {};
        for (var c = 0; c < headers.length; c++) {
          var headerName = headers[c].toString().trim();
          var rawValue = values[r][c];
          
          // Format Date instances elegantly
          if (rawValue instanceof Date) {
            rawValue = rawValue.toISOString();
          }
          row[headerName] = rawValue;
        }
        rows.push(row);
      }
      responsePayload[sheetName] = rows;
    }
    
    return ContentService.createTextOutput(JSON.stringify(responsePayload))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch(err) {
    return ContentService.createTextOutput(JSON.stringify({ error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
`;
