import { LayoutDashboard, Plane, Route, SlidersHorizontal, UserRoundSearch } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';

const navItems = [
  { id: 'landing', label: 'Landing', icon: LayoutDashboard },
  { id: 'modes', label: 'Mode Overview', icon: Plane },
  { id: 'scenario', label: 'Scenario Engine', icon: Route },
  { id: 'simulator', label: 'Cost vs Efficiency', icon: SlidersHorizontal },
  { id: 'persona', label: 'Customer Lab', icon: UserRoundSearch },
  { id: 'final', label: 'Final Assessment', icon: LayoutDashboard },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard }
];

export function Sidebar() {
  const currentPage = useGameStore((s) => s.currentPage);
  const setPage = useGameStore((s) => s.setPage);

  return (
    <aside className="w-full lg:w-72 rounded-2xl bg-trustNavy text-paperOffWhite p-4 space-y-2">
      <h2 className="text-xl font-bold text-leanBlue mb-4">Training Flow</h2>
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 ${
              currentPage === item.id ? 'bg-momentumBlue' : 'hover:bg-midnightCore'
            }`}
          >
            <Icon size={16} />
            {item.label}
          </button>
        );
      })}
    </aside>
  );
}
