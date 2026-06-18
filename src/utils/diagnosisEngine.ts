import { Disease, CropType, Severity, searchDiseases, SEVERITY_COLORS, PATHOGEN_COLORS } from '../data/diseases';

export interface DiagnosisResult {
  crop: CropType;
  disease: string;
  pathogen_type: string;
  confidence: number;
  severity: Severity;
  symptoms_observed: string[];
  affected_parts: string[];
  treatment: {
    immediate: string;
    organic: string;
    chemical: string;
    preventive: string;
  };
  spread_risk: string;
  economic_impact: string;
  consult_expert: boolean;
  diseaseId: string;
}

const SYMPTOM_SEVERITY_MAP: Record<string, Severity> = {
  'wilting': 'Severe',
  'wilt': 'Severe',
  'collapse': 'Critical',
  'rapid': 'Severe',
  'death': 'Critical',
  'defoliation': 'Severe',
  'destroy': 'Critical',
  'total': 'Critical',
  'shriveled': 'Moderate',
  'reduced': 'Early',
  'stunted': 'Moderate',
  'yellowing': 'Early',
  'chlorosis': 'Early',
  'spot': 'Early',
  'lesion': 'Moderate',
  'blight': 'Severe',
  'rot': 'Severe',
  'canker': 'Moderate',
  'curl': 'Moderate',
  'mosaic': 'Moderate',
  'pustule': 'Moderate',
  'powdery': 'Moderate',
  'mildew': 'Moderate',
};

function assessSeverity(disease: Disease, selectedSymptoms: string[]): Severity {
  const symptomText = selectedSymptoms.join(' ').toLowerCase();
  let maxSeverity: Severity = 'Early';

  for (const [keyword, severity] of Object.entries(SYMPTOM_SEVERITY_MAP)) {
    if (symptomText.includes(keyword)) {
      const severityOrder: Severity[] = ['Healthy', 'Early', 'Moderate', 'Severe', 'Critical'];
      const currentIdx = severityOrder.indexOf(maxSeverity);
      const newIdx = severityOrder.indexOf(severity);
      if (newIdx > currentIdx) {
        maxSeverity = severity;
      }
    }
  }

  const matchRatio = selectedSymptoms.length / Math.max(disease.symptoms.length, 1);
  if (matchRatio > 0.6 && maxSeverity === 'Early') maxSeverity = 'Moderate';
  if (matchRatio > 0.8 && maxSeverity === 'Moderate') maxSeverity = 'Severe';

  if (disease.economicImpact.toLowerCase().includes('critical')) {
    const severityOrder: Severity[] = ['Healthy', 'Early', 'Moderate', 'Severe', 'Critical'];
    const currentIdx = severityOrder.indexOf(maxSeverity);
    if (currentIdx < 2) maxSeverity = 'Severe';
  }

  return maxSeverity;
}

function calculateConfidence(disease: Disease, selectedSymptoms: string[], keywordInput: string[]): number {
  const matchedSymptoms = disease.symptoms.filter(s =>
    selectedSymptoms.some(sel =>
      s.toLowerCase().includes(sel.toLowerCase()) ||
      sel.toLowerCase().includes(s.toLowerCase().split(' ').slice(0, 3).join(' ').toLowerCase())
    )
  );

  const matchedKeywords = disease.matchingKeywords.filter(k =>
    keywordInput.some(ki =>
      k.toLowerCase().includes(ki.toLowerCase()) || ki.toLowerCase().includes(k.toLowerCase())
    )
  );

  const symptomScore = (matchedSymptoms.length / Math.max(disease.symptoms.length, 1)) * 60;
  const keywordScore = (matchedKeywords.length / Math.max(disease.matchingKeywords.length, 1)) * 25;
  const matchCount = matchedSymptoms.length + matchedKeywords.length;
  const bonus = matchCount >= 3 ? 15 : matchCount >= 2 ? 8 : 0;

  return Math.min(Math.round(symptomScore + keywordScore + bonus), 98);
}

export function diagnose(
  crop: CropType,
  selectedSymptoms: string[],
  additionalKeywords: string[]
): DiagnosisResult[] {
  const matchedDiseases = searchDiseases(crop, [...selectedSymptoms, ...additionalKeywords]);

  if (matchedDiseases.length === 0) {
    return [{
      crop,
      disease: 'Unknown',
      pathogen_type: 'Unknown',
      confidence: 0,
      severity: 'Early',
      symptoms_observed: selectedSymptoms,
      affected_parts: [],
      treatment: { immediate: 'Consult local agricultural officer', organic: 'N/A', chemical: 'N/A', preventive: 'N/A' },
      spread_risk: 'Unknown',
      economic_impact: 'Unknown',
      consult_expert: true,
      diseaseId: 'unknown',
    }];
  }

  return matchedDiseases.map(disease => {
    const confidence = calculateConfidence(disease, selectedSymptoms, additionalKeywords);
    const severity = assessSeverity(disease, selectedSymptoms);
    const consultExpert = severity === 'Severe' || severity === 'Critical' || confidence < 40;

    return {
      crop,
      disease: disease.name,
      pathogen_type: disease.pathogenType,
      confidence,
      severity,
      symptoms_observed: disease.symptoms.filter(s =>
        selectedSymptoms.some(sel =>
          s.toLowerCase().includes(sel.toLowerCase()) ||
          sel.toLowerCase().includes(s.toLowerCase().split(' ').slice(0, 3).join(' ').toLowerCase())
        )
      ),
      affected_parts: disease.affectedParts,
      treatment: disease.treatment,
      spread_risk: disease.spreadRisk,
      economic_impact: disease.economicImpact,
      consult_expert: consultExpert,
      diseaseId: disease.id,
    };
  }).sort((a, b) => b.confidence - a.confidence);
}

export { SEVERITY_COLORS, PATHOGEN_COLORS };
