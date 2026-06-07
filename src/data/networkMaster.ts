/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Division, Subdivision, GSS, Feeder } from '../types';

export const DIVISIONS: Division[] = [
  { Division_ID: "DIV-BHN", Division_Name: "Bhinmal" },
  { Division_ID: "DIV-JAL", Division_Name: "Jalore" },
  { Division_ID: "DIV-SAY", Division_Name: "Sayla" },
  { Division_ID: "DIV-SNC", Division_Name: "Sanchore" },
  { Division_ID: "DIV-RNW", Division_Name: "Raniwara" },
  { Division_ID: "DIV-NCP", Division_Name: "NCP Sanchore" }
];

export const SUBDIVISIONS: Subdivision[] = [
  // --- Bhinmal Division ---
  { Subdivision_ID: "SUB-BHN-01", Division_ID: "DIV-BHN", Subdivision_Name: "Bhinmal" },
  { Subdivision_ID: "SUB-BHN-02", Division_ID: "DIV-BHN", Subdivision_Name: "Ramseen" },
  { Subdivision_ID: "SUB-BHN-03", Division_ID: "DIV-BHN", Subdivision_Name: "Jaswantpura" },

  // --- Jalore Division ---
  { Subdivision_ID: "SUB-JAL-01", Division_ID: "DIV-JAL", Subdivision_Name: "Jalore" },
  { Subdivision_ID: "SUB-JAL-02", Division_ID: "DIV-JAL", Subdivision_Name: "Ahore" },
  { Subdivision_ID: "SUB-JAL-03", Division_ID: "DIV-JAL", Subdivision_Name: "Bagra" },
  { Subdivision_ID: "SUB-JAL-04", Division_ID: "DIV-JAL", Subdivision_Name: "Ummedpur" },

  // --- Sayla Division ---
  { Subdivision_ID: "SUB-SAY-01", Division_ID: "DIV-SAY", Subdivision_Name: "Sayla" },
  { Subdivision_ID: "SUB-SAY-02", Division_ID: "DIV-SAY", Subdivision_Name: "Jeewana" },
  { Subdivision_ID: "SUB-SAY-03", Division_ID: "DIV-SAY", Subdivision_Name: "Umedabad" },

  // --- Sanchore Division ---
  { Subdivision_ID: "SUB-SNC-01", Division_ID: "DIV-SNC", Subdivision_Name: "Sanchore" },
  { Subdivision_ID: "SUB-SNC-02", Division_ID: "DIV-SNC", Subdivision_Name: "Bhadrana" },
  { Subdivision_ID: "SUB-SNC-03", Division_ID: "DIV-SNC", Subdivision_Name: "Chitalwana" },

  // --- Raniwara Division ---
  { Subdivision_ID: "SUB-RNW-01", Division_ID: "DIV-RNW", Subdivision_Name: "Raniwara" },
  { Subdivision_ID: "SUB-RNW-02", Division_ID: "DIV-RNW", Subdivision_Name: "Dhumariya" },
  { Subdivision_ID: "SUB-RNW-03", Division_ID: "DIV-RNW", Subdivision_Name: "Sankad" },

  // --- NCP Sanchore Division ---
  { Subdivision_ID: "SUB-NCP-01", Division_ID: "DIV-NCP", Subdivision_Name: "NCP1" },
  { Subdivision_ID: "SUB-NCP-02", Division_ID: "DIV-NCP", Subdivision_Name: "NCP2" }
];

export const GSS_LIST: GSS[] = [
  // --- Bhinmal Subdivision ---
  { GSS_ID: "GSS-BHN-01", Subdivision_ID: "SUB-BHN-01", GSS_Name: "Arno Bagawas", Capacity: "6.3 MVA", Configuration: "2 X 3.15" },
  { GSS_ID: "GSS-BHN-02", Subdivision_ID: "SUB-BHN-01", GSS_Name: "Bhagal Sefta", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },
  { GSS_ID: "GSS-BHN-03", Subdivision_ID: "SUB-BHN-01", GSS_Name: "Bhinmal", Capacity: "10 MVA", Configuration: "2 X 5" },
  { GSS_ID: "GSS-BHN-04", Subdivision_ID: "SUB-BHN-01", GSS_Name: "CHARNIYA", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },
  { GSS_ID: "GSS-BHN-05", Subdivision_ID: "SUB-BHN-01", GSS_Name: "Dantiwas", Capacity: "6.3 MVA", Configuration: "2 X 3.15" },
  { GSS_ID: "GSS-BHN-06", Subdivision_ID: "SUB-BHN-01", GSS_Name: "Daspa", Capacity: "6.3 MVA", Configuration: "2 X 3.15" },
  { GSS_ID: "GSS-BHN-07", Subdivision_ID: "SUB-BHN-01", GSS_Name: "JOGAU", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },

  // --- Ramseen Subdivision ---
  { GSS_ID: "GSS-RAM-01", Subdivision_ID: "SUB-BHN-02", GSS_Name: "Bharudi", Capacity: "6.3 MVA", Configuration: "2 X 3.15" },
  { GSS_ID: "GSS-RAM-02", Subdivision_ID: "SUB-BHN-02", GSS_Name: "Chandana", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },
  { GSS_ID: "GSS-RAM-03", Subdivision_ID: "SUB-BHN-02", GSS_Name: "Dhansa", Capacity: "6.3 MVA", Configuration: "2 X 3.15" },
  { GSS_ID: "GSS-RAM-04", Subdivision_ID: "SUB-BHN-02", GSS_Name: "Jodwada", Capacity: "3.15 MVA", Configuration: "2 X 3.15" },
  { GSS_ID: "GSS-RAM-05", Subdivision_ID: "SUB-BHN-02", GSS_Name: "Modra", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },

  // --- Jaswantpura Subdivision ---
  { GSS_ID: "GSS-JAS-01", Subdivision_ID: "SUB-BHN-03", GSS_Name: "Chandur", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },
  { GSS_ID: "GSS-JAS-02", Subdivision_ID: "SUB-BHN-03", GSS_Name: "Doerda", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },
  { GSS_ID: "GSS-JAS-03", Subdivision_ID: "SUB-BHN-03", GSS_Name: "Jaswantpura", Capacity: "10 MVA", Configuration: "2 X 5" },
  { GSS_ID: "GSS-JAS-04", Subdivision_ID: "SUB-BHN-03", GSS_Name: "PANSERI", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },

  // --- Jalore Subdivision ---
  { GSS_ID: "GSS-JAL-01", Subdivision_ID: "SUB-JAL-01", GSS_Name: "Badenwari", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },
  { GSS_ID: "GSS-JAL-02", Subdivision_ID: "SUB-JAL-01", GSS_Name: "Jalore City", Capacity: "10 MVA", Configuration: "2 X 5" },
  { GSS_ID: "GSS-JAL-03", Subdivision_ID: "SUB-JAL-01", GSS_Name: "Leta", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },
  { GSS_ID: "GSS-JAL-04", Subdivision_ID: "SUB-JAL-01", GSS_Name: "Riico I & II Ph", Capacity: "10 MVA", Configuration: "2 X 5" },

  // --- Ahore Subdivision ---
  { GSS_ID: "GSS-AHO-01", Subdivision_ID: "SUB-JAL-02", GSS_Name: "Ahore", Capacity: "8.15 MVA", Configuration: "1 X 3.15 X 1 X 5" },
  { GSS_ID: "GSS-AHO-02", Subdivision_ID: "SUB-JAL-02", GSS_Name: "Bhadrajun", Capacity: "6.3 MVA", Configuration: "2 X 3.15" },

  // --- Sanchore Subdivision ---
  { GSS_ID: "GSS-SNC-01", Subdivision_ID: "SUB-SNC-01", GSS_Name: "Sanchore", Capacity: "10 MVA", Configuration: "2 X 5" },
  { GSS_ID: "GSS-SNC-02", Subdivision_ID: "SUB-SNC-01", GSS_Name: "Choti Virol", Capacity: "8.15 MVA", Configuration: "1 X 3.15 X 1 X 5" },
  { GSS_ID: "GSS-SNC-03", Subdivision_ID: "SUB-SNC-01", GSS_Name: "DHAMANA", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },

  // --- Chitalwana Subdivision ---
  { GSS_ID: "GSS-CHT-01", Subdivision_ID: "SUB-SNC-03", GSS_Name: "Chitalwana", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },
  { GSS_ID: "GSS-CHT-02", Subdivision_ID: "SUB-SNC-03", GSS_Name: "CHIMBDAWAS", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },
  { GSS_ID: "GSS-CHT-03", Subdivision_ID: "SUB-SNC-03", GSS_Name: "Halibaw", Capacity: "6.3 MVA", Configuration: "2 X 3.15" },

  // --- Raniwara Subdivision ---
  { GSS_ID: "GSS-RNW-01", Subdivision_ID: "SUB-RNW-01", GSS_Name: "Raniwara", Capacity: "11.3 MVA", Configuration: "2 X 3.15 X 1 X 5" },
  { GSS_ID: "GSS-RNW-02", Subdivision_ID: "SUB-RNW-01", GSS_Name: "Aakroad", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },
  { GSS_ID: "GSS-RNW-03", Subdivision_ID: "SUB-RNW-01", GSS_Name: "Badgaon", Capacity: "8.15 MVA", Configuration: "1 X 3.15 1X 5" },
  { GSS_ID: "GSS-RNW-04", Subdivision_ID: "SUB-RNW-01", GSS_Name: "Bamanwada", Capacity: "3.15 MVA", Configuration: "1 X 3.15" },

  // --- Sayla Subdivision ---
  { GSS_ID: "GSS-SAY-01", Subdivision_ID: "SUB-SAY-01", GSS_Name: "Sayla", Capacity: "10 MVA", Configuration: "2 X 5" },
  { GSS_ID: "GSS-SAY-02", Subdivision_ID: "SUB-SAY-02", GSS_Name: "Jeewana", Capacity: "8.15 MVA", Configuration: "1 X 3.15 1X 5" },
  { GSS_ID: "GSS-SAY-03", Subdivision_ID: "SUB-SAY-03", GSS_Name: "Umedabad GSS", Capacity: "8.15 MVA", Configuration: "1 X 3.15 1X 5" }
];

export const FEEDERS: Feeder[] = [
  // --- Arno Bagawas GSS Feeders ---
  { Feeder_ID: "FDR-BHN-01", GSS_ID: "GSS-BHN-01", Feeder_Name: "Bagawas" },
  { Feeder_ID: "FDR-BHN-02", GSS_ID: "GSS-BHN-01", Feeder_Name: "PHED-Arno Bagawas" },
  { Feeder_ID: "FDR-BHN-03", GSS_ID: "GSS-BHN-01", Feeder_Name: "Borli nadi" },
  { Feeder_ID: "FDR-BHN-04", GSS_ID: "GSS-BHN-01", Feeder_Name: "Opsingh ki Dhani" },
  { Feeder_ID: "FDR-BHN-05", GSS_ID: "GSS-BHN-01", Feeder_Name: "Arnu" },

  // --- Bhagal Sefta ---
  { Feeder_ID: "FDR-BHN-06", GSS_ID: "GSS-BHN-02", Feeder_Name: "Gala" },
  { Feeder_ID: "FDR-BHN-07", GSS_ID: "GSS-BHN-02", Feeder_Name: "Bhagalsepta CITY/Phed" },
  { Feeder_ID: "FDR-BHN-08", GSS_ID: "GSS-BHN-02", Feeder_Name: "Ledarmer ag" },

  // --- Bhinmal GSS ---
  { Feeder_ID: "FDR-BHN-09", GSS_ID: "GSS-BHN-03", Feeder_Name: "Krishimandi" },
  { Feeder_ID: "FDR-BHN-10", GSS_ID: "GSS-BHN-03", Feeder_Name: "City-I" },
  { Feeder_ID: "FDR-BHN-11", GSS_ID: "GSS-BHN-03", Feeder_Name: "Jaswantpura Road" },
  { Feeder_ID: "FDR-BHN-12", GSS_ID: "GSS-BHN-03", Feeder_Name: "Raniwada Road" },
  { Feeder_ID: "FDR-BHN-13", GSS_ID: "GSS-BHN-03", Feeder_Name: "RAMSEEN ROAD" },

  // --- CHARNIYA ---
  { Feeder_ID: "FDR-BHN-14", GSS_ID: "GSS-BHN-04", Feeder_Name: "PANTHALAE NADI" },
  { Feeder_ID: "FDR-BHN-15", GSS_ID: "GSS-BHN-04", Feeder_Name: "GOLDHARA DHORA" },
  { Feeder_ID: "FDR-BHN-16", GSS_ID: "GSS-BHN-04", Feeder_Name: "NEW NADI" },

  // --- Dantiwas ---
  { Feeder_ID: "FDR-BHN-17", GSS_ID: "GSS-BHN-05", Feeder_Name: "Kawakheda" },
  { Feeder_ID: "FDR-BHN-18", GSS_ID: "GSS-BHN-05", Feeder_Name: "Village-Dantiwas" },
  { Feeder_ID: "FDR-BHN-19", GSS_ID: "GSS-BHN-05", Feeder_Name: "Nagakidhani 1 -Dantiwas" },
  { Feeder_ID: "FDR-BHN-20", GSS_ID: "GSS-BHN-05", Feeder_Name: "Babakijaal-Dantiwas" },

  // --- JOGAU ---
  { Feeder_ID: "FDR-BHN-21", GSS_ID: "GSS-BHN-07", Feeder_Name: "JOGAU School" },
  { Feeder_ID: "FDR-BHN-22", GSS_ID: "GSS-BHN-07", Feeder_Name: "JOGAU MANDIR AG" },
  { Feeder_ID: "FDR-BHN-23", GSS_ID: "GSS-BHN-07", Feeder_Name: "PHED" },

  // --- Bharudi ---
  { Feeder_ID: "FDR-RAM-01", GSS_ID: "GSS-RAM-01", Feeder_Name: "PHED-Bharudi" },
  { Feeder_ID: "FDR-RAM-02", GSS_ID: "GSS-RAM-01", Feeder_Name: "Bharudi Village" },
  { Feeder_ID: "FDR-RAM-03", GSS_ID: "GSS-RAM-01", Feeder_Name: "Manthla kaba" },
  { Feeder_ID: "FDR-RAM-04", GSS_ID: "GSS-RAM-01", Feeder_Name: "Thoor" },

  // --- Chandana ---
  { Feeder_ID: "FDR-RAM-05", GSS_ID: "GSS-RAM-02", Feeder_Name: "Sikwara Ag." },
  { Feeder_ID: "FDR-RAM-06", GSS_ID: "GSS-RAM-02", Feeder_Name: "Chandana Village" },

  // --- Jaswantpura ---
  { Feeder_ID: "FDR-JAS-01", GSS_ID: "GSS-JAS-03", Feeder_Name: "PHED-Jaswantpura" },
  { Feeder_ID: "FDR-JAS-02", GSS_ID: "GSS-JAS-03", Feeder_Name: "Jaswantpura City" },
  { Feeder_ID: "FDR-JAS-03", GSS_ID: "GSS-JAS-03", Feeder_Name: "Sundamata-Jaswantpura" },

  // --- Ahore ---
  { Feeder_ID: "FDR-AHO-01", GSS_ID: "GSS-AHO-01", Feeder_Name: "Ahore PHED" },
  { Feeder_ID: "FDR-AHO-02", GSS_ID: "GSS-AHO-01", Feeder_Name: "Bhenswara Ag." },
  { Feeder_ID: "FDR-AHO-03", GSS_ID: "GSS-AHO-01", Feeder_Name: "Ahore City-1" },

  // --- Bhadrajun ---
  { Feeder_ID: "FDR-AHO-04", GSS_ID: "GSS-AHO-02", Feeder_Name: "Bhadrajun Dhani" },
  { Feeder_ID: "FDR-AHO-05", GSS_ID: "GSS-AHO-02", Feeder_Name: "Govindla PHED" },

  // --- Jalore City ---
  { Feeder_ID: "FDR-JAL-01", GSS_ID: "GSS-JAL-02", Feeder_Name: "FCI" },
  { Feeder_ID: "FDR-JAL-02", GSS_ID: "GSS-JAL-02", Feeder_Name: "SHIVAJI NAGAR" },
  { Feeder_ID: "FDR-JAL-03", GSS_ID: "GSS-JAL-02", Feeder_Name: "CITY" },

  // --- Sanchore ---
  { Feeder_ID: "FDR-SNC-01", GSS_ID: "GSS-SNC-01", Feeder_Name: "Joyti Nagar" },
  { Feeder_ID: "FDR-SNC-02", GSS_ID: "GSS-SNC-01", Feeder_Name: "Sanchore City/ HIYWAY" },
  { Feeder_ID: "FDR-SNC-03", GSS_ID: "GSS-SNC-01", Feeder_Name: "Ramesh Colony" },

  // --- Chitalwana ---
  { Feeder_ID: "FDR-SNC-04", GSS_ID: "GSS-CHT-01", Feeder_Name: "Charnim" },
  { Feeder_ID: "FDR-SNC-05", GSS_ID: "GSS-CHT-01", Feeder_Name: "Sewada" },

  // --- Halibaw ---
  { Feeder_ID: "FDR-SNC-06", GSS_ID: "GSS-CHT-03", Feeder_Name: "Halibaw Village" },
  { Feeder_ID: "FDR-SNC-07", GSS_ID: "GSS-CHT-03", Feeder_Name: "Sahu beniwalo ki dhani" },

  // --- Raniwara ---
  { Feeder_ID: "FDR-RNW-01", GSS_ID: "GSS-RNW-01", Feeder_Name: "Raniwada City" },
  { Feeder_ID: "FDR-RNW-02", GSS_ID: "GSS-RNW-01", Feeder_Name: "Golwara" },
  { Feeder_ID: "FDR-RNW-03", GSS_ID: "GSS-RNW-01", Feeder_Name: "Aampura Ag" }
];
