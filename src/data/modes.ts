import type { TransportMode } from '@/types/game';

export const transportModes: Array<{
  mode: TransportMode;
  title: string;
  strengths: string[];
  weaknesses: string[];
  bestUseCases: string[];
  costProfile: number;
  riskProfile: number;
}> = [
  {
    mode: 'ocean',
    title: 'Ocean',
    strengths: ['Lowest cost per unit', 'Ideal for high volume', 'Strong global coverage'],
    weaknesses: ['Slow transit', 'Port congestion sensitivity', 'Weather disruptions'],
    bestUseCases: ['Bulk commodities', 'Retail replenishment', 'Non-urgent imports'],
    costProfile: 20,
    riskProfile: 55
  },
  {
    mode: 'air',
    title: 'Air',
    strengths: ['Fastest global transit', 'High reliability', 'Excellent for urgent shipments'],
    weaknesses: ['Highest cost', 'Capacity constraints', 'Higher carbon impact'],
    bestUseCases: ['Critical spare parts', 'Pharma & perishables', 'Launch inventory'],
    costProfile: 90,
    riskProfile: 30
  },
  {
    mode: 'road',
    title: 'Road',
    strengths: ['Flexible routing', 'Door-to-door service', 'Strong regional coverage'],
    weaknesses: ['Traffic delays', 'Driver availability', 'Fuel volatility'],
    bestUseCases: ['Regional distribution', 'Last-mile deliveries', 'Time-sensitive domestic freight'],
    costProfile: 60,
    riskProfile: 45
  },
  {
    mode: 'rail',
    title: 'Rail',
    strengths: ['Cost efficient for long haul land', 'Stable transit windows', 'Lower emissions'],
    weaknesses: ['Terminal dependencies', 'Less route flexibility', 'Intermodal complexity'],
    bestUseCases: ['Heavy industrial goods', 'Long distance inland lanes', 'Container inland moves'],
    costProfile: 40,
    riskProfile: 40
  },
  {
    mode: 'drayage',
    title: 'Drayage',
    strengths: ['Critical port/rail transfer', 'Fast short-haul execution', 'Enables intermodal continuity'],
    weaknesses: ['Local congestion exposure', 'Chassis availability risk', 'Appointment bottlenecks'],
    bestUseCases: ['Port to warehouse', 'Rail ramp to DC', 'Container repositioning'],
    costProfile: 50,
    riskProfile: 50
  }
];
