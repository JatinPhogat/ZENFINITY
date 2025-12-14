import { Zap } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import type { BatterySnapshot } from '../types/api';

interface ChargingInsightsProps {
  data: BatterySnapshot;
}

function ChargingInsights({ data }: ChargingInsightsProps) {
  const chargingData = [
    { name: 'Charging Events', value: data.charging_instances_count },
    { name: 'Non-Charging', value: Math.max(10 - data.charging_instances_count, 0) },
  ];

  const COLORS = ['#00ff88', '#2d3354'];

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-5">
      <div className="flex items-center gap-2 mb-3">
        <Zap className="w-5 h-5 text-emerald-400" />
        <h3 className="text-lg font-bold text-white">Charging Insights</h3>
      </div>

      <div className="space-y-3">
        <div className="bg-dark-bg rounded p-4">
          <p className="text-xs text-gray-400 mb-1">Charging Events</p>
          <p className="text-2xl font-bold text-emerald-400">{data.charging_instances_count}</p>
        </div>
        <div className="bg-dark-bg rounded p-4">
          <p className="text-xs text-gray-400 mb-1">Avg Start SOC</p>
          <p className="text-2xl font-bold text-blue-400">
            {data.average_charge_start_soc.toFixed(1)}%
          </p>
        </div>

        <div className="flex items-center justify-center py-4">
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={chargingData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={false}
                outerRadius={65}
                fill="#8884d8"
                dataKey="value"
              >
                {chargingData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1f3a',
                  border: '1px solid #2d3354',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Legend 
                wrapperStyle={{
                  fontSize: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-dark-bg rounded p-3">
          <p className="text-xs text-gray-400 mb-1">Charging Pattern</p>
          <p className="text-xs text-white leading-relaxed">
            Battery was charged {data.charging_instances_count} time(s) during this cycle,
            typically starting at {data.average_charge_start_soc.toFixed(1)}% SOC.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ChargingInsights;
