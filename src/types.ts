/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Division {
  Division_ID: string;
  Division_Name: string;
}

export interface Subdivision {
  Subdivision_ID: string;
  Division_ID: string;
  Subdivision_Name: string;
}

export interface GSS {
  GSS_ID: string;
  Subdivision_ID: string;
  GSS_Name: string;
  Capacity: string;
  Configuration: string;
}

export interface Feeder {
  Feeder_ID: string;
  GSS_ID: string;
  Feeder_Name: string;
}

export interface Package {
  Package_ID: string;
  Package_Name: string; // e.g. TN-634
  Package_Type: string; // e.g. Loss Reduction
  Contractor: string;   // e.g. Bhanwariya Infra
}

export interface PackageFeederMapping {
  Package_ID: string;
  Feeder_ID: string;
}

export interface ProgressData {
  Package_ID: string;
  Feeder_ID: string;
  Activity: string; // e.g. "11kV Line (km)", "Pole Installation", etc.
  Target: number;
  Completed: number;
  Balance: number;
  Progress: number; // Percentage
}

export interface DocumentRow {
  Package_ID: string;
  Document_Type: string; // DPR, BOQ, LOA, Drawings, Inspection Reports
  Document_Link: string;
}

export interface PhotoRow {
  Feeder_ID: string;
  Photo_Type: string; // Before Work, During Work, After Work
  Photo_URL: string;
  Caption?: string;
}

// Complete consolidated database type
export interface RDSSDatabase {
  divisions: Division[];
  subdivisions: Subdivision[];
  gss_list: GSS[];
  feeders: Feeder[];
  packages: Package[];
  mappings: PackageFeederMapping[];
  progress: ProgressData[];
  documents: DocumentRow[];
  photos: PhotoRow[];
}

export interface SyncStatus {
  isConnected: boolean;
  appsScriptUrl: string;
  lastSyncedAt: string | null;
  error: string | null;
  isSyncing: boolean;
  dataSource: 'LocalData' | 'GoogleSheets';
}
