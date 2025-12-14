import { Gauge, Navigation } from 'lucide-react';
import type { BatterySnapshot } from '../types/api';

interface PerformanceMetricsProps {
  data: BatterySnapshot;
}

function PerformanceMetrics({ data }: PerformanceMetricsProps) {
  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <Gauge className="w-6 h-6 text-neon-cyan" />
        <h3 className="text-xl font-bold text-white">Performance Metrics</h3>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-dark-bg rounded p-4">
          <Navigation className="w-6 h-6 text-neon-cyan mx-auto mb-2" />
          <p className="text-xs text-gray-400 mb-1 text-center">Total Distance</p>
          <p className="text-2xl font-bold text-white text-center">
            {data.total_distance.toFixed(1)}
            <span className="text-sm text-gray-400 ml-1">km</span>
          </p>
        </div>
        <div className="bg-dark-bg rounded p-4">
          <Gauge className="w-6 h-6 text-neon-green mx-auto mb-2" />
          <p className="text-xs text-gray-400 mb-1 text-center">Avg Speed</p>
          <p className="text-2xl font-bold text-white text-center">
            {data.average_speed.toFixed(1)}
            <span className="text-sm text-gray-400 ml-1">km/h</span>
          </p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-400 mb-3">Voltage Statistics</p>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-dark-bg rounded p-2 text-center">
            <p className="text-xs text-gray-400">Min</p>
            <p className="text-sm font-bold text-yellow-400">{data.voltage_min.toFixed(2)}V</p>
          </div>
          <div className="bg-dark-bg rounded p-2 text-center">
            <p className="text-xs text-gray-400">Avg</p>
            <p className="text-sm font-bold text-neon-green">{data.voltage_avg.toFixed(2)}V</p>
          </div>
          <div className="bg-dark-bg rounded p-2 text-center">
            <p className="text-xs text-gray-400">Max</p>
            <p className="text-sm font-bold text-neon-cyan">{data.voltage_max.toFixed(2)}V</p>
          </div>
        </div>
      </div>

      <div className="bg-dark-bg rounded p-4">
        <p className="text-sm text-gray-400 mb-1">Average Current</p>
        <p className="text-2xl font-bold text-neon-yellow">
          {data.current_avg.toFixed(2)}
          <span className="text-sm text-gray-400 ml-1">A</span>
        </p>
      </div>
    </div>
  );
}

export default PerformanceMetrics;
