import { useState } from 'react';
import { personas } from '@/data/scenarios';
import type { TransportMode } from '@/types/game';
import { useGameStore } from '@/store/gameStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const modes: TransportMode[] = ['ocean', 'air', 'road', 'rail', 'drayage'];

export function CustomerDecisionLab() {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<TransportMode>('ocean');
  const [reason, setReason] = useState('');
  const [feedback, setFeedback] = useState('');

  const persona = personas[index];
  const updateScores = useGameStore((s) => s.updateScores);
  const completeModule = useGameStore((s) => s.completeModule);

  const submit = () => {
    const correct = mode === persona.idealMode;
    const qualityBonus = reason.length > 30 ? 20 : 5;
    setFeedback(
      correct
        ? `Strong customer alignment. ${persona.guidance}`
        : `Better alternative: ${persona.idealMode.toUpperCase()}. Impact: higher delays/cost-risk mismatch for this persona.`
    );
    updateScores({
      satisfaction: correct ? 8 : -4,
      efficiency: correct ? 5 : -3,
      cost: correct ? 4 : -3,
      risk: correct ? -4 : 4,
      xp: (correct ? 100 : 40) + qualityBonus
    });
    if (index === personas.length - 1) {
      completeModule('persona');
    }
  };

  return (
    <Card className="space-y-4">
      <h2 className="text-2xl font-bold text-trustNavy dark:text-paperOffWhite">Customer Needs Decision Lab</h2>
      <p className="font-semibold">{persona.persona}</p>
      <p className="text-sm">{persona.requirement}</p>
      <select value={mode} onChange={(e) => setMode(e.target.value as TransportMode)} className="rounded-xl px-3 py-2 border border-altitudeWhite bg-white">
        {modes.map((m) => <option key={m} value={m}>{m.toUpperCase()}</option>)}
      </select>
      <textarea
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Explain your strategy"
        className="w-full min-h-24 rounded-xl border border-altitudeWhite p-3"
      />
      <div className="flex gap-3">
        <Button onClick={submit}>Get AI Feedback</Button>
        <Button variant="secondary" onClick={() => setIndex((v) => Math.min(personas.length - 1, v + 1))}>Next Persona</Button>
      </div>
      {feedback && <p className="text-sm bg-sandstone/40 text-sandstoneNight rounded-xl p-3">{feedback}</p>}
    </Card>
  );
}
