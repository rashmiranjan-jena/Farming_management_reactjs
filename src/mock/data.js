export const MOCK = {
  users: [
    { id: '1', name: 'Super Admin', email: 'admin@example.com', roles: ['Super Admin'] },
    { id: '2', name: 'Owner One', email: 'owner@example.com', roles: ['Farm Owner'] },
    { id: '3', name: 'Manager Mike', email: 'manager@example.com', roles: ['Manager'] },
    { id: '4', name: 'Dr. Vet', email: 'vet@example.com', roles: ['Veterinary Doctor'] },
    { id: '5', name: 'Worker Joe', email: 'worker@example.com', roles: ['Staff / Worker'] },
    { id: '6', name: 'Accountant Amy', email: 'acct@example.com', roles: ['Accountant'] },
  ],

  goats: {
    breeds: ['Boer', 'Saanen', 'Kiko'],
    purchases: [ { id: 'GP-001', date: '2025-12-01', count: 10, cost: 1200 } ],
    tags: [ { id: 'G-001', qr: 'QR-G-001' }, { id: 'G-002', qr: 'QR-G-002' } ],
    weights: [ { id: 'G-001', date: '2026-02-01', weight: 45 } ],
    healthRecords: [ { id: 'G-002', date: '2026-01-15', note: 'Treated for cough' } ],
    vaccinations: [ { id: 'VAC-001', name: 'Anthrax', due: '2026-03-01' } ],
    breeding: [ { id: 'B-001', doe: 'G-001', buck: 'G-010', date: '2025-11-10', result: 'Pregnant' } ],
    mortality: [ { id: 'M-001', idTag: 'G-009', date: '2026-01-01', reason: 'Unknown' } ],
    sales: [ { id: 'S-001', buyer: 'Local Market', date: '2026-01-20', amount: 300 } ],
  },

  poultry: {
    batches: [ { id: 'PB-001', flock: 'Layer A', count: 500, start: '2026-01-01' } ],
    arrivals: [ { id: 'PA-001', date: '2026-01-01', count: 500 } ],
    feedConsumption: [ { batch: 'PB-001', date: '2026-02-01', kg: 120 } ],
    eggs: [ { date: '2026-02-14', produced: 980 } ],
    mortality: [ { batch: 'PB-001', date: '2026-02-10', count: 5 } ],
    vaccinations: [ { id: 'PV-001', name: 'Newcastle', due: '2026-03-01' } ],
    dailyReports: [ { batch: 'PB-001', date: '2026-02-14', eggs: 980, feedKg: 120 } ],
  },

  cows: {
    breeds: ['Holstein', 'Jersey'],
    purchases: [ { id: 'CP-001', date: '2025-09-10', count: 5, cost: 5000 } ],
    sales: [ { id: 'CS-001', date: '2026-01-20', buyer: 'Dairy Co', amount: 2500 } ],
    milkYield: [ { cow: 'C-001', date: '2026-02-14', liters: 20 } ],
    lactation: [ { cow: 'C-001', start: '2025-11-01', expectedEnd: '2026-05-01' } ],
    heat: [ { cow: 'C-002', date: '2026-02-10' } ],
    calving: [ { cow: 'C-003', date: '2026-01-12', calf: 'CALF-001' } ],
    health: [ { cow: 'C-001', date: '2026-02-01', note: 'Hoof trim' } ],
  },

  feeding: {
    feedStock: [ { id: 'F-001', name: 'Feed A', qty: 1000, unit: 'kg' } ],
    consumption: [ { date: '2026-02-14', animal: 'PB-001', kg: 120 } ],
    calculations: [ { farm: 'Main', recommendedKgPerDay: 5 } ],
    purchases: [ { id: 'FP-001', date: '2026-01-10', qty: 500, cost: 800 } ],
    lowStockAlerts: [ { id: 'F-002', name: 'Feed B', qty: 5 } ],
  },

  health: {
    vaccinations: [ { id: 'HV-001', animal: 'G-001', date: '2025-12-01' } ],
    diseases: [ { id: 'D-001', name: 'Coccidiosis', notes: 'Watch flock PB-001' } ],
    treatments: [ { id: 'T-001', animal: 'G-002', medicine: 'Drug A', date: '2026-01-15' } ],
    doctorVisits: [ { id: 'DV-001', doctor: 'Dr. Vet', date: '2026-01-16', notes: 'Routine' } ],
    medicineStock: [ { id: 'MED-001', name: 'Vaccine X', qty: 20 } ],
    healthHistory: [ { animal: 'C-001', entries: [{ date: '2026-02-01', note: 'Treated' }] } ],
  },

  breeding: {
    heatCycles: [ { animal: 'C-002', start: '2026-02-01' } ],
    matings: [ { id: 'M-001', female: 'G-001', male: 'G-010', date: '2025-11-10' } ],
    pregnancies: [ { animal: 'G-001', confirmed: true, due: '2026-08-01' } ],
    deliveries: [ { animal: 'G-005', date: '2026-01-05', calves: 1 } ],
    newborns: [ { id: 'N-001', parent: 'G-005', date: '2026-01-05' } ],
    genetics: [ { animal: 'G-001', sire: 'G-SIRE-01' } ],
  },

  production: {
    dairy: { daily: [ { date: '2026-02-14', totalLiters: 420 } ], monthly: [ { month: '2026-01', liters: 12000 } ], quality: [ { date: '2026-02-14', fat: 3.8, snf: 8.5 } ] },
    poultry: { eggsDaily: [ { date: '2026-02-14', eggs: 980 } ], broken: [ { date: '2026-02-14', count: 5 } ] },
    goat: { weightTracking: [ { id: 'G-001', date: '2026-02-14', weight: 46 } ] },
  },

  inventory: {
    feed: [ { id: 'I-F-001', name: 'Feed A', qty: 1000 } ],
    medicine: [ { id: 'I-M-001', name: 'Vaccine X', qty: 20 } ],
    equipment: [ { id: 'I-E-001', name: 'Milking Machine', qty: 1 } ],
    tools: [ { id: 'I-T-001', name: 'Shovel', qty: 10 } ],
    purchaseOrders: [ { id: 'PO-001', supplier: 'Supplier A', date: '2026-01-10' } ],
    suppliers: [ { id: 'SUP-001', name: 'Supplier A', contact: '012345' } ],
    stockLogs: [ { id: 'LOG-001', item: 'Feed A', change: -200, date: '2026-02-10' } ],
  },

  sales: {
    milkSales: [ { id: 'MS-001', date: '2026-02-14', liters: 200, amount: 300 } ],
    eggSales: [ { id: 'ES-001', date: '2026-02-14', count: 900, amount: 150 } ],
    animalSales: [ { id: 'AS-001', date: '2026-01-20', animal: 'G-010', amount: 200 } ],
    customers: [ { id: 'CUST-001', name: 'Dairy Co', contact: 'contact@dairy' } ],
    invoices: [ { id: 'INV-001', date: '2026-02-14', total: 450 } ],
  },

  expenses: {
    feed: [ { id: 'E-F-001', date: '2026-01-10', amount: 800 } ],
    medicine: [ { id: 'E-M-001', date: '2026-01-15', amount: 200 } ],
    salary: [ { id: 'E-S-001', month: '2026-01', amount: 1200 } ],
    utilities: [ { id: 'E-U-001', date: '2026-01-20', amount: 150 } ],
  },

  accounting: {
    profitLoss: [ { period: '2026-01', profit: 2000 } ],
    balanceSheet: [ { date: '2026-02-01', assets: 50000, liabilities: 20000 } ],
    cashbook: [ { date: '2026-02-14', in: 500, out: 200 } ],
  },

  reports: {
    productionReports: [],
    healthReports: [],
    mortalityReports: [],
  },

  tasks: {
    assignments: [ { id: 'T-001', title: 'Feed Layer A', assignee: 'Worker Joe', date: '2026-02-14' } ],
    attendance: [ { staffId: 'S-001', date: '2026-02-14', status: 'Present' } ],
    shifts: [ { id: 'SHIFT-1', name: 'Morning', start: '06:00', end: '14:00' } ],
    salaries: [ { staffId: 'S-001', month: '2026-01', amount: 300 } ],
  }
}

export default MOCK
