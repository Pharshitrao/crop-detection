import { useEffect, useState } from 'react';
import { Clock, Trash2, ChevronRight, AlertTriangle, Database } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { SEVERITY_COLORS, PATHOGEN_COLORS, CROP_ICONS, type Severity } from '../data/diseases';

interface HistoryRecord {
  id: string;
  created_at: string;
  crop: string;
  disease: string;
  pathogen_type: string;
  confidence: number;
  severity: string;
  symptoms_observed: string[];
  affected_parts: string[];
  treatment_immediate: string;
  treatment_organic: string;
  treatment_chemical: string;
  treatment_preventive: string;
  spread_risk: string;
  economic_impact: string;
  consult_expert: boolean;
}

export default function DiagnosisHistory() {
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => { fetchHistory(); }, []);

  async function fetchHistory() {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase.from('diagnoses').select('*').order('created_at', { ascending: false }).limit(50);
      if (fetchError) throw fetchError;
      setRecords((data || []) as HistoryRecord[]);
    } catch {
      setError('Could not load history. Please try again.');
    }
    setLoading(false);
  }

  async function handleDelete(id: string) {
    try {
      await supabase.from('diagnoses').delete().eq('id', id);
      setRecords(prev => prev.filter(r => r.id !== id));
    } catch {
      // Silently fail
    }
  }

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-center gap-3">
          <div className="w-6 h-6 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
          <span className="text-gray-500 dark:text-gray-400">Loading diagnosis history...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Diagnosis History</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{records.length} saved diagnosis{records.length !== 1 ? 's' : ''}</p>
        </div>
        {records.length > 0 && (
          <button onClick={fetchHistory} className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
            Refresh
          </button>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-xl mb-6">
          <AlertTriangle className="w-5 h-5 text-red-500 dark:text-red-400" />
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {records.length === 0 && !error ? (
        <div className="text-center py-20">
          <Database className="w-16 h-16 text-gray-200 dark:text-gray-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-400 dark:text-gray-500">No diagnoses saved yet</h3>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1 max-w-sm mx-auto">Run a diagnosis and click the save button to build your history</p>
        </div>
      ) : (
        <div className="space-y-3">
          {records.map(record => (
            <div key={record.id} className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600 hover:shadow-sm transition-all p-4 sm:p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <span className="text-2xl flex-shrink-0">{CROP_ICONS[record.crop as keyof typeof CROP_ICONS] || '?'}</span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white truncate">{record.disease}</h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase" style={{ backgroundColor: PATHOGEN_COLORS[record.pathogen_type as keyof typeof PATHOGEN_COLORS] || '#6b7280' }}>
                        {record.pathogen_type}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold" style={{ backgroundColor: (SEVERITY_COLORS[record.severity as Severity] || '#6b7280') + '15', color: SEVERITY_COLORS[record.severity as Severity] || '#6b7280' }}>
                        {record.severity}
                      </span>
                      <span className="text-xs text-gray-400 dark:text-gray-500">{record.confidence}% match</span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-400 dark:text-gray-500">
                      <Clock className="w-3 h-3" />
                      {formatDate(record.created_at)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {record.consult_expert && <AlertTriangle className="w-4 h-4 text-red-400" />}
                  <button onClick={() => handleDelete(record.id)} className="p-1.5 rounded-lg text-gray-300 dark:text-gray-600 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all opacity-0 group-hover:opacity-100">
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <ChevronRight className="w-4 h-4 text-gray-300 dark:text-gray-600" />
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                {record.symptoms_observed.slice(0, 3).map((s, i) => (
                  <span key={i} className="px-2 py-0.5 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 rounded text-[10px] font-medium border border-amber-100 dark:border-amber-800">{s}</span>
                ))}
                {record.symptoms_observed.length > 3 && (
                  <span className="px-2 py-0.5 bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded text-[10px] font-medium">+{record.symptoms_observed.length - 3} more</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
