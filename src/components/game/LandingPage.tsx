import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useGameStore } from '@/store/gameStore';

export function LandingPage() {
  const [name, setName] = useState('');
  const setTraineeName = useGameStore((s) => s.setTraineeName);
  const setPage = useGameStore((s) => s.setPage);

  return (
    <Card className="space-y-6">
      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-3xl font-bold text-trustNavy dark:text-paperOffWhite">
        Global Freight Operations Simulator
      </motion.h1>
      <p className="text-trustNavy/80 dark:text-paperOffWhite/80">
        Step into the role of a Logistics Operations Specialist and master transportation mode selection,
        cost-efficiency trade-offs, and customer-centric strategy.
      </p>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter trainee name"
        className="w-full rounded-xl border border-altitudeWhite bg-white px-4 py-3"
      />
      <Button
        onClick={() => {
          setTraineeName(name || 'Trainee');
          setPage('modes');
        }}
      >
        Start Mission
      </Button>
    </Card>
  );
}
