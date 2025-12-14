import { useState, useMemo } from 'react';
import { ArrowLeft, Battery } from 'lucide-react';
import { useSnapshots } from '../hooks/useApi';
import CycleStats from '../components/CycleStats';
import BatteryHealthCharts from '../components/BatteryHealthCharts';
import TemperatureHistogram from '../components/TemperatureHistogram';
import PerformanceMetrics from '../components/PerformanceMetrics';
import AlertsPanel from '../components/AlertsPanel';
import ChargingInsights from '../components/ChargingInsights';

interface DashboardProps {
  imei: string;
  onBack: () => void;
}

function Dashboard({ imei, onBack }: DashboardProps) {
  const { data: snapshots, isLoading } = useSnapshots(imei);
  
  const latestCycle = useMemo(() => {
    if (snapshots?.data && snapshots.data.length > 0) {
      return Math.max(...snapshots.data.map(s => s.cycle_number));
    }
    return 1;
  }, [snapshots]);
  
  const [selectedCycle, setSelectedCycle] = useState<number>(latestCycle);
  
  const currentData = useMemo(() => {
    if (!snapshots?.data) return null;
    return snapshots.data.find(s => s.cycle_number === selectedCycle) || snapshots.data[0];
  }, [snapshots, selectedCycle]);

  const cycles = snapshots?.data.map(s => s.cycle_number).sort((a, b) => b - a) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-bg">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-neon-cyan border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      <div className="sticky top-0 z-50 border-b border-dark-border bg-dark-card">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-400 hover:text-neon-cyan transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm">Back</span>
            </button>

            <div className="flex items-center gap-4">
              <Battery className="w-8 h-8 text-neon-yellow" />
              <div>
                <h2 className="text-lg font-bold text-white">Battery Analytics</h2>
                <p className="text-xs text-gray-400 font-mono">{imei}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs text-gray-400">Cycle</p>
                <p className="text-sm font-bold text-neon-cyan">{selectedCycle}</p>
              </div>
              <select
                value={selectedCycle}
                onChange={(e) => setSelectedCycle(Number(e.target.value))}
                className="bg-dark-bg border border-dark-border rounded px-3 py-1.5 text-white text-sm focus:border-neon-cyan focus:outline-none"
              >
                {cycles.map(cycle => (
                  <option key={cycle} value={cycle}>
                    Cycle {cycle}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {currentData ? (
        <div className="max-w-7xl mx-auto p-4">
          <div className="grid grid-cols-1 gap-3">
            <CycleStats data={currentData} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <BatteryHealthCharts data={currentData} />
              <PerformanceMetrics data={currentData} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              <ChargingInsights data={currentData} />
              <TemperatureHistogram data={currentData} />
            </div>

            <AlertsPanel data={currentData} />
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-400 py-12">
          No data available for this cycle
        </div>
      )}
    </div>
  );
}

export default Dashboard;
