import { useMemo, useState } from 'react';
import { scenarios } from '@/data/scenarios';
import type { TransportMode } from '@/types/game';
import { calculateScenarioOutcome, feedbackForDecision } from '@/utils/scoring';
import { useGameStore } from '@/store/gameStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

const modes: TransportMode[] = ['ocean', 'air', 'road', 'rail', 'drayage'];

export function ScenarioEngine() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<TransportMode>('ocean');
  const [feedback, setFeedback] = useState('');
  const scenario = scenarios[index];

  const updateScores = useGameStore((s) => s.updateScores);
  const completeModule = useGameStore((s) => s.completeModule);

  const result = useMemo(() => calculateScenarioOutcome(scenario, choice), [scenario, choice]);

  const submitDecision = () => {
    const message = feedbackForDecision(scenario, choice);
    setFeedback(`${message} Transit ${result.transitDays} days, cost index ${result.costImpact}, risk ${result.risk}.`);
    updateScores({
      cost: Math.round((result.costImpact - 50) / 10),
      efficiency: Math.round((result.efficiency - 50) / 10),
      risk: Math.round((result.risk - 50) / 10),
      satisfaction: Math.round((result.satisfaction - 50) / 10),
      xp: result.isCorrect ? 120 : 55
    });

    if (index === scenarios.length - 1) {
      completeModule('scenario');
    }
  };

  return (
    <Card className="space-y-4">
      <h2 className="text-2xl font-bold text-trustNavy dark:text-paperOffWhite">Interactive Scenario Engine</h2>
      <p className="text-sm font-medium">{scenario.title}</p>
      <p className="text-sm">{scenario.origin} → {scenario.destination} · {scenario.cargoType} · {scenario.weight}kg / {scenario.volume}m³</p>
      <p className="text-sm">Priority: {scenario.customerPriority} | Budget: {scenario.budgetSensitivity}</p>
      <p className="text-sm">Constraints: {scenario.constraints.join(', ')}</p>
      <select value={choice} onChange={(e) => setChoice(e.target.value as TransportMode)} className="rounded-xl px-3 py-2 border border-altitudeWhite bg-white">
        {modes.map((m) => <option key={m} value={m}>{m.toUpperCase()}</option>)}
      </select>
      <div className="flex gap-3">
        <Button onClick={submitDecision}>Submit Decision</Button>
        <Button
          variant="secondary"
          onClick={() => {
            setFeedback('');
            setIndex((v) => Math.min(scenarios.length - 1, v + 1));
          }}
        >
          Next Scenario
        </Button>
      </div>
      {feedback && <p className="text-sm bg-aquaBreeze/50 text-aquaBreezeNight rounded-xl p-3">{feedback}</p>}
    </Card>
  );
}
