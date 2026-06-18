import { useState } from 'react';
import {
  ShieldAlert, Leaf, FlaskConical, SprayCan, ShieldCheck,
  TrendingUp, ChevronDown, ChevronUp, AlertTriangle, Save, Check, FileDown
} from 'lucide-react';
import { SEVERITY_COLORS, PATHOGEN_COLORS, type Severity } from '../data/diseases';
import type { DiagnosisResult } from '../utils/diagnosisEngine';
import { supabase } from '../lib/supabase';
import { exportDiagnosisPDF } from '../utils/pdfExport';

interface DiagnosisResultCardProps {
  result: DiagnosisResult;
  rank: number;
}

export default function DiagnosisResultCard({ result, rank }: DiagnosisResultCardProps) {
  const [expanded, setExpanded] = useState(rank === 1);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const severityColor = SEVERITY_COLORS[result.severity as Severity] || '#6b7280';
  const pathogenColor = PATHOGEN_COLORS[result.pathogen_type as keyof typeof PATHOGEN_COLORS] || '#6b7280';
  const confidenceLevel = result.confidence >= 80 ? 'High' : result.confidence >= 50 ? 'Medium' : 'Low';

  async function handleSave() {
    if (saved || saving) return;
    setSaving(true);
    try {
      const { error } = await supabase.from('diagnoses').insert({
        crop: result.crop,
        disease: result.disease,
        pathogen_type: result.pathogen_type,
        confidence: result.confidence,
        severity: result.severity,
        symptoms_observed: result.symptoms_observed,
        affected_parts: result.affected_parts,
        treatment_immediate: result.treatment.immediate,
        treatment_organic: result.treatment.organic,
        treatment_chemical: result.treatment.chemical,
        treatment_preventive: result.treatment.preventive,
        spread_risk: result.spread_risk,
        economic_impact: result.economic_impact,
        consult_expert: result.consult_expert,
        user_session: 'demo',
      });
      if (!error) setSaved(true);
    } catch {
      // Silently fail for demo
    }
    setSaving(false);
  }

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-2xl border transition-all duration-300 ${
      rank === 1 ? 'border-emerald-200 dark:border-emerald-700 shadow-lg shadow-emerald-500/10' : 'border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md'
    }`}>
      {/* Main header */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${
                rank === 1 ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
              }`}>
                #{rank}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{result.disease}</h3>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-white"
                  style={{ backgroundColor: pathogenColor }}
                >
                  {result.pathogen_type}
                </span>
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold"
                  style={{ backgroundColor: severityColor + '20', color: severityColor }}
                >
                  <ShieldAlert className="w-3 h-3" />
                  {result.severity}
                </span>
                <span className="text-xs text-gray-400 dark:text-gray-500">|</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{result.crop}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.confidence}%</div>
              <div className={`text-xs font-medium ${
                confidenceLevel === 'High' ? 'text-emerald-600 dark:text-emerald-400' :
                confidenceLevel === 'Medium' ? 'text-amber-600 dark:text-amber-400' : 'text-red-500 dark:text-red-400'
              }`}>
                {confidenceLevel} confidence
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <button
                onClick={handleSave}
                disabled={saved || saving}
                className={`p-2 rounded-lg transition-all ${
                  saved ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' :
                  'bg-gray-50 dark:bg-gray-700 text-gray-400 dark:text-gray-500 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:text-emerald-600 dark:hover:text-emerald-400'
                }`}
                title={saved ? 'Saved' : 'Save to history'}
              >
                {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              </button>
              <button
                onClick={() => exportDiagnosisPDF(result)}
                className="p-2 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-400 dark:text-gray-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-all"
                title="Export as PDF"
              >
                <FileDown className="w-4 h-4" />
              </button>
              <button
                onClick={() => setExpanded(!expanded)}
                className="p-2 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-400 dark:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-600 transition-all"
              >
                {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Confidence bar */}
        <div className="mt-4 h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000 ease-out"
            style={{
              width: `${result.confidence}%`,
              backgroundColor: result.confidence >= 80 ? '#10b981' : result.confidence >= 50 ? '#f59e0b' : '#ef4444',
            }}
          />
        </div>

        {/* Symptoms observed */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {result.symptoms_observed.map((symptom, i) => (
            <span key={i} className="px-2.5 py-1 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 rounded-lg text-xs font-medium border border-amber-100 dark:border-amber-800">
              {symptom}
            </span>
          ))}
          {result.affected_parts.map((part, i) => (
            <span key={i} className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-lg text-xs font-medium border border-blue-100 dark:border-blue-800">
              {part}
            </span>
          ))}
        </div>

        {/* Expert consultation warning */}
        {result.consult_expert && (
          <div className="mt-4 flex items-start gap-2 px-4 py-3 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-xl">
            <AlertTriangle className="w-5 h-5 text-red-500 dark:text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-red-700 dark:text-red-400">Expert Consultation Recommended</p>
              <p className="text-xs text-red-600 dark:text-red-400 mt-0.5">Severity level or confidence warrants professional assessment from your local Krishi Vigyan Kendra.</p>
            </div>
          </div>
        )}
      </div>

      {/* Expanded details */}
      {expanded && (
        <div className="border-t border-gray-100 dark:border-gray-700 px-6 py-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TreatmentSection icon={<FlaskConical className="w-4 h-4" />} title="Immediate Action" content={result.treatment.immediate} color="red" />
            <TreatmentSection icon={<Leaf className="w-4 h-4" />} title="Organic Treatment" content={result.treatment.organic} color="emerald" />
            <TreatmentSection icon={<SprayCan className="w-4 h-4" />} title="Chemical Treatment" content={result.treatment.chemical} color="blue" />
            <TreatmentSection icon={<ShieldCheck className="w-4 h-4" />} title="Preventive Measures" content={result.treatment.preventive} color="amber" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InfoCard icon={<TrendingUp className="w-4 h-4" />} label="Spread Risk" value={result.spread_risk} />
            <InfoCard icon={<ShieldAlert className="w-4 h-4" />} label="Economic Impact" value={result.economic_impact} />
          </div>
        </div>
      )}
    </div>
  );
}

function TreatmentSection({ icon, title, content, color }: {
  icon: React.ReactNode; title: string; content: string; color: string;
}) {
  const colorMap: Record<string, { bg: string; border: string; text: string; iconBg: string; iconText: string }> = {
    red: { bg: 'bg-red-50 dark:bg-red-900/20', border: 'border-red-100 dark:border-red-800', text: 'text-red-800 dark:text-red-300', iconBg: 'bg-red-100 dark:bg-red-900/40', iconText: 'text-red-600 dark:text-red-400' },
    emerald: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', border: 'border-emerald-100 dark:border-emerald-800', text: 'text-emerald-800 dark:text-emerald-300', iconBg: 'bg-emerald-100 dark:bg-emerald-900/40', iconText: 'text-emerald-600 dark:text-emerald-400' },
    blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', border: 'border-blue-100 dark:border-blue-800', text: 'text-blue-800 dark:text-blue-300', iconBg: 'bg-blue-100 dark:bg-blue-900/40', iconText: 'text-blue-600 dark:text-blue-400' },
    amber: { bg: 'bg-amber-50 dark:bg-amber-900/20', border: 'border-amber-100 dark:border-amber-800', text: 'text-amber-800 dark:text-amber-300', iconBg: 'bg-amber-100 dark:bg-amber-900/40', iconText: 'text-amber-600 dark:text-amber-400' },
  };
  const c = colorMap[color] || colorMap.emerald;

  return (
    <div className={`${c.bg} ${c.border} border rounded-xl p-4`}>
      <div className="flex items-center gap-2 mb-2">
        <span className={`${c.iconBg} ${c.iconText} p-1.5 rounded-lg`}>{icon}</span>
        <span className={`text-sm font-semibold ${c.text}`}>{title}</span>
      </div>
      <p className={`text-sm ${c.text} leading-relaxed opacity-90`}>{content}</p>
    </div>
  );
}

function InfoCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 border border-gray-100 dark:border-gray-600">
      <div className="flex items-center gap-2 mb-1.5">
        <span className="text-gray-500 dark:text-gray-400">{icon}</span>
        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{value}</p>
    </div>
  );
}
