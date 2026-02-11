import { useState } from 'react';
import { transportModes } from '@/data/modes';
import { Card } from '@/components/ui/Card';

export function ModesLearning() {
  const [focus, setFocus] = useState(50);

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="text-2xl font-bold mb-3 text-trustNavy dark:text-paperOffWhite">Modes of Transportation</h2>
        <p className="mb-4 text-sm text-trustNavy/80 dark:text-paperOffWhite/80">
          Compare each mode by strengths, weaknesses, cost and risk profile.
        </p>
        <label className="text-sm font-medium text-trustNavy dark:text-paperOffWhite">Interactive comparison slider (Cost ↔ Resilience): {focus}</label>
        <input type="range" min={0} max={100} value={focus} onChange={(e) => setFocus(Number(e.target.value))} className="w-full mt-2 accent-leanBlue" />
      </Card>
      <div className="grid md:grid-cols-2 gap-4">
        {transportModes.map((mode) => (
          <Card key={mode.mode} className="space-y-2">
            <h3 className="text-xl font-semibold text-trustNavy dark:text-paperOffWhite">{mode.title}</h3>
            <p className="text-sm">Cost profile: {mode.costProfile} / Risk profile: {mode.riskProfile}</p>
            <p className="text-sm"><strong>Strengths:</strong> {mode.strengths.join(', ')}</p>
            <p className="text-sm"><strong>Weaknesses:</strong> {mode.weaknesses.join(', ')}</p>
            <p className="text-sm"><strong>Best uses:</strong> {mode.bestUseCases.join(', ')}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
