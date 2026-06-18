import { useState, useMemo } from 'react';
import { Search, ChevronRight, Sparkles, Leaf, AlertTriangle, X } from 'lucide-react';
import { CROPS, CROP_ICONS, getDiseasesByCrop, type CropType } from '../data/diseases';
import { diagnose, type DiagnosisResult } from '../utils/diagnosisEngine';
import DiagnosisResultCard from './DiagnosisResultCard';

interface DiagnosisFormProps {
  onResults: (results: DiagnosisResult[]) => void;
}

export default function DiagnosisForm({ onResults }: DiagnosisFormProps) {
  const [selectedCrop, setSelectedCrop] = useState<CropType | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptom, setCustomSymptom] = useState('');
  const [results, setResults] = useState<DiagnosisResult[] | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const availableSymptoms = useMemo(() => {
    if (!selectedCrop) return [];
    const diseases = getDiseasesByCrop(selectedCrop);
    const allSymptoms = new Set<string>();
    diseases.forEach(d => d.symptoms.forEach(s => allSymptoms.add(s)));
    return Array.from(allSymptoms).sort();
  }, [selectedCrop]);

  function handleDiagnose() {
    if (!selectedCrop || selectedSymptoms.length === 0) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      const keywords = customSymptom.split(',').map(k => k.trim().toLowerCase()).filter(Boolean);
      const diagnosisResults = diagnose(selectedCrop, selectedSymptoms, keywords);
      setResults(diagnosisResults);
      onResults(diagnosisResults);
      setIsAnalyzing(false);
    }, 800);
  }

  function handleReset() {
    setSelectedCrop(null);
    setSelectedSymptoms([]);
    setCustomSymptom('');
    setResults(null);
  }

  function toggleSymptom(symptom: string) {
    setSelectedSymptoms(prev =>
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  }

  if (results) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Diagnosis Results</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1">{selectedCrop} - {selectedSymptoms.length} symptom(s) analyzed</p>
          </div>
          <button
            onClick={handleReset}
            className="px-5 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
          >
            New Diagnosis
          </button>
        </div>
        <div className="space-y-6">
          {results.map((result, idx) => (
            <DiagnosisResultCard key={result.diseaseId} result={result} rank={idx + 1} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-10">
        <StepIndicator number={1} label="Select Crop" active={!selectedCrop} completed={!!selectedCrop} />
        <div className={`h-px flex-1 ${selectedCrop ? 'bg-emerald-300 dark:bg-emerald-700' : 'bg-gray-200 dark:bg-gray-700'}`} />
        <StepIndicator number={2} label="Describe Symptoms" active={!!selectedCrop && !results} completed={selectedSymptoms.length > 0} />
        <div className={`h-px flex-1 ${selectedSymptoms.length > 0 ? 'bg-emerald-300 dark:bg-emerald-700' : 'bg-gray-200 dark:bg-gray-700'}`} />
        <StepIndicator number={3} label="Get Diagnosis" active={results !== null} completed={!!results} />
      </div>

      {!selectedCrop && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Which crop is affected?</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">Select the crop showing symptoms of disease</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CROPS.map(crop => (
              <button
                key={crop}
                onClick={() => { setSelectedCrop(crop); setSelectedSymptoms([]); }}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:border-emerald-300 dark:hover:border-emerald-600 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300 text-center"
              >
                <span className="text-4xl block mb-3">{CROP_ICONS[crop]}</span>
                <span className="font-semibold text-gray-800 dark:text-gray-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">{crop}</span>
                <span className="block text-xs text-gray-400 dark:text-gray-500 mt-1">{getDiseasesByCrop(crop).length} diseases</span>
                <ChevronRight className="w-4 h-4 absolute top-4 right-4 text-gray-300 dark:text-gray-600 group-hover:text-emerald-400 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedCrop && !results && (
        <div>
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => { setSelectedCrop(null); setSelectedSymptoms([]); }} className="text-sm text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 font-medium">
              Change Crop
            </button>
            <span className="text-gray-300 dark:text-gray-600">|</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              <span className="text-2xl mr-1">{CROP_ICONS[selectedCrop]}</span>{selectedCrop}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">What symptoms do you observe?</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Select all symptoms that match your observations</p>

          {selectedSymptoms.length > 0 && (
            <div className="flex items-center gap-2 mb-4 px-4 py-2.5 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800">
              <Leaf className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400">{selectedSymptoms.length} symptom(s) selected</span>
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-8">
            {availableSymptoms.map(symptom => {
              const isSelected = selectedSymptoms.includes(symptom);
              return (
                <button
                  key={symptom}
                  onClick={() => toggleSymptom(symptom)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isSelected
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                      : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:text-emerald-700 dark:hover:text-emerald-400 border border-gray-200 dark:border-gray-700 hover:border-emerald-200 dark:hover:border-emerald-700'
                  }`}
                >
                  {isSelected && <X className="w-3 h-3" />}
                  {symptom}
                </button>
              );
            })}
          </div>

          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Additional keywords (comma-separated)</label>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                value={customSymptom}
                onChange={e => setCustomSymptom(e.target.value)}
                placeholder="e.g., white powder, spots on fruit, leaf drop..."
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 dark:focus:border-emerald-600 transition-all"
              />
            </div>
          </div>

          <button
            onClick={handleDiagnose}
            disabled={selectedSymptoms.length === 0 || isAnalyzing}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold text-base transition-all duration-200 ${
              selectedSymptoms.length === 0 || isAnalyzing
                ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02]'
            }`}
          >
            {isAnalyzing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Diagnose Disease
              </>
            )}
          </button>

          {selectedSymptoms.length === 0 && (
            <p className="flex items-center gap-1.5 mt-3 text-sm text-amber-600 dark:text-amber-400">
              <AlertTriangle className="w-4 h-4" />
              Select at least one symptom to proceed
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function StepIndicator({ number, label, active, completed }: { number: number; label: string; active: boolean; completed: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${
        completed ? 'bg-emerald-600 text-white' :
        active ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 ring-2 ring-emerald-500/20' :
        'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600'
      }`}>
        {completed ? <Leaf className="w-4 h-4" /> : number}
      </div>
      <span className={`text-sm font-medium hidden sm:inline ${
        active ? 'text-emerald-700 dark:text-emerald-400' : completed ? 'text-gray-700 dark:text-gray-300' : 'text-gray-400 dark:text-gray-600'
      }`}>{label}</span>
    </div>
  );
}
