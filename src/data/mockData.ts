// Mock emissions data
export const mockEmissions = [
  { month: 'Jan', emissions: 2100 },
  { month: 'Feb', emissions: 1950 },
  { month: 'Mar', emissions: 2300 },
  { month: 'Apr', emissions: 2000 },
  { month: 'May', emissions: 1800 },
  { month: 'Jun', emissions: 1600 }
];

// Mock conversion factors based on GHG Protocol 2023
export const mockFactors = [
  {
    id: '1',
    level1: 'Transport',
    level2: 'Road',
    level3: 'Passenger Cars',
    level4: 'Petrol',
    unit: 'liters',
    factor: 2.09747,
    description: 'Petrol (average biofuel blend)'
  },
  {
    id: '2',
    level1: 'Transport',
    level2: 'Road',
    level3: 'Passenger Cars',
    level4: 'Diesel',
    unit: 'liters',
    factor: 2.70553,
    description: 'Diesel (average biofuel blend)'
  },
  {
    id: '3',
    level1: 'Energy',
    level2: 'Electricity',
    level3: 'Grid Supply',
    unit: 'kWh',
    factor: 0.23314,
    description: 'Grid Electricity (UK)'
  },
  {
    id: '4',
    level1: 'Energy',
    level2: 'Natural Gas',
    level3: 'Commercial',
    unit: 'm³',
    factor: 2.02266,
    description: 'Natural Gas Combustion'
  },
  {
    id: '5',
    level1: 'Waste',
    level2: 'Disposal',
    level3: 'Landfill',
    unit: 'kg',
    factor: 0.58,
    description: 'Mixed Municipal Waste'
  }
];