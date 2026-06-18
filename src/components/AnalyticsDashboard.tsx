import { useEffect, useState } from 'react';
import { TrendingUp, AlertTriangle, Leaf, Bug, BarChart3, PieChart, Activity } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { CROP_ICONS, SEVERITY_COLORS, PATHOGEN_COLORS, type Severity, type PathogenType } from '../data/diseases';

interface DiagnosisRecord {
  id: string;
  created_at: string;
  crop: string;
  disease: string;
  pathogen_type: string;
  confidence: number;
  severity: string;
}

interface ReportRecord {
  id: string;
  created_at: string;
  crop: string;
  disease: string;
  severity: string;
  location_name: string;
}

export default function AnalyticsDashboard() {
  const [diagnoses, setDiagnoses] = useState<DiagnosisRecord[]>([]);
  const [reports, setReports] = useState<ReportRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [diagRes, reportRes] = await Promise.all([
          supabase.from('diagnoses').select('*').order('created_at', { ascending: false }).limit(500),
          supabase.from('disease_reports').select('*').order('created_at', { ascending: false }).limit(500),
        ]);
        setDiagnoses((diagRes.data || []) as DiagnosisRecord[]);
        setReports((reportRes.data || []) as ReportRecord[]);
      } catch {
        // Use empty data
      }
      setLoading(false);
    }
    loadData();
  }, []);

  const totalDiagnoses = diagnoses.length;
  const totalReports = reports.length;

  const cropDistribution = diagnoses.reduce((acc, d) => {
    acc[d.crop] = (acc[d.crop] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const severityDistribution = diagnoses.reduce((acc, d) => {
    acc[d.severity] = (acc[d.severity] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pathogenDistribution = diagnoses.reduce((acc, d) => {
    acc[d.pathogen_type] = (acc[d.pathogen_type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topDiseases = diagnoses.reduce((acc, d) => {
    acc[d.disease] = (acc[d.disease] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sortedDiseases = Object.entries(topDiseases).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const maxDiseaseCount = sortedDiseases[0]?.[1] || 1;

  const criticalCount = diagnoses.filter(d => d.severity === 'Severe' || d.severity === 'Critical').length;
  const avgConfidence = diagnoses.length ? Math.round(diagnoses.reduce((a, d) => a + d.confidence, 0) / diagnoses.length) : 0;

  const recentTrend = diagnoses.filter(d => {
    const date = new Date(d.created_at);
    const now = new Date();
    return now.getTime() - date.getTime() < 7 * 24 * 60 * 60 * 1000;
  }).length;

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-center gap-3">
          <div className="w-6 h-6 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
          <span className="text-gray-500 dark:text-gray-400">Loading analytics...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Disease trends, patterns, and insights</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KPICard icon={<BarChart3 className="w-5 h-5" />} label="Total Diagnoses" value={totalDiagnoses} trend={recentTrend > 0 ? `+${recentTrend} this week` : undefined} color="emerald" />
        <KPICard icon={<AlertTriangle className="w-5 h-5" />} label="Critical Cases" value={criticalCount} color="red" />
        <KPICard icon={<Activity className="w-5 h-5" />} label="Avg. Confidence" value={`${avgConfidence}%`} color="blue" />
        <KPICard icon={<Leaf className="w-5 h-5" />} label="Field Reports" value={totalReports} color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Crop Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
          <div className="flex items-center gap-2 mb-6">
            <PieChart className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Crop Distribution</h3>
          </div>
          <div className="space-y-3">
            {Object.entries(cropDistribution).sort((a, b) => b[1] - a[1]).map(([crop, count]) => {
              const max = Object.values(cropDistribution).sort((a, b) => b - a)[0] || 1;
              return (
                <div key={crop}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                      <span>{CROP_ICONS[crop as keyof typeof CROP_ICONS] || '?'}</span> {crop}
                    </span>
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">{count}</span>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full transition-all duration-700" style={{ width: `${(count / max) * 100}%` }} />
                  </div>
                </div>
              );
            })}
            {Object.keys(cropDistribution).length === 0 && <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-4">No data yet</p>}
          </div>
        </div>

        {/* Severity Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
          <div className="flex items-center gap-2 mb-6">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Severity Distribution</h3>
          </div>
          <div className="flex items-end justify-center gap-3 h-48 mb-4">
            {(['Early', 'Moderate', 'Severe', 'Critical'] as Severity[]).map(s => {
              const count = severityDistribution[s] || 0;
              const max = Math.max(...Object.values(severityDistribution), 1);
              const height = Math.max((count / max) * 100, 4);
              return (
                <div key={s} className="flex flex-col items-center gap-2 flex-1">
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{count}</span>
                  <div className="w-full max-w-[40px] rounded-t-lg transition-all duration-700" style={{ height: `${height}%`, backgroundColor: SEVERITY_COLORS[s] }} />
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 text-center">{s}</span>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-gray-400 dark:text-gray-500">
            <Bug className="w-3 h-3" />
            Based on {totalDiagnoses} diagnoses
          </div>
        </div>

        {/* Pathogen Type */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
          <div className="flex items-center gap-2 mb-6">
            <Bug className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Pathogen Types</h3>
          </div>
          <div className="space-y-4">
            {Object.entries(pathogenDistribution).sort((a, b) => b[1] - a[1]).map(([type, count]) => {
              const color = PATHOGEN_COLORS[type as PathogenType] || '#6b7280';
              const pct = totalDiagnoses > 0 ? Math.round((count / totalDiagnoses) * 100) : 0;
              return (
                <div key={type}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="inline-flex items-center gap-1.5 text-sm text-gray-700 dark:text-gray-300">
                      <span className="w-3 h-3 rounded" style={{ backgroundColor: color }} />
                      {type}
                    </span>
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">{count} ({pct}%)</span>
                  </div>
                  <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: color }} />
                  </div>
                </div>
              );
            })}
            {Object.keys(pathogenDistribution).length === 0 && <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-4">No data yet</p>}
          </div>
        </div>
      </div>

      {/* Top Diseases Bar Chart */}
      <div className="mt-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Most Diagnosed Diseases</h3>
        </div>
        <div className="space-y-3">
          {sortedDiseases.map(([disease, count]) => (
            <div key={disease} className="flex items-center gap-3">
              <span className="text-sm text-gray-700 dark:text-gray-300 w-40 truncate flex-shrink-0">{disease}</span>
              <div className="flex-1 h-7 bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden relative">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg transition-all duration-700 flex items-center justify-end pr-3"
                  style={{ width: `${(count / maxDiseaseCount) * 100}%` }}
                >
                  <span className="text-xs font-bold text-white">{count}</span>
                </div>
              </div>
            </div>
          ))}
          {sortedDiseases.length === 0 && <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-8">No diagnosis data yet. Run some diagnoses to see analytics!</p>}
        </div>
      </div>

      {/* Report Locations */}
      {reports.length > 0 && (
        <div className="mt-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Leaf className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Recent Field Reports by Location</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Object.entries(reports.reduce((acc, r) => {
              const key = r.location_name || 'Unknown';
              acc[key] = (acc[key] || 0) + 1;
              return acc;
            }, {} as Record<string, number>)).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([loc, count]) => (
              <div key={loc} className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 text-center">
                <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{count}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">{loc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function KPICard({ icon, label, value, trend, color }: {
  icon: React.ReactNode; label: string; value: number | string; trend?: string; color: string;
}) {
  const colors: Record<string, { bg: string; icon: string; ring: string }> = {
    emerald: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', icon: 'text-emerald-600 dark:text-emerald-400', ring: 'ring-emerald-500/10' },
    red: { bg: 'bg-red-50 dark:bg-red-900/20', icon: 'text-red-600 dark:text-red-400', ring: 'ring-red-500/10' },
    blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', icon: 'text-blue-600 dark:text-blue-400', ring: 'ring-blue-500/10' },
    amber: { bg: 'bg-amber-50 dark:bg-amber-900/20', icon: 'text-amber-600 dark:text-amber-400', ring: 'ring-amber-500/10' },
  };
  const c = colors[color] || colors.emerald;

  return (
    <div className={`${c.bg} rounded-2xl p-5 border border-transparent ring-1 ${c.ring}`}>
      <div className={`${c.icon} mb-3`}>{icon}</div>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{label}</p>
      {trend && <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 font-medium">{trend}</p>}
    </div>
  );
}
