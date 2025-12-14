import { Battery, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { BatterySnapshot } from '../types/api';

interface BatteryHealthChartsProps {
  data: BatterySnapshot;
}

function BatteryHealthCharts({ data }: BatteryHealthChartsProps) {
  const healthData = [
    {
      metric: 'SOC (%)',
      Average: data.average_soc,
      Min: data.min_soc,
      Max: data.max_soc,
    },
    {
      metric: 'SOH (%)',
      Average: data.average_soh,
      Min: data.min_soh,
      Max: data.max_soh,
    },
  ];

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-5">
      <div className="flex items-center gap-2 mb-3">
        <Battery className="w-5 h-5 text-emerald-400" />
        <h3 className="text-lg font-bold text-white">Battery Health</h3>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-dark-bg rounded p-3">
          <p className="text-xs text-gray-400 mb-1">Avg SOC</p>
          <p className="text-xl font-bold text-blue-400">{data.average_soc.toFixed(1)}%</p>
        </div>
        <div className="bg-dark-bg rounded p-3">
          <p className="text-xs text-gray-400 mb-1">Avg SOH</p>
          <p className="text-xl font-bold text-emerald-400">{data.average_soh.toFixed(1)}%</p>
        </div>
        <div className="bg-dark-bg rounded p-3">
          <div className="flex items-center gap-1 mb-1">
            <TrendingDown className="w-3 h-3 text-red-400" />
            <p className="text-xs text-gray-400">SOH Drop</p>
          </div>
          <p className="text-xl font-bold text-red-400">{data.soh_drop.toFixed(2)}%</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={healthData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2d3354" />
          <XAxis dataKey="metric" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" domain={[0, 100]} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1a1f3a',
              border: '1px solid #2d3354',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Legend />
          <Bar dataKey="Min" fill="#f59e0b" />
          <Bar dataKey="Average" fill="#10b981" />
          <Bar dataKey="Max" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default BatteryHealthCharts;
