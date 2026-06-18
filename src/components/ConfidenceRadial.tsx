import { SEVERITY_COLORS, type Severity } from '../data/diseases';

interface ConfidenceRadialProps {
  confidence: number;
  disease: string;
  severity: string;
}

export default function ConfidenceRadial({ confidence, disease, severity }: ConfidenceRadialProps) {
  const severityColor = SEVERITY_COLORS[severity as Severity] || '#6b7280';
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (confidence / 100) * circumference;

  const color = confidence >= 80 ? '#10b981' : confidence >= 50 ? '#f59e0b' : '#ef4444';

  return (
    <div className="flex flex-col items-center p-4">
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r="40" fill="none" stroke="currentColor" strokeWidth="6"
            className="text-gray-100 dark:text-gray-700" />
          <circle cx="48" cy="48" r="40" fill="none" stroke={color} strokeWidth="6"
            strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 1s ease-out' }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-gray-900 dark:text-white">{confidence}%</span>
        </div>
      </div>
      <p className="text-xs font-semibold text-gray-900 dark:text-white mt-2 text-center leading-tight">{disease}</p>
      <span
        className="mt-1 px-2 py-0.5 rounded text-[10px] font-bold"
        style={{ backgroundColor: severityColor + '20', color: severityColor }}
      >
        {severity}
      </span>
    </div>
  );
}
