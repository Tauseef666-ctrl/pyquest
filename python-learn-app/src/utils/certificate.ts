function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return 'CERT-' + Math.abs(hash).toString(16).padStart(8, '0').toUpperCase();
}

function drawBackground(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  const gradient = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.7);
  gradient.addColorStop(0, '#0f1923');
  gradient.addColorStop(1, '#070b10');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#00ff9c';
  ctx.lineWidth = 3;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  ctx.strokeStyle = '#00ff9c22';
  ctx.lineWidth = 1;
  ctx.strokeRect(30, 30, w - 60, h - 60);

  for (let i = 0; i < 60; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle = `rgba(0, 255, 156, ${Math.random() * 0.08})`;
    ctx.fillRect(x, y, 1, 1);
  }
}

function drawCornerAccents(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  ctx.strokeStyle = '#00ff9c';
  ctx.lineWidth = 2;
  const s = 30;
  const g = 25;

  ctx.beginPath();
  ctx.moveTo(g, g + s); ctx.lineTo(g, g); ctx.lineTo(g + s, g);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(w - g - s, g); ctx.lineTo(w - g, g); ctx.lineTo(w - g, g + s);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(g, h - g - s); ctx.lineTo(g, h - g); ctx.lineTo(g + s, h - g);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(w - g - s, h - g); ctx.lineTo(w - g, h - g); ctx.lineTo(w - g, h - g - s);
  ctx.stroke();
}

interface CertOptions {
  name: string;
  type: 'core' | 'boss';
  totalXP: number;
  date: string;
}

export function generateCertificate(options: CertOptions): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  const w = 800;
  const h = 600;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  drawBackground(ctx, w, h);
  drawCornerAccents(ctx, w, h);

  ctx.textAlign = 'center';

  ctx.fillStyle = '#00ff9c';
  ctx.font = 'bold 36px monospace';
  ctx.fillText('Certificate of Completion', w / 2, 90);

  ctx.fillStyle = '#39d6ff';
  ctx.font = '20px monospace';
  ctx.fillText('PyQuest', w / 2, 130);

  ctx.fillStyle = '#ffffff66';
  ctx.font = '14px monospace';
  ctx.fillText('This certifies that', w / 2, 195);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 32px monospace';
  ctx.fillText(options.name, w / 2, 245);

  ctx.fillStyle = '#00ff9ccc';
  ctx.font = '18px monospace';
  const typeLabel = options.type === 'core' ? 'Core Curriculum' : 'Boss Conqueror';
  ctx.fillText(`has completed the ${typeLabel}`, w / 2, 290);

  ctx.fillStyle = '#ffffff66';
  ctx.font = '14px monospace';
  ctx.fillText(`Date: ${options.date}`, w / 2, 360);

  ctx.fillStyle = '#39d6ff';
  ctx.font = '16px monospace';
  ctx.fillText(`Total XP Earned: ${options.totalXP}`, w / 2, 400);

  const certId = simpleHash(options.name + options.date + options.type);
  ctx.fillStyle = '#ffffff44';
  ctx.font = '11px monospace';
  ctx.fillText(`ID: ${certId}`, w / 2, 450);

  ctx.fillStyle = '#00ff9c33';
  ctx.font = '10px monospace';
  ctx.fillText('verified by PyQuest', w / 2, 560);

  return canvas;
}

export function downloadCertificate(canvas: HTMLCanvasElement, filename: string): void {
  const link = document.createElement('a');
  link.download = filename.endsWith('.png') ? filename : `${filename}.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
