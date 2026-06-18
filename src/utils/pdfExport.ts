import jsPDF from 'jspdf';
import type { DiagnosisResult } from './diagnosisEngine';

export function exportDiagnosisPDF(result: DiagnosisResult): void {
  const doc = new jsPDF();
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentW = pageW - margin * 2;
  let y = 20;

  // Header
  doc.setFillColor(5, 150, 105);
  doc.rect(0, 0, pageW, 45, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('CropClinic Diagnosis Report', margin, 28);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`, margin, 38);

  y = 60;
  doc.setTextColor(30, 30, 30);

  // Disease overview box
  doc.setFillColor(240, 253, 244);
  doc.roundedRect(margin, y, contentW, 40, 3, 3, 'F');
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(5, 150, 105);
  doc.text(result.disease, margin + 10, y + 15);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(60, 60, 60);
  doc.text(`Crop: ${result.crop}  |  Pathogen: ${result.pathogen_type}  |  Severity: ${result.severity}`, margin + 10, y + 28);
  doc.text(`Confidence: ${result.confidence}%`, margin + 10, y + 36);

  y += 50;

  // Symptoms
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 30, 30);
  doc.text('Symptoms Observed', margin, y);
  y += 8;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(60, 60, 60);
  result.symptoms_observed.forEach(s => {
    doc.text(`  • ${s}`, margin, y);
    y += 6;
  });

  y += 4;
  doc.setFontSize(10);
  doc.text(`Affected Parts: ${result.affected_parts.join(', ')}`, margin, y);
  y += 12;

  // Treatments
  const treatments = [
    { title: 'Immediate Action', content: result.treatment.immediate, color: [220, 38, 38] as const },
    { title: 'Organic Treatment', content: result.treatment.organic, color: [5, 150, 105] as const },
    { title: 'Chemical Treatment', content: result.treatment.chemical, color: [37, 99, 235] as const },
    { title: 'Preventive Measures', content: result.treatment.preventive, color: [180, 83, 9] as const },
  ];

  for (const t of treatments) {
    if (y > 250) {
      doc.addPage();
      y = 20;
    }

    doc.setFillColor(t.color[0], t.color[1], t.color[2]);
    doc.roundedRect(margin, y, 4, 10, 1, 1, 'F');
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(t.color[0], t.color[1], t.color[2]);
    doc.text(t.title, margin + 10, y + 7);
    y += 12;

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(60, 60, 60);
    const lines = doc.splitTextToSize(t.content, contentW - 10);
    lines.forEach((line: string) => {
      if (y > 275) {
        doc.addPage();
        y = 20;
      }
      doc.text(line, margin + 10, y);
      y += 5;
    });
    y += 6;
  }

  // Risk & Impact
  if (y > 240) { doc.addPage(); y = 20; }
  doc.setFillColor(245, 245, 245);
  doc.roundedRect(margin, y, contentW, 30, 3, 3, 'F');
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 30, 30);
  doc.text('Spread Risk', margin + 10, y + 10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(60, 60, 60);
  doc.text(doc.splitTextToSize(result.spread_risk, contentW / 2 - 15)[0], margin + 10, y + 20);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(30, 30, 30);
  doc.text('Economic Impact', margin + contentW / 2 + 5, y + 10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(60, 60, 60);
  doc.text(doc.splitTextToSize(result.economic_impact, contentW / 2 - 15)[0], margin + contentW / 2 + 5, y + 20);

  y += 40;

  // Footer
  if (y > 270) { doc.addPage(); y = 20; }
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text('CropClinic - AI-assisted crop disease diagnosis for Karnataka, India', margin, y);
  doc.text('For accurate diagnosis, consult your local Krishi Vigyan Kendra', margin, y + 5);

  if (result.consult_expert) {
    doc.setTextColor(220, 38, 38);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('EXPERT CONSULTATION RECOMMENDED', margin, y + 14);
  }

  doc.save(`CropClinic-${result.crop}-${result.disease.replace(/\s+/g, '-')}.pdf`);
}
