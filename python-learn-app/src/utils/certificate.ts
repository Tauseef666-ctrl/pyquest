// Printable completion certificates (canvas) in the PyQuest blue/yellow palette.
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return "CERT-" + Math.abs(hash).toString(16).padStart(8, "0").toUpperCase();
}

export interface CertOptions {
  name: string;
  type: "core" | "mastery" | "bosses";
  totalXP: number;
  date: string;
  id?: string;
}

export function certificateTitle(type: CertOptions["type"]): string {
  if (type === "core") return "Core Curriculum";
  if (type === "mastery") return "Mastery Track";
  return "Boss Arena Conqueror";
}

export function generateCertificate(options: CertOptions): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  const w = 1000;
  const h = 700;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  const bg = ctx.createRadialGradient(
    w / 2,
    h * 0.38,
    40,
    w / 2,
    h / 2,
    w * 0.75,
  );
  bg.addColorStop(0, "#17243f");
  bg.addColorStop(1, "#0b1120");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Border frame
  ctx.strokeStyle = "#4B8BBE";
  ctx.lineWidth = 4;
  ctx.strokeRect(26, 26, w - 52, h - 52);
  ctx.strokeStyle = "rgba(255,212,59,0.35)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(40, 40, w - 80, h - 80);

  // Corner accents
  ctx.strokeStyle = "#FFD43B";
  ctx.lineWidth = 3;
  const s = 34;
  const g = 28;
  const corners: [number, number, number, number][] = [
    [g, g, 1, 1],
    [w - g, g, -1, 1],
    [g, h - g, 1, -1],
    [w - g, h - g, -1, -1],
  ];
  for (const [x, y, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x + dx * s, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + dy * s);
    ctx.stroke();
  }

  // Emblem: white disc + two-tone snake blocks
  const cx = w / 2;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(cx, 128, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#3776AB";
  ctx.fillRect(cx - 20, 100, 22, 22);
  ctx.fillRect(cx - 20, 118, 34, 14);
  ctx.fillStyle = "#FFD43B";
  ctx.fillRect(cx - 2, 134, 22, 22);
  ctx.fillRect(cx - 14, 146, 34, 14);

  ctx.textAlign = "center";
  ctx.fillStyle = "#FFD43B";
  ctx.font = "800 34px Manrope, sans-serif";
  ctx.fillText("Certificate of Completion", cx, 230);

  ctx.fillStyle = "#93c5fd";
  ctx.font = "700 16px Manrope, sans-serif";
  ctx.fillText("PYQUEST · LEARN PYTHON BY QUESTING", cx, 262);

  ctx.fillStyle = "rgba(226,232,240,0.72)";
  ctx.font = "500 17px Manrope, sans-serif";
  ctx.fillText("This certifies that", cx, 330);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 46px Manrope, sans-serif";
  ctx.fillText(options.name || "Learner", cx, 390, w - 160);

  ctx.fillStyle = "rgba(226,232,240,0.85)";
  ctx.font = "600 20px Manrope, sans-serif";
  ctx.fillText(`has completed the ${certificateTitle(options.type)}`, cx, 436);

  ctx.strokeStyle = "rgba(99,179,240,0.4)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - 220, 470);
  ctx.lineTo(cx + 220, 470);
  ctx.stroke();

  ctx.fillStyle = "rgba(226,232,240,0.7)";
  ctx.font = "500 16px Manrope, sans-serif";
  ctx.fillText(`Date: ${options.date}`, cx - 130, 512);
  ctx.fillText(`Total XP: ${options.totalXP.toLocaleString()}`, cx + 130, 512);

  ctx.fillStyle = "#FFD43B";
  ctx.font = "600 15px Manrope, sans-serif";
  ctx.fillText(
    `Certificate ID: ${options.id ?? simpleHash(options.name + options.date + options.type)}`,
    cx,
    566,
  );

  ctx.fillStyle = "rgba(226,232,240,0.45)";
  ctx.font = "500 13px Manrope, sans-serif";
  ctx.fillText(
    "Issued offline by PyQuest · verify in Profile → Certificates",
    cx,
    632,
  );

  return canvas;
}

export function downloadCertificate(
  canvas: HTMLCanvasElement,
  filename: string,
): void {
  const link = document.createElement("a");
  link.download = filename.endsWith(".png") ? filename : `${filename}.png`;
  link.href = canvas.toDataURL("image/png");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
