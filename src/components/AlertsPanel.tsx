import { AlertTriangle, Shield } from 'lucide-react';
import type { BatterySnapshot } from '../types/api';

interface AlertsPanelProps {
  data: BatterySnapshot;
}

function AlertsPanel({ data }: AlertsPanelProps) {
  const hasWarnings = data.alert_details?.warnings && Array.isArray(data.alert_details.warnings) && data.alert_details.warnings.length > 0;
  const hasProtections = data.alert_details?.protections && Array.isArray(data.alert_details.protections) && data.alert_details.protections.length > 0;
  const hasAlerts = hasWarnings || hasProtections;

  if (!hasAlerts) {
    return (
      <div className="bg-dark-card border border-green-500/30 rounded-lg p-6">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-neon-green" />
          <div>
            <h3 className="text-xl font-bold text-white mb-1">System Status</h3>
            <p className="text-neon-green">All systems normal - No warnings or protections active</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="w-6 h-6 text-yellow-400" />
        <h3 className="text-xl font-bold text-white">Alerts & Safety</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-yellow-400" />
            <h4 className="text-lg font-semibold text-white">Warnings</h4>
            <span className="ml-auto bg-yellow-400/20 text-yellow-400 text-xs font-bold px-2 py-1 rounded">
              {data.alert_details?.warnings?.length || 0}
            </span>
          </div>
          
          {hasWarnings ? (
            <div className="space-y-2">
              {data.alert_details?.warnings?.map((warning, index) => (
                <div
                  key={index}
                  className="bg-yellow-400/10 border border-yellow-400/30 rounded p-3 text-sm text-yellow-100"
                >
                  {warning}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm">No warnings</p>
          )}
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-5 h-5 text-red-400" />
            <h4 className="text-lg font-semibold text-white">Protections</h4>
            <span className="ml-auto bg-red-400/20 text-red-400 text-xs font-bold px-2 py-1 rounded">
              {data.alert_details?.protections?.length || 0}
            </span>
          </div>
          
          {hasProtections ? (
            <div className="space-y-2">
              {data.alert_details?.protections?.map((protection, index) => (
                <div
                  key={index}
                  className="bg-red-400/10 border border-red-400/30 rounded p-3 text-sm text-red-100"
                >
                  {protection}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-sm">No protections active</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AlertsPanel;
