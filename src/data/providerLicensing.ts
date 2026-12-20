/**
 * Provider Licensing Data
 * Contains renewal dates for each provider by state
 * Source: Provider Compliance Dashboard spreadsheet
 * Last Updated: 12/20/2026
 */

import { STATE_NAME_TO_ID } from './licenseCosts';

// States where we currently operate - update this list as needed
export const ACTIVE_STATES = new Set([
  'AZ', 'CA', 'CO', 'FL', 'ID', 'IL', 'IN', 'IA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MT', 'NE', 'NV', 'NJ', 'NM', 'NY', 'NC',
  'ND', 'OH', 'OR', 'PA', 'SD', 'TX', 'UT', 'VT', 'VA', 'WA',
  'WI', 'WY'
]);

export interface ProviderInfo {
  name: string;
  services: string[]; // TRT, HRT, GLP, Async
  type: 'MD' | 'NP'; // Provider type for cost calculation
}

export interface ProviderRenewal {
  provider: string;
  state: string;
  stateId: string;
  renewalDate: Date | null;
  dateString: string;
  isPending: boolean;
  services: string[];
  providerType: 'MD' | 'NP';
}

// Provider info - mapping provider names to their services and type
export const PROVIDERS: ProviderInfo[] = [
  { name: 'Doron', services: ['TRT', 'GLP'], type: 'MD' },
  { name: 'Tzvi Doron', services: ['TRT', 'HRT', 'GLP'], type: 'MD' },
  { name: 'Lindsay', services: ['TRT', 'GLP', 'HRT'], type: 'NP' },
  { name: 'Bill C', services: ['TRT', 'HRT'], type: 'MD' },
  { name: 'Terray', services: ['TRT', 'HRT', 'GLP'], type: 'NP' },
  { name: 'Summer', services: ['TRT', 'GLP', 'HRT'], type: 'NP' },
  { name: 'Victor C', services: ['TRT'], type: 'MD' },
  { name: 'Tim M', services: ['TRT', 'GLP', 'HRT'], type: 'MD' },
  { name: 'Bryana', services: ['TRT', 'GLP', 'HRT'], type: 'NP' },
  { name: 'Priya', services: ['TRT', 'GLP', 'HRT'], type: 'NP' },
  { name: 'Vivien', services: ['HRT', 'TRT'], type: 'NP' },
  { name: 'Liz', services: ['HRT', 'TRT'], type: 'NP' },
  { name: 'Bryce', services: ['TRT', 'HRT'], type: 'MD' },
  { name: 'Catherine', services: ['TRT', 'HRT'], type: 'NP' },
  { name: 'Alexis Foster-Horton', services: ['TRT', 'HRT'], type: 'NP' },
  { name: 'Megan Ryan-Riffle', services: ['TRT', 'HRT'], type: 'NP' },
  { name: 'Ashley Grout', services: ['HRT', 'TRT'], type: 'NP' },
  { name: 'Danielle B', services: ['TRT', 'HRT'], type: 'NP' },
  { name: 'Rachel Razi', services: ['HRT', 'TRT'], type: 'NP' },
  { name: 'Michele Foster', services: ['HRT', 'TRT'], type: 'NP' },
  { name: 'DeAnna Maher', services: ['TRT', 'HRT'], type: 'NP' },
  { name: 'Ashley Escoe', services: ['TRT', 'HRT'], type: 'NP' },
  { name: 'Emmanuel Oluwaseyi Sonaike', services: ['TRT'], type: 'MD' },
  { name: 'Naureen Majid Adam', services: ['TRT'], type: 'NP' },
  { name: 'Nicole Tahira Perrotte', services: ['TRT'], type: 'NP' },
];

// Raw licensing data by state and provider
// Format: { [stateName]: { [providerName]: dateString } }
export const RAW_LICENSING_DATA: Record<string, Record<string, string>> = {
  'Alabama': { 'Doron': '12/31/2027' },
  'Alaska': { 'Doron': 'pending', 'Tzvi Doron': '12/31/2026', 'Vivien': '11/30/2028', 'Nicole Tahira Perrotte': '11/30/2028 — not working with Fountain.' },
  'Arizona': { 'Doron': '11/27/2027', 'Lindsay': '4/30/2027', 'Bill C': '04/01/2030', 'Terray': '4/1/2029', 'Summer': '04/30/2027', 'Victor C': '4/1/2030', 'Tim M': '04/01/2030', 'Vivien': '11/30/2027', 'Liz': '4/30/2027', 'Megan Ryan-Riffle': '04/01/2030', 'Danielle B': '08/31/2027', 'Rachel Razi': '4/1/2028', 'Michele Foster': '04/30/2027', 'Ashley Escoe': '04/01/2030', 'Nicole Tahira Perrotte': '6/30/2027' },
  'Arkansas': { 'Doron': '11/30/28', 'Tzvi Doron': '12/31/28', 'Lindsay': '05/31/2028', 'Bryana': '6/30/2027', 'Vivien': '11/30/2027' },
  'California': { 'Doron': '1/31/2027', 'Tzvi Doron': '12/31/2028', 'Lindsay': '06/30/2028', 'Bill C': '4/30/2028', 'Terray': '9/30/2028', 'Victor C': '6/30/2028', 'Tim M': '6/30/2028', 'Bryana': '07/31/2027', 'Priya': '10/31/2028', 'Vivien': '12/31/2027', 'Bryce': '12/31/2027', 'Danielle B': '09/30/2027', 'DeAnna Maher': '06/30/2028', 'Naureen Majid Adam': '12/31/2027', 'Nicole Tahira Perrotte': '7/31/2027' },
  'Colorado': { 'Doron': '4/30/2027', 'Tzvi Doron': '4/30/2027', 'Lindsay': '09/30/2028', 'Bill C': '09/30/2028', 'Terray': '09/30/2027', 'Victor C': '9/30/2028', 'Tim M': '09/30/2027', 'Priya': '09/30/2028', 'Vivien': '09/30/2027', 'Bryce': '09/30/2027', 'Danielle B': '09/30/2027', 'Rachel Razi': '09/30/2028', 'Michele Foster': '9/30/2028', 'Emmanuel Oluwaseyi Sonaike': '09/30/2028 ASYNC ONLY', 'Nicole Tahira Perrotte': '9/30/2028' },
  'Connecticut': { 'Doron': '11/30/2027', 'Lindsay': '05/31/2027', 'Bill C': '03/31/2027', 'Victor C': '5/31/2027', 'Tim M': '05/31/2027', 'Vivien': '11/30/2027', 'Nicole Tahira Perrotte': '6/30/2027 — not working with Fountain.' },
  'DC': { 'Doron': '11/30/2027', 'Tzvi Doron': '12/31/2028', 'Lindsay': '05/31/2028', 'Bill C': '03/31/2028', 'Vivien': '11/30/2027', 'Alexis Foster-Horton': '12/31/2027' },
  'Delaware': { 'Doron': '03/31/2029', 'Tzvi Doron': '03/31/2027', 'Lindsay': '09/30/2027 ASYNC ONLY', 'Bill C': '09/30/2027 ASYNC ONLY', 'Terray': '09/30/2027 ASYNC ONLY', 'Victor C': '09/30/2027 ASYNC ONLY', 'Tim M': '09/30/2027 ASYNC ONLY', 'Vivien': '09/30/2027 ASYNC ONLY', 'Emmanuel Oluwaseyi Sonaike': '09/30/2027 ASYNC ONLY' },
  'Florida': { 'Doron': '1/31/2027', 'Tzvi Doron': '3/31/2028', 'Lindsay': '04/30/2027', 'Bill C': '4/30/2028', 'Terray': '4/30/2027', 'Summer': '4/30/2027', 'Victor C': '7/31/2028', 'Tim M': '04/30/2028', 'Priya': '04/30/2028', 'Vivien': '07/31/2028', 'Liz': '4/30/2028', 'Catherine': '4/30/2027', 'Alexis Foster-Horton': '04/30/2027', 'Megan Ryan-Riffle': '04/30/2027', 'Danielle B': '04/30/2027', 'Rachel Razi': '04/30/2028', 'Michele Foster': '4/30/2028', 'Ashley Escoe': '7/31/2028', 'Emmanuel Oluwaseyi Sonaike': '4/30/2027 ASYNC ONLY', 'Nicole Tahira Perrotte': '4/30/2028' },
  'Georgia': { 'Doron': '11/30/2028', 'Tzvi Doron': '12/31/2028', 'Lindsay': '1/31/2028 — not utilized by Fountain.', 'Summer': '01/31/2027 — not utilized by Fountain.' },
  'Hawaii': { 'Doron': 'pending', 'Lindsay': '06/30/27', 'Bill C': '06/30/2027 Pending PA', 'Terray': '06/30/2027', 'Vivien': '06/30/2027' },
  'Idaho': { 'Doron': '6/30/2027', 'Tzvi Doron': '12/27/2028 Pending CSR + PMP', 'Lindsay': '08/31/2027', 'Bill C': '08/31/2027', 'Terray': '08/31/2027', 'Bryana': '8/31/2027', 'Vivien': '8/31/2027, NO CSR+ PMP', 'Liz': '8/31/27', 'Danielle B': '08/22/2028', 'Naureen Majid Adam': '8/31/2027' },
  'Illinois': { 'Doron': '7/31/2029', 'Tzvi Doron': '7/31/2029', 'Lindsay': '5/31/2028', 'Bill C': '05/31/2028', 'Terray': '05/31/28', 'Summer': 'Pending Full APRN', 'Victor C': '05/31/2028', 'Tim M': '05/31/2028', 'Priya': '05/31/2028', 'Vivien': '05/31/2028', 'Liz': '05/31/2028' },
  'Indiana': { 'Doron': '10/31/2027', 'Tzvi Doron': '10/31/2027', 'Lindsay': '4/30/2027', 'Bill C': '7/31/2028', 'Terray': '09/30/2027', 'Victor C': '5/31/2027', 'Bryana': '06/30/2027', 'Priya': '10/31/2027', 'Vivien': '11/30/2027', 'Danielle B': '08/31/2027' },
  'Iowa': { 'Doron': '11/01/2027', 'Tzvi Doron': '12/01/2028', 'Lindsay': '04/30/2027', 'Bill C': '07/31/2028', 'Summer': '04/30/2027', 'Victor C': '5/31/2027', 'Tim M': '05/31/2028', 'Bryana': '6/30/2027', 'Vivien': '11/30/2027', 'Catherine': '01/28/2027', 'Nicole Tahira Perrotte': '6/30/2027' },
  'Kansas': { 'Doron': '07/31/2027', 'Lindsay': '05/31/2028', 'Bill C': '3/31/2028', 'Vivien': '11/30/2027', 'Megan Ryan-Riffle': '01/31/2028' },
  'Kentucky': { 'Doron': '2/28/2027', 'Tzvi Doron': '2/28/2027', 'Lindsay': '10/31/2027 ASYNC ONLY', 'Terray': '10/31/2027 ASYNC ONLY', 'Victor C': '10/31/2027 ASYNC ONLY', 'Priya': '10/31/2027 ASYNC ONLY', 'Vivien': '10/31/2027 ASYNC ONLY' },
  'Louisiana': { 'Doron': '11/30/2027', 'Tzvi Doron': '12/31/2027', 'Lindsay': '01/31/2027', 'Bill C': '01/31/2027', 'Terray': 'pending', 'Summer': '1/31/2027', 'Bryana': '01/31/2027', 'Vivien': '01/31/2029' },
  'Maine': { 'Doron': '11/30/2027', 'Tzvi Doron': '12/31/2028', 'Lindsay': '05/12/2027', 'Bill C': '03/27/2027', 'Victor C': '05/13/2027', 'Tim M': '05/24/2027', 'Vivien': '11/29/2028', 'Ashley Grout': '04/22/2027' },
  'Maryland': { 'Doron': '9/30/2027', 'Tzvi Doron': '9/30/2028', 'Lindsay': '05/28/2028', 'Bill C': '03/28/2028', 'Terray': 'pending', 'Summer': '12/28/2028', 'Tim M': '5/28/2028', 'Vivien': '11/28/2027', 'Catherine': '01/28/2027' },
  'Massachusetts': { 'Doron': '11/27/2027', 'Lindsay': '05/12/2028', 'Bill C': '3/27/2028', 'Terray': 'pending', 'Tim M': '5/24/2028', 'Vivien': '11/29/2028', 'Megan Ryan-Riffle': '1/26/2028' },
  'Michigan': { 'Doron': '3/18/2027', 'Tzvi Doron': '1/29/2028', 'Lindsay': '03/28/2027', 'Bill C': '09/08/2027', 'Terray': 'pending', 'Summer': '06/03/2028', 'Victor C': '08/10/2028', 'Tim M': '10/30/2028', 'Bryana': '02/21/2027', 'Vivien': '01/22/2027', 'Alexis Foster-Horton': '02/17/2028', 'DeAnna Maher': '10/21/2028' },
  'Minnesota': { 'Doron': '11/30/2027', 'Tzvi Doron': '12/31/2027', 'Lindsay': '05/31/2028', 'Bill C': '03/31/2028', 'Terray': '08/31/2028', 'Victor C': 'pending', 'Bryana': '06/30/2027', 'Vivien': '11/30/2027', 'Megan Ryan-Riffle': '01/31/2028', 'Ashley Grout': '04/30/2027', 'Emmanuel Oluwaseyi Sonaike': '04/30/2028 ASYNC ONLY', 'Naureen Majid Adam': '11/30/2028' },
  'Mississippi': { 'Doron': '06/30/2027' },
  'Missouri': { 'Doron': '1/31/2027 ASYNC ONLY', 'Tzvi Doron': '1/31/2028 ASYNC ONLY', 'Bill C': '08/31/2027 PHYSICIAN ONLY', 'Terray': '9/30/2027 PHYSICIAN ONLY', 'Vivien': '11/30/2027 PHYSICIAN ONLY', 'Liz': '04/30/2027 PHYSICIAN ONLY' },
  'Montana': { 'Doron': '03/31/2027', 'Tzvi Doron': '03/31/2028', 'Lindsay': '12/31/2026', 'Bill C': '12/31/2026', 'Terray': '12/31/2026', 'Victor C': '12/31/2026', 'Tim M': '12/31/2028', 'Vivien': '12/31/2028', 'Ashley Grout': '12/31/2026', 'Emmanuel Oluwaseyi Sonaike': '12/31/2028 ASYNC ONLY' },
  'Nebraska': { 'Doron': '10/1/2028', 'Tzvi Doron': '10/1/2028', 'Lindsay': '10/31/2028', 'Bill C': '10/31/2028', 'Summer': '10/31/2028', 'Victor C': '10/31/2028', 'Tim M': '10/31/2028', 'Bryana': '10/31/2028', 'Vivien': '10/31/2028', 'Rachel Razi': '10/31/2028' },
  'Nevada': { 'Doron': 'pending', 'Tzvi Doron': '12/31/2028', 'Lindsay': '05/12/2027', 'Bill C': '03/27/2028', 'Terray': '08/31/2027', 'Vivien': '5/29/2027', 'Catherine': '01/07/2027', 'Alexis Foster-Horton': '12/02/2027 pending CSR', 'Rachel Razi': '07/07/2028', 'Ashley Escoe': '1/11/2028', 'Nicole Tahira Perrotte': '06/22/2028 Pending DEA' },
  'New Hampshire': { 'Doron': '12/13/2027', 'Lindsay': '07/31/2028', 'Bill C': '3/31/2027', 'Tim M': '05/12/2028', 'Vivien': '11/30/2028' },
  'New Jersey': { 'Doron': '6/30/2027 — Needs NY DEA to see NJ patients', 'Tzvi Doron': '6/30/2027', 'Lindsay': '5/31/2028', 'Bill C': '05/31/2028', 'Terray': 'pending', 'Victor C': '5/31/2027', 'Tim M': 'pending', 'Priya': '05/31/2028', 'Vivien': '5/31/2028', 'Alexis Foster-Horton': 'pending' },
  'New Mexico': { 'Doron': 'pending', 'Tzvi Doron': '07/01/2028', 'Lindsay': '07/31/2028 Needs DEA', 'Bill C': '07/31/2028', 'Terray': '09/30/2027', 'Victor C': '07/31/2028', 'Tim M': '05/31/2028', 'Bryana': '06/30/2027 Needs DEA', 'Vivien': '11/30/2027', 'Ashley Grout': '04/20/2027', 'Nicole Tahira Perrotte': '6/30/2027 Needs CSR/DEA' },
  'New York': { 'Doron': '10/31/2027', 'Tzvi Doron': '11/30/2028', 'Lindsay': '04/30/2029', 'Bill C': '2/29/2028', 'Terray': '7/31/2028', 'Summer': '10/31/2028', 'Victor C': '4/30/2028', 'Tim M': '2/28/2029', 'Bryana': '5/31/2028', 'Priya': '03/31/2028', 'Vivien': '10/31/2027', 'Alexis Foster-Horton': '03/31/2028', 'Danielle B': '09/30/2028', 'Nicole Tahira Perrotte': '1/31/2029' },
  'North Carolina': { 'Doron': '11/27/2027', 'Tzvi Doron': '12/27/2027', 'Lindsay': '05/31/2027', 'Bill C': '03/31/2027', 'Terray': '08/31/2027', 'Summer': '12/31/2027', 'Victor C': '5/31/2027', 'Tim M': '05/31/2027', 'Priya': '09/30/2027', 'Vivien': '11/30/2027', 'Catherine': '01/31/2027', 'Ashley Grout': '04/30/2027', 'Rachel Razi': '07/31/2027' },
  'North Dakota': { 'Doron': 'pending', 'Lindsay': '12/31/2026', 'Bill C': '12/31/2026', 'Tim M': '12/31/2026', 'Vivien': '12/31/2027', 'Bryce': '12/31/2028' },
  'Ohio': { 'Doron': '1/28/2029', 'Tzvi Doron': '4/1/2027', 'Lindsay': '10/31/2027', 'Bill C': '10/31/2027', 'Terray': '10/31/27', 'Summer': '10/31/2027', 'Victor C': '10/31/2027', 'Priya': '10/31/2027', 'Vivien': '10/31/2027', 'Liz': '10/31/2027', 'Alexis Foster-Horton': '10/31/2027', 'Megan Ryan-Riffle': '10/31/2027', 'Rachel Razi': '10/31/2027', 'Emmanuel Oluwaseyi Sonaike': '10/31/2027 ASYNC ONLY' },
  'Oklahoma': { 'Doron': 'pending', 'Tzvi Doron': '06/30/2027', 'Lindsay': '05/31/2028', 'Bill C': '03/31/2028', 'Bryana': '06/30/2028', 'Vivien': '11/30/2028' },
  'Oregon': { 'Doron': 'pending', 'Tzvi Doron': '12/31/2027', 'Lindsay': '05/12/2028', 'Bill C': '03/26/2028', 'Terray': '8/31/2028', 'Victor C': '05/12/2028', 'Tim M': '05/24/2028', 'Vivien': '11/29/2027', 'Ashley Grout': '02/04/2028', 'Rachel Razi': '4/30/2028' },
  'Pennsylvania': { 'Doron': '12/31/2026', 'Tzvi Doron': '10/31/2028', 'Lindsay': '10/31/2027', 'Bill C': '10/31/2027', 'Terray': 'pending', 'Summer': '10/31/2027', 'Victor C': '10/31/2027', 'Tim M': '10/31/2027', 'Vivien': '4/30/2027' },
  'Rhode Island': { 'Doron': '6/30/2028', 'Tzvi Doron': '06/30/2028', 'Lindsay': '03/01/2028', 'Bill C': '03/01/2028', 'Summer': '03/01/2028', 'Priya': '03/01/2028', 'Vivien': '03/01/2028' },
  'South Carolina': { 'Doron': '6/30/27', 'Lindsay': '04/30/2028 PHYSICIAN ONLY' },
  'South Dakota': { 'Doron': '03/01/2027', 'Tzvi Doron': '03/01/2027', 'Lindsay': '05/12/2027', 'Bill C': '03/27/2027', 'Vivien': '11/29/2028' },
  'Tennessee': { 'Doron': '11/30/2027', 'Tzvi Doron': '12/31/2028', 'Lindsay': '05/31/2028 PHYSICIAN ONLY', 'Victor C': '5/31/2028 PHYSICIAN ONLY — Not utilizing with Fountain', 'Vivien': '11/30/2027 PHYSICIAN ONLY — no CSR + CPA; Not utilizing with Fountain', 'Michele Foster': '8/31/2028 — not working with Fountain.' },
  'Texas': { 'Doron': '2/28/2028', 'Tzvi Doron': '2/28/2028', 'Lindsay': '05/31/2028', 'Bill C': '3/31/2028', 'Terray': '8/31/2028', 'Summer': '12/31/2026', 'Victor C': '05/31/2028', 'Tim M': '05/31/2028', 'Bryana': '6/30/2027', 'Vivien': '11/30/2027', 'Megan Ryan-Riffle': '01/31/2028', 'Ashley Grout': '4/30/2027', 'Danielle B': '08/31/2027', 'Michele Foster': '08/31/2028', 'Emmanuel Oluwaseyi Sonaike': '04/30/2028 ASYNC ONLY — Pending TMB Delegation', 'Nicole Tahira Perrotte': '6/30/2027' },
  'Utah': { 'Doron': '1/31/28', 'Lindsay': '01/31/2028', 'Bill C': '01/31/2028', 'Terray': '01/31/2028', 'Priya': '01/31/2028', 'Vivien': '01/31/2028', 'Megan Ryan-Riffle': 'pending', 'Ashley Grout': '01/31/2028', 'Rachel Razi': '1/31/2028', 'Ashley Escoe': '1/31/2028', 'Emmanuel Oluwaseyi Sonaike': '01/31/2028 ASYNC ONLY', 'Nicole Tahira Perrotte': '1/31/2028' },
  'Vermont': { 'Doron': '11/30/2028', 'Tzvi Doron': '09/30/2028', 'Lindsay': '3/31/2027', 'Bill C': '03/31/2027', 'Tim M': '03/31/2027', 'Vivien': '3/31/2027', 'Bryce': '03/31/2027', 'Nicole Tahira Perrotte': '6/30/2027 Not utilizing with Fountain' },
  'Virginia': { 'Doron': '11/30/2028', 'Tzvi Doron': '12/31/2028', 'Lindsay': '05/31/2028', 'Bill C': '03/31/2028', 'Terray': '08/31/2028', 'Victor C': '05/31/2028', 'Bryana': '06/30/2029', 'Vivien': '11/30/2027', 'Catherine': '01/31/2027', 'Megan Ryan-Riffle': '1/31/2028' },
  'Washington': { 'Doron': '11/27/2027', 'Tzvi Doron': '12/27/2027', 'Lindsay': '5/12/2028', 'Bill C': '03/27/2027', 'Terray': '8/31/2028', 'Summer': '12/04/2028', 'Victor C': '5/13/2027', 'Tim M': '05/24/2027', 'Priya': '09/05/2028', 'Vivien': '11/29/2027', 'Megan Ryan-Riffle': '1/26/2028', 'Ashley Grout': '4/22/2028', 'Emmanuel Oluwaseyi Sonaike': '04/17/2027 ASYNC ONLY', 'Naureen Majid Adam': '11/18/2028', 'Nicole Tahira Perrotte': '6/22/2028' },
  'West Virginia': { 'Doron': '06/30/2027', 'Tzvi Doron': '06/30/2027', 'Lindsay': '06/30/2027', 'Bill C': '06/30/2027', 'Victor C': '06/30/2027 Pending DEA/PMP', 'Tim M': '06/30/2027', 'Vivien': '6/30/2027, NO RX AUTH', 'Ashley Grout': '06/30/2027' },
  'Wisconsin': { 'Doron': '10/31/2027', 'Tzvi Doron': '10/31/2027', 'Lindsay': '2/29/2028', 'Bill C': '2/29/2028', 'Terray': '02/29/2028', 'Victor C': '2/29/2028', 'Bryana': '02/29/2028', 'Liz': '02/29/2028', 'Ashley Grout': '02/29/2028' },
  'Wyoming': { 'Doron': '6/30/2027', 'Tzvi Doron': '06/30/2027', 'Lindsay': '12/31/2026', 'Bill C': '12/31/2028', 'Terray': '12/31/2026', 'Vivien': '12/31/2028', 'Ashley Grout': '12/31/2026' },
};

function parseDate(dateStr: string): Date | null {
  if (!dateStr || dateStr.toLowerCase() === 'pending' || dateStr.includes('pending')) {
    return null;
  }

  // Handle various date formats
  const cleaned = dateStr.replace(/\s+/g, '').trim();

  // Try parsing MM/DD/YYYY or M/D/YYYY
  const parts = cleaned.split('/');
  if (parts.length === 3) {
    let [month, day, year] = parts.map(p => parseInt(p, 10));

    // Handle 2-digit years
    if (year < 100) {
      year += 2000;
    }

    const date = new Date(year, month - 1, day);
    if (!isNaN(date.getTime())) {
      return date;
    }
  }

  // Fallback to Date.parse
  const parsed = new Date(dateStr);
  return isNaN(parsed.getTime()) ? null : parsed;
}

function getProviderInfo(name: string): ProviderInfo | undefined {
  return PROVIDERS.find(p => p.name === name);
}

export function getAllRenewals(): ProviderRenewal[] {
  const renewals: ProviderRenewal[] = [];

  for (const [stateName, providers] of Object.entries(RAW_LICENSING_DATA)) {
    const stateId = STATE_NAME_TO_ID[stateName] || stateName;

    // Only include states we operate in
    if (!ACTIVE_STATES.has(stateId)) continue;

    for (const [providerName, dateString] of Object.entries(providers)) {
      const providerInfo = getProviderInfo(providerName);
      const date = parseDate(dateString);
      const isPending = dateString.toLowerCase().includes('pending');

      renewals.push({
        provider: providerName,
        state: stateName,
        stateId,
        renewalDate: date,
        dateString,
        isPending,
        services: providerInfo?.services || [],
        providerType: providerInfo?.type || 'NP',
      });
    }
  }

  return renewals;
}

export function getUpcomingRenewals(days: number = 30): ProviderRenewal[] {
  const now = new Date();
  const cutoff = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);

  return getAllRenewals()
    .filter(r => r.renewalDate && r.renewalDate >= now && r.renewalDate <= cutoff)
    .sort((a, b) => (a.renewalDate?.getTime() || 0) - (b.renewalDate?.getTime() || 0));
}

export function getPendingRenewals(): ProviderRenewal[] {
  return getAllRenewals()
    .filter(r => r.isPending)
    .sort((a, b) => a.state.localeCompare(b.state) || a.provider.localeCompare(b.provider));
}

export function getRenewalsByProvider(): Record<string, ProviderRenewal[]> {
  const byProvider: Record<string, ProviderRenewal[]> = {};

  for (const renewal of getAllRenewals()) {
    if (!byProvider[renewal.provider]) {
      byProvider[renewal.provider] = [];
    }
    byProvider[renewal.provider].push(renewal);
  }

  return byProvider;
}

export function getRenewalsByState(): Record<string, ProviderRenewal[]> {
  const byState: Record<string, ProviderRenewal[]> = {};

  for (const renewal of getAllRenewals()) {
    if (!byState[renewal.state]) {
      byState[renewal.state] = [];
    }
    byState[renewal.state].push(renewal);
  }

  return byState;
}
