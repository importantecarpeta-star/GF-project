import type { PersonaChallenge, Scenario } from '@/types/game';

export const scenarios: Scenario[] = [
  {
    id: 's1',
    title: 'Consumer Electronics Peak Push',
    origin: 'Shanghai, China',
    destination: 'Los Angeles, USA',
    cargoType: 'Retail electronics',
    weight: 1200,
    volume: 8,
    customerPriority: 'speed',
    budgetSensitivity: 'medium',
    constraints: ['port congestion', 'holiday season'],
    recommendedMode: 'air'
  },
  {
    id: 's2',
    title: 'Industrial Parts Restock',
    origin: 'Hamburg, Germany',
    destination: 'Chicago, USA',
    cargoType: 'Machinery parts',
    weight: 5200,
    volume: 34,
    customerPriority: 'cost',
    budgetSensitivity: 'high',
    constraints: ['rail capacity shortage'],
    recommendedMode: 'ocean'
  },
  {
    id: 's3',
    title: 'Pharma Cold-Chain Sprint',
    origin: 'Basel, Switzerland',
    destination: 'São Paulo, Brazil',
    cargoType: 'Temperature-controlled medicine',
    weight: 320,
    volume: 2,
    customerPriority: 'speed',
    budgetSensitivity: 'low',
    constraints: ['temperature control', 'airport handling windows'],
    recommendedMode: 'air'
  }
];

export const personas: PersonaChallenge[] = [
  {
    id: 'p1',
    persona: 'Retailer with strict launch date',
    requirement: 'Product must be on shelves in 5 days.',
    idealMode: 'air',
    guidance: 'Speed outweighs cost. Use premium air with expedited customs support.'
  },
  {
    id: 'p2',
    persona: 'Manufacturer minimizing cost',
    requirement: 'Lower landed cost for predictable monthly replenishment.',
    idealMode: 'ocean',
    guidance: 'Ocean with planned buffer inventory provides best economics.'
  },
  {
    id: 'p3',
    persona: 'Agricultural exporter during peak season',
    requirement: 'Move high-volume cargo while avoiding inland bottlenecks.',
    idealMode: 'rail',
    guidance: 'Rail intermodal balances cost and throughput in peak periods.'
  }
];
