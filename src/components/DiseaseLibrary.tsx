import { useState } from 'react';
import { Search, ChevronDown, ChevronUp, Leaf, FlaskConical, SprayCan, ShieldCheck } from 'lucide-react';
import { DISEASES, CROPS, CROP_ICONS, SEVERITY_COLORS, PATHOGEN_COLORS, type CropType, type Disease, type Severity } from '../data/diseases';

export default function DiseaseLibrary() {
  const [cropFilter, setCropFilter] = useState<CropType | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredDiseases = DISEASES.filter(d => {
    const matchesCrop = cropFilter === 'All' || d.crop === cropFilter;
    const matchesSearch = !searchQuery ||
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.pathogenType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.symptoms.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCrop && matchesSearch;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Disease Library</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Reference guide for {DISEASES.length} crop diseases</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search diseases, symptoms, pathogens..."
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 dark:focus:border-emerald-600 transition-all"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setCropFilter('All')}
            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
              cropFilter === 'All' ? 'bg-emerald-600 text-white shadow-md' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            All Crops
          </button>
          {CROPS.map(crop => (
            <button
              key={crop}
              onClick={() => setCropFilter(crop)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                cropFilter === crop ? 'bg-emerald-600 text-white shadow-md' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              <span className="mr-1.5">{CROP_ICONS[crop]}</span>{crop}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Showing {filteredDiseases.length} of {DISEASES.length} diseases</p>

      <div className="space-y-3">
        {filteredDiseases.map(disease => (
          <DiseaseCard
            key={disease.id}
            disease={disease}
            expanded={expandedId === disease.id}
            onToggle={() => setExpandedId(expandedId === disease.id ? null : disease.id)}
          />
        ))}
      </div>

      {filteredDiseases.length === 0 && (
        <div className="text-center py-16">
          <Leaf className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400 font-medium">No diseases match your search</p>
          <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">Try different keywords or crop filter</p>
        </div>
      )}
    </div>
  );
}

function DiseaseCard({ disease, expanded, onToggle }: { disease: Disease; expanded: boolean; onToggle: () => void }) {
  const severity = disease.economicImpact.toLowerCase().includes('critical') ? 'Critical' as Severity :
    disease.economicImpact.toLowerCase().includes('severe') ? 'Severe' as Severity :
    disease.economicImpact.toLowerCase().includes('moderate') ? 'Moderate' as Severity : 'Early' as Severity;
  const severityColor = SEVERITY_COLORS[severity];
  const pathogenColor = PATHOGEN_COLORS[disease.pathogenType];

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl border transition-all duration-200 ${
      expanded ? 'border-emerald-200 dark:border-emerald-700 shadow-md' : 'border-gray-100 dark:border-gray-700 hover:border-gray-200 dark:hover:border-gray-600 hover:shadow-sm'
    }`}>
      <button onClick={onToggle} className="w-full flex items-center justify-between p-4 sm:p-5 text-left">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{CROP_ICONS[disease.crop]}</span>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">{disease.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase" style={{ backgroundColor: pathogenColor }}>
                {disease.pathogenType}
              </span>
              <span className="text-xs text-gray-400 dark:text-gray-500">{disease.crop}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold" style={{ backgroundColor: severityColor + '15', color: severityColor }}>
            {severity}
          </span>
          {expanded ? <ChevronUp className="w-5 h-5 text-gray-400 dark:text-gray-500" /> : <ChevronDown className="w-5 h-5 text-gray-400 dark:text-gray-500" />}
        </div>
      </button>

      {expanded && (
        <div className="px-4 sm:px-5 pb-5 border-t border-gray-50 dark:border-gray-700 pt-4 space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{disease.description}</p>

          <div>
            <h4 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">Key Symptoms</h4>
            <div className="flex flex-wrap gap-1.5">
              {disease.symptoms.map((s, i) => (
                <span key={i} className="px-2.5 py-1 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 rounded-lg text-xs font-medium border border-amber-100 dark:border-amber-800">{s}</span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">Affected Parts</h4>
            <div className="flex flex-wrap gap-1.5">
              {disease.affectedParts.map((p, i) => (
                <span key={i} className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded-lg text-xs font-medium border border-blue-100 dark:border-blue-800">{p}</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <MiniTreatment icon={<FlaskConical className="w-3.5 h-3.5" />} title="Organic" content={disease.treatment.organic} color="emerald" />
            <MiniTreatment icon={<SprayCan className="w-3.5 h-3.5" />} title="Chemical" content={disease.treatment.chemical} color="blue" />
            <MiniTreatment icon={<ShieldCheck className="w-3.5 h-3.5" />} title="Preventive" content={disease.treatment.preventive} color="amber" />
            <MiniTreatment icon={<Leaf className="w-3.5 h-3.5" />} title="Immediate" content={disease.treatment.immediate} color="red" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
              <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Spread Risk</span>
              <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">{disease.spreadRisk}</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
              <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Economic Impact</span>
              <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">{disease.economicImpact}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MiniTreatment({ icon, title, content, color }: { icon: React.ReactNode; title: string; content: string; color: string }) {
  const colors: Record<string, string> = {
    emerald: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300',
    blue: 'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800 text-blue-800 dark:text-blue-300',
    amber: 'bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-800 text-amber-800 dark:text-amber-300',
    red: 'bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-800 text-red-800 dark:text-red-300',
  };
  const cls = colors[color] || colors.emerald;
  const parts = cls.split(' ');

  return (
    <div className={`${parts.slice(0, 3).join(' ')} border rounded-lg p-3`}>
      <div className="flex items-center gap-1.5 mb-1">
        {icon}
        <span className={`text-xs font-semibold ${parts.slice(3).join(' ')}`}>{title}</span>
      </div>
      <p className={`text-xs ${parts.slice(3).join(' ')} opacity-80 leading-relaxed line-clamp-3`}>{content}</p>
    </div>
  );
}
