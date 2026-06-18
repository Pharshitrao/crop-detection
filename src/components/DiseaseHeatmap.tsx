import { useEffect, useState } from 'react';
import { MapPin, Plus, Loader2, WifiOff } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useGeolocation } from '../hooks/useGeolocation';
import { useOffline } from '../hooks/useOffline';
import { CROP_ICONS, SEVERITY_COLORS, type Severity } from '../data/diseases';

interface DiseaseReport {
  id: string;
  created_at: string;
  crop: string;
  disease: string;
  severity: string;
  latitude: number;
  longitude: number;
  location_name: string;
  notes: string;
}

const KARNATAKA_DISTRICTS = [
  { name: 'Bengaluru Urban', lat: 12.9716, lng: 77.5946 },
  { name: 'Bengaluru Rural', lat: 12.75, lng: 77.48 },
  { name: 'Mysuru', lat: 12.2958, lng: 76.6394 },
  { name: 'Mandya', lat: 12.5218, lng: 76.8951 },
  { name: 'Hassan', lat: 13.0072, lng: 76.0969 },
  { name: 'Tumakuru', lat: 13.3379, lng: 77.1173 },
  { name: 'Dharwad', lat: 15.4590, lng: 75.0175 },
  { name: 'Belagavi', lat: 15.8522, lng: 74.4977 },
  { name: 'Raichur', lat: 16.2076, lng: 77.3463 },
  { name: 'Gulbarga', lat: 17.3297, lng: 76.8343 },
  { name: 'Dakshina Kannada', lat: 12.8436, lng: 75.2479 },
  { name: 'Shimoga', lat: 13.9272, lng: 75.5679 },
  { name: 'Chitradurga', lat: 14.2275, lng: 76.4003 },
  { name: 'Bellary', lat: 15.1394, lng: 76.9214 },
  { name: 'Chikkamagaluru', lat: 13.3177, lng: 75.7739 },
  { name: 'Kodagu', lat: 12.3375, lng: 75.8069 },
];

export default function DiseaseHeatmap() {
  const [reports, setReports] = useState<DiseaseReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedDistrict, setSelectedDistrict] = useState(KARNATAKA_DISTRICTS[0]);
  const [formCrop, setFormCrop] = useState('Rice');
  const [formDisease, setFormDisease] = useState('');
  const [formSeverity, setFormSeverity] = useState('Moderate');
  const [formNotes, setFormNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { position, requestPosition, loading: geoLoading } = useGeolocation();
  const { isOnline } = useOffline();

  useEffect(() => {
    requestPosition();
    fetchReports();
  }, []);

  async function fetchReports() {
    setLoading(true);
    try {
      const { data } = await supabase
        .from('disease_reports')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(200);
      setReports((data || []) as DiseaseReport[]);
    } catch {
      // Use empty data on error
    }
    setLoading(false);
  }

  async function submitReport() {
    if (!formDisease) return;
    setSubmitting(true);
    try {
      const lat = position?.latitude || selectedDistrict.lat + (Math.random() - 0.5) * 0.2;
      const lng = position?.longitude || selectedDistrict.lng + (Math.random() - 0.5) * 0.2;

      await supabase.from('disease_reports').insert({
        crop: formCrop,
        disease: formDisease,
        severity: formSeverity,
        latitude: lat,
        longitude: lng,
        location_name: selectedDistrict.name,
        notes: formNotes,
        reporter_id: 'demo',
      });

      setShowReportModal(false);
      setFormDisease('');
      setFormNotes('');
      fetchReports();
    } catch {
      // Silently fail
    }
    setSubmitting(false);
  }

  // Generate heatmap dots from reports and districts
  const heatmapDots = [...reports, ...KARNATAKA_DISTRICTS.map(d => ({
    id: `dist-${d.name}`,
    created_at: new Date().toISOString(),
    crop: 'Rice',
    disease: 'Sample Report',
    severity: 'Early',
    latitude: d.lat + (Math.random() - 0.5) * 0.3,
    longitude: d.lng + (Math.random() - 0.5) * 0.3,
    location_name: d.name,
    notes: '',
  }))].slice(0, 60);

  const mapBounds = { minLat: 11.5, maxLat: 18.0, minLng: 74.0, maxLng: 78.5 };

  function projectToMap(lat: number, lng: number) {
    const x = ((lng - mapBounds.minLng) / (mapBounds.maxLng - mapBounds.minLng)) * 100;
    const y = ((mapBounds.maxLat - lat) / (mapBounds.maxLat - mapBounds.minLat)) * 100;
    return { x: `${x}%`, y: `${y}%` };
  }

  const SEVERITY_LEVELS: Record<string, number> = { Early: 1, Moderate: 2, Severe: 3, Critical: 4 };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Disease Outbreak Map</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Real-time disease reports across Karnataka</p>
        </div>
        <button
          onClick={() => setShowReportModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-500 shadow-md shadow-emerald-500/20 transition-all"
        >
          <Plus className="w-4 h-4" /> Report Disease
        </button>
      </div>

      {!isOnline && (
        <div className="flex items-center gap-2 px-4 py-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800 rounded-xl mb-6">
          <WifiOff className="w-5 h-5 text-amber-600" />
          <p className="text-sm text-amber-700 dark:text-amber-400">Offline mode — showing cached data</p>
        </div>
      )}

      {/* Map */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
        <div className="relative aspect-[4/3] bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
          {/* Karnataka outline (simplified SVG) */}
          <svg className="absolute inset-0 w-full h-full opacity-20 dark:opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M 35 10 L 50 8 L 65 12 L 72 18 L 78 25 L 80 35 L 76 45 L 70 52 L 65 58 L 60 65 L 55 72 L 48 78 L 40 82 L 32 78 L 25 72 L 22 65 L 18 55 L 20 45 L 24 38 L 28 30 L 32 22 L 35 10 Z"
              fill="none" stroke="currentColor" strokeWidth="0.5" className="text-emerald-700 dark:text-emerald-500" />
          </svg>

          {/* Heatmap dots */}
          {heatmapDots.map((report) => {
            const pos = projectToMap(report.latitude, report.longitude);
            const level = SEVERITY_LEVELS[report.severity as keyof typeof SEVERITY_LEVELS] || 1;
            const color = SEVERITY_COLORS[report.severity as Severity] || '#6b7280';
            const size = 8 + level * 6;

            return (
              <div
                key={report.id}
                className="absolute group cursor-pointer"
                style={{ left: pos.x, top: pos.y, transform: 'translate(-50%, -50%)' }}
              >
                <div
                  className="rounded-full animate-pulse"
                  style={{
                    width: size,
                    height: size,
                    backgroundColor: color,
                    opacity: 0.4 + level * 0.1,
                    boxShadow: `0 0 ${size}px ${color}80`,
                  }}
                />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10 shadow-xl">
                  <span className="font-semibold">{report.disease}</span>
                  <br />
                  <span className="text-gray-300">{report.crop} | {report.severity}</span>
                  <br />
                  <span className="text-gray-400">{report.location_name}</span>
                </div>
              </div>
            );
          })}

          {/* Legend */}
          <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl p-3 border border-gray-200 dark:border-gray-600 shadow-lg">
            <p className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Severity</p>
            <div className="flex items-center gap-3">
              {(['Early', 'Moderate', 'Severe', 'Critical'] as Severity[]).map(s => (
                <div key={s} className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: SEVERITY_COLORS[s] }} />
                  <span className="text-[10px] text-gray-600 dark:text-gray-300">{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* District labels */}
          {KARNATAKA_DISTRICTS.slice(0, 8).map(d => {
            const pos = projectToMap(d.lat, d.lng);
            return (
              <span
                key={d.name}
                className="absolute text-[9px] font-medium text-emerald-700/60 dark:text-emerald-400/40 pointer-events-none"
                style={{ left: pos.x, top: pos.y, transform: 'translate(-50%, -200%)' }}
              >
                {d.name}
              </span>
            );
          })}
        </div>
      </div>

      {/* Recent reports list */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Reports</h3>
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
          </div>
        ) : reports.length === 0 ? (
          <p className="text-gray-400 dark:text-gray-500 text-center py-8">No reports yet. Be the first to report a disease sighting!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {reports.slice(0, 12).map(r => (
              <div key={r.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 hover:shadow-sm transition-all">
                <div className="flex items-start gap-2">
                  <span className="text-lg">{CROP_ICONS[r.crop as keyof typeof CROP_ICONS] || '?'}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{r.disease}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className="px-1.5 py-0.5 rounded text-[10px] font-bold"
                        style={{ backgroundColor: (SEVERITY_COLORS[r.severity as Severity] || '#6b7280') + '15', color: SEVERITY_COLORS[r.severity as Severity] || '#6b7280' }}
                      >
                        {r.severity}
                      </span>
                      <span className="text-xs text-gray-400">{r.crop}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1.5 text-xs text-gray-400">
                      <MapPin className="w-3 h-3" />
                      {r.location_name}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl border border-gray-200 dark:border-gray-700">
            <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-700">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Report Disease Sighting</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Help farmers in your area stay informed</p>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">District</label>
                <select
                  value={selectedDistrict.name}
                  onChange={e => { const d = KARNATAKA_DISTRICTS.find(x => x.name === e.target.value); if (d) setSelectedDistrict(d); }}
                  className="w-full px-3 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                >
                  {KARNATAKA_DISTRICTS.map(d => <option key={d.name} value={d.name}>{d.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Crop</label>
                <select value={formCrop} onChange={e => setFormCrop(e.target.value)} className="w-full px-3 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400">
                  {['Rice', 'Wheat', 'Tomato', 'Potato', 'Maize', 'Cotton', 'Soybean', 'Sugarcane'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Disease Name</label>
                <input value={formDisease} onChange={e => setFormDisease(e.target.value)} placeholder="e.g., Rice Blast, Late Blight..." className="w-full px-3 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Severity</label>
                <div className="flex gap-2">
                  {(['Early', 'Moderate', 'Severe', 'Critical'] as const).map(s => (
                    <button key={s} onClick={() => setFormSeverity(s)} className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
                      formSeverity === s ? 'text-white shadow-sm' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                    }`} style={formSeverity === s ? { backgroundColor: SEVERITY_COLORS[s] } : {}}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Notes</label>
                <textarea value={formNotes} onChange={e => setFormNotes(e.target.value)} rows={2} placeholder="Additional observations..." className="w-full px-3 py-2.5 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 resize-none" />
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <MapPin className="w-3 h-3" />
                {geoLoading ? 'Getting location...' : position ? `Lat: ${position.latitude.toFixed(4)}, Lng: ${position.longitude.toFixed(4)}` : 'Using district center'}
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-end gap-3">
              <button onClick={() => setShowReportModal(false)} className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-all">Cancel</button>
              <button onClick={submitReport} disabled={!formDisease || submitting} className="px-5 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-xl hover:bg-emerald-500 shadow-md shadow-emerald-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                {submitting ? 'Submitting...' : 'Submit Report'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
