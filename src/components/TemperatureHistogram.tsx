import { useState } from 'react';
import { Thermometer } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { BatterySnapshot, TemperatureSamplingRate } from '../types/api';

interface TemperatureHistogramProps {
  data: BatterySnapshot;
}

function TemperatureHistogram({ data }: TemperatureHistogramProps) {
  const [samplingRate, setSamplingRate] = useState<TemperatureSamplingRate>('10deg');

  const getTemperatureData = () => {
    let dist;
    switch (samplingRate) {
      case '5deg':
        dist = data.temperature_dist_5deg;
        break;
      case '10deg':
        dist = data.temperature_dist_10deg;
        break;
      case '15deg':
        dist = data.temperature_dist_15deg;
        break;
      case '20deg':
        dist = data.temperature_dist_20deg;
        break;
    }

    if (!dist || typeof dist !== 'object') return [];

    return Object.entries(dist)
      .map(([range, minutes]) => ({
        range,
        minutes: Number(minutes.toFixed(2)),
      }))
      .sort((a, b) => {
        const aStart = parseInt(a.range.split('-')[0]);
        const bStart = parseInt(b.range.split('-')[0]);
        return aStart - bStart;
      });
  };

  const temperatureData = getTemperatureData();

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Thermometer className="w-6 h-6 text-neon-yellow" />
          <h3 className="text-xl font-bold text-white">Temperature Distribution</h3>
        </div>
        <div className="flex gap-2">
          {(['5deg', '10deg', '15deg', '20deg'] as TemperatureSamplingRate[]).map((rate) => (
            <button
              key={rate}
              onClick={() => setSamplingRate(rate)}
              className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                samplingRate === rate
                  ? 'bg-neon-cyan text-dark-bg'
                  : 'bg-dark-bg text-gray-400 hover:text-white border border-dark-border'
              }`}
            >
              {rate.replace('deg', '°C')}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-dark-bg rounded p-4 mb-4">
        <p className="text-sm text-gray-400 mb-1">Average Temperature</p>
        <p className="text-3xl font-bold text-neon-yellow">
          {data.average_temperature.toFixed(1)}°C
        </p>
      </div>

      {temperatureData.length > 0 ? (
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={temperatureData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3354" />
            <XAxis
              dataKey="range"
              stroke="#9ca3af"
              angle={-45}
              textAnchor="end"
              height={80}
              tick={{ fontSize: 12 }}
            />
            <YAxis stroke="#9ca3af" label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1f3a',
                border: '1px solid #2d3354',
                borderRadius: '8px',
                color: '#fff',
              }}
              formatter={(value: number) => [`${value} min`, 'Time']}
            />
            <Bar dataKey="minutes" fill="#ffd700" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <div className="text-center text-gray-400 py-8">
          No temperature data available for this sampling rate
        </div>
      )}
    </div>
  );
}

export default TemperatureHistogram;
