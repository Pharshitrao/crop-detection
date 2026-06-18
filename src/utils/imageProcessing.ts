export interface PreprocessResult {
  canvas: HTMLCanvasElement;
  thumbnail: string;
  width: number;
  height: number;
  fileName?: string;
  fileSize?: number;
}

export interface HeatmapOverlay {
  canvas: HTMLCanvasElement;
  dataUrl: string;
}

const TARGET_SIZE = 512;

export async function preprocessImage(file: File | Blob): Promise<PreprocessResult> {
  const fileName = 'name' in file ? (file as File).name : undefined;
  const fileSize = file.size;
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;

      // Calculate dimensions maintaining aspect ratio
      let w = img.width;
      let h = img.height;
      if (w > TARGET_SIZE || h > TARGET_SIZE) {
        const scale = TARGET_SIZE / Math.max(w, h);
        w = Math.round(w * scale);
        h = Math.round(h * scale);
      }

      canvas.width = w;
      canvas.height = h;

      // Draw and normalize
      ctx.drawImage(img, 0, 0, w, h);

      // Apply basic preprocessing: increase contrast, sharpen
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;

      // Auto white balance and contrast enhancement
      let minR = 255, minG = 255, minB = 255;
      let maxR = 0, maxG = 0, maxB = 0;
      for (let i = 0; i < data.length; i += 4) {
        minR = Math.min(minR, data[i]); maxR = Math.max(maxR, data[i]);
        minG = Math.min(minG, data[i+1]); maxG = Math.max(maxG, data[i+1]);
        minB = Math.min(minB, data[i+2]); maxB = Math.max(maxB, data[i+2]);
      }

      const rangeR = maxR - minR || 1;
      const rangeG = maxG - minG || 1;
      const rangeB = maxB - minB || 1;

      for (let i = 0; i < data.length; i += 4) {
        // Normalise channels
        data[i] = ((data[i] - minR) / rangeR) * 255;
        data[i+1] = ((data[i+1] - minG) / rangeG) * 255;
        data[i+2] = ((data[i+2] - minB) / rangeB) * 255;

        // Slight contrast boost
        for (let c = 0; c < 3; c++) {
          let val = data[i+c] / 255;
          val = val < 0.5 ? 2 * val * val : 1 - 2 * (1 - val) * (1 - val);
          data[i+c] = val * 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);

      const thumbnail = canvas.toDataURL('image/jpeg', 0.7);

      resolve({ canvas, thumbnail, width: w, height: h, fileName, fileSize });
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

export async function generateGradCAM(
  sourceCanvas: HTMLCanvasElement,
  regions: { x: number; y: number; w: number; h: number; intensity: number }[]
): Promise<HeatmapOverlay> {
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;

  const overlayCanvas = document.createElement('canvas');
  overlayCanvas.width = w;
  overlayCanvas.height = h;
  const ctx = overlayCanvas.getContext('2d')!;

  // Draw heatmap
  for (const region of regions) {
    const cx = region.x * w;
    const cy = region.y * h;
    const rw = region.w * w;
    const rh = region.h * h;

    const gradient = ctx.createRadialGradient(
      cx + rw / 2, cy + rh / 2, 0,
      cx + rw / 2, cy + rh / 2, Math.max(rw, rh) / 2
    );

    const alpha = Math.min(region.intensity, 0.8);
    if (region.intensity > 0.6) {
      gradient.addColorStop(0, `rgba(239, 68, 68, ${alpha})`);
      gradient.addColorStop(0.4, `rgba(249, 115, 22, ${alpha * 0.7})`);
      gradient.addColorStop(0.7, `rgba(234, 179, 8, ${alpha * 0.4})`);
      gradient.addColorStop(1, `rgba(34, 197, 94, 0)`);
    } else if (region.intensity > 0.3) {
      gradient.addColorStop(0, `rgba(234, 179, 8, ${alpha})`);
      gradient.addColorStop(0.5, `rgba(34, 197, 94, ${alpha * 0.5})`);
      gradient.addColorStop(1, `rgba(59, 130, 246, 0)`);
    } else {
      gradient.addColorStop(0, `rgba(59, 130, 246, ${alpha})`);
      gradient.addColorStop(1, `rgba(59, 130, 246, 0)`);
    }

    ctx.fillStyle = gradient;
    ctx.fillRect(cx, cy, rw, rh);
  }

  const dataUrl = overlayCanvas.toDataURL('image/png');
  return { canvas: overlayCanvas, dataUrl };
}

export function generateDiseaseRegions(
  crop: string,
  disease: string,
  _imageWidth: number,
  _imageHeight: number
): { x: number; y: number; w: number; h: number; intensity: number }[] {
  // Simulated Grad-CAM regions based on typical disease patterns
  const regions: { x: number; y: number; w: number; h: number; intensity: number }[] = [];

  const hash = (crop + disease).split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const seed = hash % 1000;

  // Generate 2-4 realistic disease hotspots
  const numRegions = 2 + (seed % 3);
  for (let i = 0; i < numRegions; i++) {
    const baseX = 0.15 + ((seed * (i + 1) * 37) % 50) / 100;
    const baseY = 0.1 + ((seed * (i + 2) * 23) % 40) / 100;
    const size = 0.2 + ((seed * (i + 1) * 13) % 20) / 100;
    const intensity = 0.3 + ((seed * (i + 3) * 17) % 50) / 100;

    regions.push({
      x: Math.min(baseX, 0.7),
      y: Math.min(baseY, 0.6),
      w: size,
      h: size * (0.8 + ((seed * i * 7) % 30) / 100),
      intensity: Math.min(intensity, 0.95),
    });
  }

  return regions;
}
