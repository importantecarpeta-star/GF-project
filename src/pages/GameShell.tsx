import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar } from '@/components/game/Sidebar';
import { LandingPage } from '@/components/game/LandingPage';
import { ModesLearning } from '@/components/game/ModesLearning';
import { ScenarioEngine } from '@/components/game/ScenarioEngine';
import { CostEfficiencySimulator } from '@/components/game/CostEfficiencySimulator';
import { CustomerDecisionLab } from '@/components/game/CustomerDecisionLab';
import { FinalAssessment } from '@/components/game/FinalAssessment';
import { Dashboard } from '@/components/game/Dashboard';
import { Button } from '@/components/ui/Button';
import { useGameStore } from '@/store/gameStore';

const pageComponents: Record<string, JSX.Element> = {
  landing: <LandingPage />,
  modes: <ModesLearning />,
  scenario: <ScenarioEngine />,
  simulator: <CostEfficiencySimulator />,
  persona: <CustomerDecisionLab />,
  final: <FinalAssessment />,
  dashboard: <Dashboard />
};

export function GameShell() {
  const currentPage = useGameStore((s) => s.currentPage);
  const darkMode = useGameStore((s) => s.darkMode);
  const soundEnabled = useGameStore((s) => s.soundEnabled);
  const toggleTheme = useGameStore((s) => s.toggleTheme);
  const toggleSound = useGameStore((s) => s.toggleSound);

  return (
    <main className={`${darkMode ? 'dark bg-midnightCore text-paperOffWhite' : 'bg-altitudeWhite text-trustNavy'} min-h-screen p-4 lg:p-8`}>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-4">
        <Sidebar />
        <section className="flex-1 space-y-4">
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={toggleTheme}>{darkMode ? 'Light Mode' : 'Dark Mode'}</Button>
            <Button onClick={toggleSound}>{soundEnabled ? 'Sound: On' : 'Sound: Off'}</Button>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.25 }}
            >
              {pageComponents[currentPage]}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </main>
  );
}
