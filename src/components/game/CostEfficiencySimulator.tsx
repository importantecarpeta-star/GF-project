import { useMemo, useState } from 'react';
import { transportModes } from '@/data/modes';
import { Card } from '@/components/ui/Card';

const sliderConfig = [
  { label: 'Budget Priority', key: 'budget' },
  { label: 'Speed Priority', key: 'speed' },
  { label: 'Risk Tolerance', key: 'risk' }
] as const;

export function CostEfficiencySimulator() {
  const [budget, setBudget] = useState(50);
  const [speed, setSpeed] = useState(50);
  const [risk, setRisk] = useState(50);

  const recommendation = useMemo(() => {
    const scored = transportModes.map((mode) => {
      const score =
        100 - Math.abs(mode.costProfile - budget) +
        (100 - Math.abs(100 - mode.costProfile - speed)) +
        (100 - Math.abs(100 - mode.riskProfile - risk));
      return { mode: mode.title, score, costProfile: mode.costProfile, riskProfile: mode.riskProfile };
    });
    return scored.sort((a, b) => b.score - a.score)[0];
  }, [budget, speed, risk]);

  const sliderValues = { budget, speed, risk };
  const sliderSetters = { budget: setBudget, speed: setSpeed, risk: setRisk };

  return (
    <Card className="space-y-4">
      <h2 className="text-2xl font-bold text-trustNavy dark:text-paperOffWhite">Cost vs Efficiency Simulator</h2>
      {sliderConfig.map(({ label, key }) => (
        <div key={label}>
          <label className="text-sm font-medium">
            {label}: {sliderValues[key]}
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={sliderValues[key]}
            onChange={(e) => sliderSetters[key](Number(e.target.value))}
            className="w-full accent-leanBlue"
          />
        </div>
      ))}
      <div className="rounded-xl bg-lavenderMist/40 p-4 text-lavenderMistNight">
        <p className="font-semibold">Recommended mode: {recommendation.mode}</p>
        <p className="text-sm">
          Trade-off: balances cost profile {recommendation.costProfile} with risk profile {recommendation.riskProfile} for current settings.
        </p>
      </div>
    </Card>
  );
}
