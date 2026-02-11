import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { StrengthBreakdown } from '@/types/game';

interface StrengthChartProps {
  data: StrengthBreakdown;
}

export function StrengthChart({ data }: StrengthChartProps) {
  const chartData = [
    { metric: 'Mode Accuracy', value: data.modeAccuracy },
    { metric: 'Cost Decisions', value: data.costDecisions },
    { metric: 'Risk Mgmt', value: data.riskManagement },
    { metric: 'Customer Fit', value: data.customerAlignment }
  ];

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="metric" />
        <YAxis domain={[0, 100]} />
        <Tooltip />
        <Bar dataKey="value" fill="#0099FF" radius={8} />
      </BarChart>
    </ResponsiveContainer>
  );
}
