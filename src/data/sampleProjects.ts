/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Package, PackageFeederMapping, ProgressData, DocumentRow, PhotoRow } from '../types';

export const PACKAGES: Package[] = [
  { Package_ID: "PKG-634", Package_Name: "TN-634", Package_Type: "Loss Reduction", Contractor: "Bhanwariya Infra" },
  { Package_ID: "PKG-690", Package_Name: "TN-690", Package_Type: "Feeder Segregation", Contractor: "Star Rising Energy" },
  { Package_ID: "PKG-691", Package_Name: "TN-691", Package_Type: "Feeder Segregation", Contractor: "Santosh Electricals" },
  { Package_ID: "PKG-770", Package_Name: "TN-770", Package_Type: "Feeder Segregation", Contractor: "K3 Construction" },
  { Package_ID: "PKG-771", Package_Name: "TN-771", Package_Type: "Feeder Segregation", Contractor: "Bhanwariya Infra" },
  { Package_ID: "PKG-683", Package_Name: "TN-683", Package_Type: "Rural Household Connections", Contractor: "India Commercial Services" },
  { Package_ID: "PKG-758", Package_Name: "TN-758", Package_Type: "Rural Household Connections", Contractor: "Hind Construction" },
  { Package_ID: "PKG-672", Package_Name: "TN-672", Package_Type: "GSS Construction", Contractor: "Santosh Electricals" }
];

// Many-to-many relationship: Packages mapping to Feeders
export const MAPPINGS: PackageFeederMapping[] = [
  // Feeder FDR-BHN-01 (Bagawas) has multiple packages simultaneosly!
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-01" },
  { Package_ID: "PKG-771", Feeder_ID: "FDR-BHN-01" },
  { Package_ID: "PKG-690", Feeder_ID: "FDR-BHN-01" },

  // Feeder FDR-BHN-02 (PHED-Arno Bagawas)
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-02" },
  { Package_ID: "PKG-683", Feeder_ID: "FDR-BHN-02" },

  // FDR-BHN-03 (Borli nadi)
  { Package_ID: "PKG-771", Feeder_ID: "FDR-BHN-03" },

  // FDR-BHN-09 (Krishimandi)
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-09" },
  { Package_ID: "PKG-691", Feeder_ID: "FDR-BHN-09" },

  // FDR-RAM-01 (PHED-Bharudi)
  { Package_ID: "PKG-690", Feeder_ID: "FDR-RAM-01" },
  { Package_ID: "PKG-683", Feeder_ID: "FDR-RAM-01" },

  // FDR-RAM-02 (Bharudi Village)
  { Package_ID: "PKG-634", Feeder_ID: "FDR-RAM-02" },
  { Package_ID: "PKG-770", Feeder_ID: "FDR-RAM-02" },

  // FDR-AHO-01 (Ahore PHED)
  { Package_ID: "PKG-771", Feeder_ID: "FDR-AHO-01" },
  { Package_ID: "PKG-758", Feeder_ID: "FDR-AHO-01" },

  // FDR-JAL-03 (CITY)
  { Package_ID: "PKG-634", Feeder_ID: "FDR-JAL-03" },
  { Package_ID: "PKG-672", Feeder_ID: "FDR-JAL-03" },

  // FDR-SNC-02 (Sanchore City/HIYWAY)
  { Package_ID: "PKG-634", Feeder_ID: "FDR-SNC-02" },
  { Package_ID: "PKG-691", Feeder_ID: "FDR-SNC-02" },
  { Package_ID: "PKG-758", Feeder_ID: "FDR-SNC-02" },

  // FDR-SNC-06 (Halibaw Village)
  { Package_ID: "PKG-771", Feeder_ID: "FDR-SNC-06" },

  // FDR-RNW-01 (Raniwada City)
  { Package_ID: "PKG-634", Feeder_ID: "FDR-RNW-01" },
  { Package_ID: "PKG-770", Feeder_ID: "FDR-RNW-01" },
  { Package_ID: "PKG-683", Feeder_ID: "FDR-RNW-01" }
];

// Physical activity metrics for mapping
export const PROGRESS: ProgressData[] = [
  // --- FDR-BHN-01: TN-634 (Bhanwariya) ---
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-01", Activity: "11kV Line (km)", Target: 12.5, Completed: 11.2, Balance: 1.3, Progress: 89.6 },
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-01", Activity: "LT Line (km)", Target: 8.0, Completed: 7.5, Balance: 0.5, Progress: 93.75 },
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-01", Activity: "DTR Installation (Nos)", Target: 6, Completed: 5, Balance: 1, Progress: 83.33 },
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-01", Activity: "Household Conn (Nos)", Target: 152, Completed: 152, Balance: 0, Progress: 100.0 },
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-01", Activity: "AB Cable Laying (km)", Target: 4.5, Completed: 3.2, Balance: 1.3, Progress: 71.11 },
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-01", Activity: "Poles Pitted (Nos)", Target: 180, Completed: 175, Balance: 5, Progress: 97.22 },

  // --- FDR-BHN-01: TN-771 (Bhanwariya) ---
  { Package_ID: "PKG-771", Feeder_ID: "FDR-BHN-01", Activity: "11kV Line (km)", Target: 5.0, Completed: 2.5, Balance: 2.5, Progress: 50.0 },
  { Package_ID: "PKG-771", Feeder_ID: "FDR-BHN-01", Activity: "LT Line (km)", Target: 2.5, Completed: 1.2, Balance: 1.3, Progress: 48.0 },
  { Package_ID: "PKG-771", Feeder_ID: "FDR-BHN-01", Activity: "DTR Installation (Nos)", Target: 4, Completed: 1, Balance: 3, Progress: 25.0 },
  { Package_ID: "PKG-771", Feeder_ID: "FDR-BHN-01", Activity: "Poles Pitted (Nos)", Target: 120, Completed: 65, Balance: 55, Progress: 54.17 },

  // --- FDR-BHN-01: TN-690 (Star Rising) ---
  { Package_ID: "PKG-690", Feeder_ID: "FDR-BHN-01", Activity: "11kV Line (km)", Target: 15.0, Completed: 3.0, Balance: 12.0, Progress: 20.0 },
  { Package_ID: "PKG-690", Feeder_ID: "FDR-BHN-01", Activity: "DTR Installation (Nos)", Target: 8, Completed: 0, Balance: 8, Progress: 0.0 },
  { Package_ID: "PKG-690", Feeder_ID: "FDR-BHN-01", Activity: "Poles Pitted (Nos)", Target: 210, Completed: 40, Balance: 170, Progress: 19.05 },

  // --- FDR-BHN-02: TN-634 (Bhanwariya) ---
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-02", Activity: "11kV Line (km)", Target: 8.4, Completed: 8.4, Balance: 0, Progress: 100.0 },
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-02", Activity: "DTR Installation (Nos)", Target: 3, Completed: 3, Balance: 0, Progress: 100.0 },
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-02", Activity: "Poles Pitted (Nos)", Target: 110, Completed: 110, Balance: 0, Progress: 100.0 },

  // --- FDR-BHN-02: TN-683 (ICS) ---
  { Package_ID: "PKG-683", Feeder_ID: "FDR-BHN-02", Activity: "Household Conn (Nos)", Target: 240, Completed: 180, Balance: 60, Progress: 75.0 },

  // --- FDR-BHN-03: TN-771 (Bhanwariya) ---
  { Package_ID: "PKG-771", Feeder_ID: "FDR-BHN-03", Activity: "11kV Line (km)", Target: 14.5, Completed: 12.0, Balance: 2.5, Progress: 82.76 },
  { Package_ID: "PKG-771", Feeder_ID: "FDR-BHN-03", Activity: "DTR Installation (Nos)", Target: 10, Completed: 8, Balance: 2, Progress: 80.0 },
  { Package_ID: "PKG-771", Feeder_ID: "FDR-BHN-03", Activity: "Poles Pitted (Nos)", Target: 250, Completed: 220, Balance: 30, Progress: 88.0 },

  // --- FDR-BHN-09: TN-634 (Bhanwariya) ---
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-09", Activity: "LT Line (km)", Target: 6.2, Completed: 4.8, Balance: 1.4, Progress: 77.42 },
  { Package_ID: "PKG-634", Feeder_ID: "FDR-BHN-09", Activity: "DTR Installation (Nos)", Target: 4, Completed: 2, Balance: 2, Progress: 50.0 },

  // --- FDR-BHN-09: TN-691 (Santosh Electricals) ---
  { Package_ID: "PKG-691", Feeder_ID: "FDR-BHN-09", Activity: "11kV Line (km)", Target: 11.0, Completed: 9.5, Balance: 1.5, Progress: 86.36 },

  // --- FDR-RAM-01: TN-690 (Star Rising) ---
  { Package_ID: "PKG-690", Feeder_ID: "FDR-RAM-01", Activity: "DTR Installation (Nos)", Target: 5, Completed: 2, Balance: 3, Progress: 40.0 },
  { Package_ID: "PKG-690", Feeder_ID: "FDR-RAM-01", Activity: "Poles Pitted (Nos)", Target: 140, Completed: 80, Balance: 60, Progress: 57.14 },

  // --- FDR-RAM-01: TN-683 (ICS) ---
  { Package_ID: "PKG-683", Feeder_ID: "FDR-RAM-01", Activity: "Household Conn (Nos)", Target: 105, Completed: 95, Balance: 10, Progress: 90.48 },

  // --- FDR-RAM-02: TN-634 (Bhanwariya) ---
  { Package_ID: "PKG-634", Feeder_ID: "FDR-RAM-02", Activity: "11kV Line (km)", Target: 18.0, Completed: 17.5, Balance: 0.5, Progress: 97.22 },
  { Package_ID: "PKG-634", Feeder_ID: "FDR-RAM-02", Activity: "LT Line (km)", Target: 12.0, Completed: 11.5, Balance: 0.5, Progress: 95.83 },

  // --- FDR-RAM-02: TN-770 (K3 Construction) ---
  { Package_ID: "PKG-770", Feeder_ID: "FDR-RAM-02", Activity: "Poles Pitted (Nos)", Target: 300, Completed: 290, Balance: 10, Progress: 96.67 },

  // --- FDR-AHO-01: TN-771 (Bhanwariya) ---
  { Package_ID: "PKG-771", Feeder_ID: "FDR-AHO-01", Activity: "11kV Line (km)", Target: 9.6, Completed: 8.0, Balance: 1.6, Progress: 83.33 },
  { Package_ID: "PKG-771", Feeder_ID: "FDR-AHO-01", Activity: "DTR Installation (Nos)", Target: 6, Completed: 4, Balance: 2, Progress: 66.67 },

  // --- FDR-AHO-01: TN-758 (Hind Construction) ---
  { Package_ID: "PKG-758", Feeder_ID: "FDR-AHO-01", Activity: "Household Conn (Nos)", Target: 180, Completed: 140, Balance: 40, Progress: 77.78 },

  // --- FDR-JAL-03: TN-634 (Bhanwariya) ---
  { Package_ID: "PKG-634", Feeder_ID: "FDR-JAL-03", Activity: "LT Line (km)", Target: 10.5, Completed: 9.8, Balance: 0.7, Progress: 93.33 },

  // --- FDR-JAL-03: TN-672 (Santosh Electricals) ---
  { Package_ID: "PKG-672", Feeder_ID: "FDR-JAL-03", Activity: "Poles Pitted (Nos)", Target: 150, Completed: 110, Balance: 40, Progress: 73.33 },

  // --- FDR-SNC-02: TN-634 (Bhanwariya) ---
  { Package_ID: "PKG-634", Feeder_ID: "FDR-SNC-02", Activity: "11kV Line (km)", Target: 22.0, Completed: 19.5, Balance: 2.5, Progress: 88.64 },
  { Package_ID: "PKG-634", Feeder_ID: "FDR-SNC-02", Activity: "LT Line (km)", Target: 14.0, Completed: 11.2, Balance: 2.8, Progress: 80.0 },

  // --- FDR-SNC-02: TN-691 (Santosh) ---
  { Package_ID: "PKG-691", Feeder_ID: "FDR-SNC-02", Activity: "DTR Installation (Nos)", Target: 12, Completed: 5, Balance: 7, Progress: 41.67 },

  // --- FDR-SNC-02: TN-758 (Hind Construction) ---
  { Package_ID: "PKG-758", Feeder_ID: "FDR-SNC-02", Activity: "Household Conn (Nos)", Target: 320, Completed: 290, Balance: 30, Progress: 90.63 },

  // --- FDR-SNC-06: TN-771 (Bhanwariya) ---
  { Package_ID: "PKG-771", Feeder_ID: "FDR-SNC-06", Activity: "AB Cable Laying (km)", Target: 12.0, Completed: 10.5, Balance: 1.5, Progress: 87.5 },

  // --- FDR-RNW-01: TN-634 (Bhanwariya) ---
  { Package_ID: "PKG-634", Feeder_ID: "FDR-RNW-01", Activity: "11kV Line (km)", Target: 16.2, Completed: 15.0, Balance: 1.2, Progress: 92.59 },

  // --- FDR-RNW-01: TN-770 (K3) ---
  { Package_ID: "PKG-770", Feeder_ID: "FDR-RNW-01", Activity: "DTR Installation (Nos)", Target: 8, Completed: 6, Balance: 2, Progress: 75.0 },

  // --- FDR-RNW-01: TN-683 (ICS) ---
  { Package_ID: "PKG-683", Feeder_ID: "FDR-RNW-01", Activity: "Household Conn (Nos)", Target: 195, Completed: 195, Balance: 0, Progress: 100.0 }
];

export const DOCUMENTS: DocumentRow[] = [
  { Package_ID: "PKG-634", Document_Type: "DPR", Document_Link: "https://docs.google.com/viewer?url=https://jdvvnl.org/rdss/TN-634_DPR.pdf" },
  { Package_ID: "PKG-634", Document_Type: "BOQ", Document_Link: "https://docs.google.com/viewer?url=https://jdvvnl.org/rdss/TN-634_BOQ.pdf" },
  { Package_ID: "PKG-634", Document_Type: "LOA", Document_Link: "https://docs.google.com/viewer?url=https://jdvvnl.org/rdss/TN-634_LOA.pdf" },
  { Package_ID: "PKG-634", Document_Type: "Drawings", Document_Link: "https://docs.google.com/viewer?url=https://jdvvnl.org/rdss/Standard_Electrical_Drawings.pdf" },
  { Package_ID: "PKG-634", Document_Type: "Inspection Reports", Document_Link: "https://docs.google.com/viewer?url=https://jdvvnl.org/rdss/Inspection_Report_Bhinmal.pdf" },

  { Package_ID: "PKG-771", Document_Type: "DPR", Document_Link: "https://docs.google.com/viewer?url=https://jdvvnl.org/rdss/TN-771_DPR.pdf" },
  { Package_ID: "PKG-771", Document_Type: "BOQ", Document_Link: "https://docs.google.com/viewer?url=https://jdvvnl.org/rdss/TN-771_BOQ.pdf" },
  { Package_ID: "PKG-771", Document_Type: "LOA", Document_Link: "https://docs.google.com/viewer?url=https://jdvvnl.org/rdss/TN-771_LOA.pdf" },

  { Package_ID: "PKG-690", Document_Type: "DPR", Document_Link: "https://docs.google.com/viewer?url=https://jdvvnl.org/rdss/TN-690_DPR.pdf" },
  { Package_ID: "PKG-690", Document_Type: "LOA", Document_Link: "https://docs.google.com/viewer?url=https://jdvvnl.org/rdss/TN-690_LOA.pdf" }
];

export const PHOTOS: PhotoRow[] = [
  {
    Feeder_ID: "FDR-BHN-01",
    Photo_Type: "Before Work",
    Photo_URL: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=400",
    Caption: "Pre-work evaluation showing sagging 11kV line near Bagawas village boundary."
  },
  {
    Feeder_ID: "FDR-BHN-01",
    Photo_Type: "During Work",
    Photo_URL: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=400",
    Caption: "Installation of 9 meter PSC poles and conductor stringing in progress by Bhanwariya crew."
  },
  {
    Feeder_ID: "FDR-BHN-01",
    Photo_Type: "After Work",
    Photo_URL: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=400",
    Caption: "Finished works displaying neat AB cable alignments and secure DTR fencing."
  },

  {
    Feeder_ID: "FDR-BHN-02",
    Photo_Type: "Before Work",
    Photo_URL: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=400",
    Caption: "Damaged LT distribution box before replacement near PHED motor shed."
  },
  {
    Feeder_ID: "FDR-BHN-02",
    Photo_Type: "After Work",
    Photo_URL: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=400",
    Caption: "New weatherproof feeder pillars installed under Loss Reduction TN-634."
  }
];
