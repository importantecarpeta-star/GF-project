import Confetti from 'react-confetti';
import { useWindowSize } from '@/utils/useWindowSize';
import { useGameStore } from '@/store/gameStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function FinalAssessment() {
  const { width, height } = useWindowSize();
  const level = useGameStore((s) => s.level);
  const scores = useGameStore((s) => s.scores);
  const grantAchievement = useGameStore((s) => s.grantAchievement);
  const addLeaderboardEntry = useGameStore((s) => s.addLeaderboardEntry);

  const complete = scores.xp >= 500;

  return (
    <Card className="space-y-4">
      {complete && <Confetti width={width} height={height} recycle={false} numberOfPieces={280} />}
      <h2 className="text-2xl font-bold text-trustNavy dark:text-paperOffWhite">Final Assessment</h2>
      <p>Current level: {level} | XP: {scores.xp}</p>
      <p className="text-sm">Achieve 500+ XP to graduate. Earn badges for strategic strengths.</p>
      <div className="grid md:grid-cols-2 gap-3">
        <Button onClick={() => grantAchievement('Intermodal Master')}>Unlock Intermodal Master</Button>
        <Button onClick={() => grantAchievement('Cost Optimizer')}>Unlock Cost Optimizer</Button>
        <Button onClick={() => grantAchievement('Risk Controller')}>Unlock Risk Controller</Button>
        <Button onClick={() => grantAchievement('Customer Hero')}>Unlock Customer Hero</Button>
      </div>
      <Button variant="secondary" onClick={addLeaderboardEntry}>Save to Leaderboard</Button>
    </Card>
  );
}
