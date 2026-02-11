import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StrengthChart } from '@/components/charts/StrengthChart';
import { useGameStore } from '@/store/gameStore';

export function Dashboard() {
  const traineeName = useGameStore((s) => s.traineeName || 'Trainee');
  const level = useGameStore((s) => s.level);
  const scores = useGameStore((s) => s.scores);
  const strengths = useGameStore((s) => s.strengths);
  const achievements = useGameStore((s) => s.achievements);
  const leaderboard = useGameStore((s) => s.leaderboard);

  return (
    <div className="space-y-4">
      <Card>
        <h2 className="text-2xl font-bold text-trustNavy dark:text-paperOffWhite">Performance Dashboard</h2>
        <p>{traineeName} · Level {level} · XP {scores.xp}</p>
        <div className="mt-3">
          <ProgressBar value={(scores.xp / 800) * 100} />
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold mb-2">Strength Breakdown</h3>
        <StrengthChart data={strengths} />
      </Card>
      <Card>
        <h3 className="font-semibold">Achievements</h3>
        <div className="flex flex-wrap gap-2 mt-2">
          {achievements.length ? achievements.map((a) => (
            <span key={a} className="bg-aquaBreeze text-aquaBreezeNight px-3 py-1 rounded-full text-sm">{a}</span>
          )) : <span className="text-sm">No badges yet</span>}
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold">Leaderboard (local)</h3>
        <ol className="list-decimal ml-5 mt-2 text-sm">
          {leaderboard.map((entry) => (
            <li key={`${entry.name}-${entry.xp}`}>{entry.name}: {entry.xp} XP</li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
