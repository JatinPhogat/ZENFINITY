import { useState } from 'react';
import { Battery, Activity } from 'lucide-react';
import { useSummary } from '../hooks/useApi';
import { ALLOWED_IMEIS } from '../services/api';
import Dashboard from './Dashboard.tsx';

function LandingPage() {
  const { data, isLoading, error } = useSummary();
  const [selected, setSelected] = useState<string | null>(null);

  if (selected) {
    return <Dashboard imei={selected} onBack={() => setSelected(null)} />;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-neon-cyan border-t-transparent"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-400">Error loading data: {(error as Error).message}</div>
      </div>
    );
  }

  const batteries = data?.summary.filter(battery => 
    ALLOWED_IMEIS.includes(battery.imei)
  ) || [];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Battery className="w-10 h-10 text-neon-yellow" />
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-yellow to-neon-cyan">
              ZENFINITY ENERGY
            </h1>
          </div>
          <p className="text-gray-400 text-lg mb-2">Battery Analytics Dashboard</p>
          <p className="text-white text-sm max-w-2xl mx-auto mb-1">
            Advanced monitoring system for Li-ion battery performance, health tracking, and predictive analytics
          </p>
          <p className="text-gray-500 text-sm">
            {batteries.length} Available {batteries.length === 1 ? 'Battery' : 'Batteries'} • Real-time Monitoring
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-1">
            <div className="bg-dark-card/50 border border-dark-border rounded-lg p-6 h-full">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-neon-cyan" />
                What You'll Discover
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-neon-cyan mt-1.5"></div>
                  <p className="text-sm text-gray-300">Comprehensive cycle-by-cycle analytics with temperature trends</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-neon-yellow mt-1.5"></div>
                  <p className="text-sm text-gray-300">Real-time health monitoring with SOC and SOH visualizations</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-neon-green mt-1.5"></div>
                  <p className="text-sm text-gray-300">Performance metrics including speed, distance, and power data</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-neon-cyan mt-1.5"></div>
                  <p className="text-sm text-gray-300">Safety alerts and protection status indicators</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            {batteries.map((battery) => (
              <div
                key={battery.imei}
                onClick={() => setSelected(battery.imei)}
                className="bg-dark-card border border-dark-border rounded-lg p-6 cursor-pointer hover:border-neon-cyan transition-all transform hover:scale-[1.01]"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-sm text-gray-400 mb-1">Battery IMEI</h3>
                    <p className="text-xl font-mono text-white">{battery.imei}</p>
                  </div>
                  <Battery className="w-8 h-8 text-neon-green" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-dark-bg rounded p-3">
                    <p className="text-xs text-gray-400 mb-1">Total Cycles</p>
                    <p className="text-2xl font-bold text-neon-cyan">{battery.total_cycles}</p>
                  </div>
                  <div className="bg-dark-bg rounded p-3">
                    <p className="text-xs text-gray-400 mb-1">Latest Cycle</p>
                    <p className="text-2xl font-bold text-neon-yellow">{battery.last_cycle}</p>
                  </div>
                  <div className="bg-dark-bg rounded p-3">
                    <p className="text-xs text-gray-400 mb-1">Avg SOH</p>
                    <p className="text-2xl font-bold text-neon-green">{battery.avg_soh_across_cycles.toFixed(1)}%</p>
                  </div>
                  <div className="bg-dark-bg rounded p-3">
                    <p className="text-xs text-gray-400 mb-1">Avg SOC</p>
                    <p className="text-2xl font-bold text-white">{battery.avg_soc_across_cycles.toFixed(1)}%</p>
                  </div>
                </div>

                <div className="mt-4 text-center">
                  <button className="text-neon-cyan hover:text-neon-yellow transition-colors font-medium">
                    Open Dashboard →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
