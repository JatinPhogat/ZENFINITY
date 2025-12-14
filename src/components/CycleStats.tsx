import { Calendar, Clock, TrendingUp } from 'lucide-react';
import type { BatterySnapshot } from '../types/api';

interface CycleStatsProps {
  data: BatterySnapshot;
}

function CycleStats({ data }: CycleStatsProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-dark-card border border-dark-border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-5 h-5 text-neon-cyan" />
          <p className="text-sm text-gray-400">Cycle Number</p>
        </div>
        <p className="text-3xl font-bold text-white">{data.cycle_number}</p>
      </div>

      <div className="bg-dark-card border border-dark-border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <Calendar className="w-5 h-5 text-neon-green" />
          <p className="text-sm text-gray-400">Start Time</p>
        </div>
        <p className="text-sm font-mono text-white">{formatDate(data.cycle_start_time)}</p>
      </div>

      <div className="bg-dark-card border border-dark-border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <Calendar className="w-5 h-5 text-neon-yellow" />
          <p className="text-sm text-gray-400">End Time</p>
        </div>
        <p className="text-sm font-mono text-white">{formatDate(data.cycle_end_time)}</p>
      </div>

      <div className="bg-dark-card border border-dark-border rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-5 h-5 text-neon-cyan" />
          <p className="text-sm text-gray-400">Duration</p>
        </div>
        <p className="text-3xl font-bold text-white">
          {data.cycle_duration_hours.toFixed(1)}
          <span className="text-lg text-gray-400 ml-1">hrs</span>
        </p>
      </div>
    </div>
  );
}

export default CycleStats;
