import { transportModes } from '@/data/modes';
import type { Scenario, Scores, StrengthBreakdown, TransportMode } from '@/types/game';

const modeTransitDays: Record<TransportMode, number> = {
  ocean: 28,
  air: 3,
  road: 7,
  rail: 12,
  drayage: 2
};

export function calculateScenarioOutcome(scenario: Scenario, selectedMode: TransportMode) {
  const selectedProfile = transportModes.find((m) => m.mode === selectedMode)!;
  const isCorrect = selectedMode === scenario.recommendedMode;

  const urgencyBias = scenario.customerPriority === 'speed' ? 12 : scenario.customerPriority === 'cost' ? -8 : 0;
  const budgetBias = scenario.budgetSensitivity === 'high' ? -10 : scenario.budgetSensitivity === 'low' ? 6 : 0;

  const costImpact = Math.max(5, 100 - selectedProfile.costProfile + budgetBias);
  const efficiency = Math.max(5, 100 - modeTransitDays[selectedMode] * 3 + urgencyBias);
  const risk = Math.max(10, selectedProfile.riskProfile + (scenario.constraints.length > 1 ? 8 : 0));
  const satisfaction = Math.max(5, Math.round((efficiency + costImpact + (100 - risk)) / 3 + (isCorrect ? 8 : -10)));

  return {
    isCorrect,
    costImpact,
    efficiency,
    risk,
    satisfaction,
    transitDays: modeTransitDays[selectedMode],
    recommendation: scenario.recommendedMode
  };
}

export function feedbackForDecision(scenario: Scenario, selectedMode: TransportMode) {
  const result = calculateScenarioOutcome(scenario, selectedMode);
  if (result.isCorrect) {
    return `Great call. ${selectedMode.toUpperCase()} best matches this lane and customer need.`;
  }

  return `This choice creates avoidable trade-offs. ${scenario.recommendedMode.toUpperCase()} is stronger due to better alignment with ${scenario.customerPriority} priority and current constraints.`;
}

export function mergeScores(current: Scores, delta: Partial<Scores>): Scores {
  return {
    cost: Math.max(0, Math.min(100, current.cost + (delta.cost ?? 0))),
    efficiency: Math.max(0, Math.min(100, current.efficiency + (delta.efficiency ?? 0))),
    risk: Math.max(0, Math.min(100, current.risk + (delta.risk ?? 0))),
    satisfaction: Math.max(0, Math.min(100, current.satisfaction + (delta.satisfaction ?? 0))),
    xp: Math.max(0, current.xp + (delta.xp ?? 0))
  };
}

export function deriveStrengths(scores: Scores): StrengthBreakdown {
  return {
    modeAccuracy: Math.round((scores.efficiency + scores.satisfaction) / 2),
    costDecisions: scores.cost,
    riskManagement: Math.max(0, 100 - scores.risk),
    customerAlignment: scores.satisfaction
  };
}
