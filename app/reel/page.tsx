"use client";
import { useEffect, useRef, useState } from "react";
const SLIDES = [
  { kicker: "CLÍNICA DE ESTÉTICA", lines: ["Agenda cheia", "não é sinônimo", "de caixa", "organizado."], accent: 3 },
  { kicker: "O PROBLEMA", lines: ["A paciente falta.", "A parcela vence.", "E o controle fica", "no caderno."], accent: 3 },
  { kicker: "FLUXO AZUL", lines: ["Horários", "confirmados.", "Parcelas pagas,", "a vencer e", "em atraso."], accent: 1 },
  { kicker: "SEM IA", lines: ["Scripts prontos", "para você revisar", "e enviar pelo", "seu WhatsApp."], accent: 0 },
  { kicker: "TESTE GRÁTIS", lines: ["14 dias grátis,", "sem cartão.", "", "fluxo.vendaazul", ".com.br"], accent: 0 },
];
const DUR = 3200;
const cta = (ctx: CanvasRenderingContext2D, W: number) => {
  ctx.fillStyle = "#2563eb";
  ctx.beginPath(); ctx.roundRect((W - 620) / 2, 1420, 620, 104, 52); ctx.fill();
  ctx.fillStyle = "#ffffff"; ctx.font = "700 46px Arial, sans-serif";
  ctx.fillText("Link na bio", W / 2, 1488);
};
const draw = (ctx: CanvasRenderingContext2D, t: number) => {
  const W = 1080, H = 1920;
  const idx = Math.min(SLIDES.length - 1, Math.floor(t / DUR));
  const local = (t - idx * DUR) / DUR;
  const slide = SLIDES[idx];
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#020617"); grad.addColorStop(0.6, "#0a1128"); grad.addColorStop(1, "#111827");
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(212,175,55,0.35)"; ctx.lineWidth = 3;
  ctx.strokeRect(48, 48, W - 96, H - 96);
  const glow = ctx.createRadialGradient(W / 2, 420, 40, W / 2, 420, 560);
  glow.addColorStop(0, "rgba(37,99,235,0.45)"); glow.addColorStop(1, "rgba(37,99,235,0)");
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center";
  ctx.fillStyle = "#d4af37"; ctx.font = "700 44px Arial, sans-serif";
  ctx.fillText(slide.kicker, W / 2, 300);
  ctx.fillRect(W / 2 - 90, 345, 180, 5);
  const alpha = Math.min(1, local / 0.18, (1 - local) / 0.12 + 0.001);
  const rise = (1 - Math.min(1, local / 0.25)) * 50;
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  const startY = 760 - ((slide.lines.length - 4) * 62);
  slide.lines.forEach((line, i) => {
    ctx.fillStyle = i === slide.accent ? "#60a5fa" : "#f8fafc";
    ctx.font = "800 96px Arial, sans-serif";
    ctx.fillText(line, W / 2, startY + i * 124 + rise);
  });
  ctx.globalAlpha = 1;
  if (idx === SLIDES.length - 1) cta(ctx, W);
  ctx.fillStyle = "rgba(248,250,252,0.75)"; ctx.font = "600 40px Arial, sans-serif";
  ctx.fillText("@mentemilionariaemcasa", W / 2, 1760);
  ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(90, 1820, W - 180, 8);
  ctx.fillStyle = "#d4af37";
  ctx.fillRect(90, 1820, (W - 180) * Math.min(1, t / (DUR * SLIDES.length)), 8);
};
export default function ReelPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState("Pronto para gerar");
  const [url, setUrl] = useState<string | null>(null);
  const [ext, setExt] = useState("mp4");
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    let raf = 0; const start = performance.now();
    const loop = (now: number) => { draw(ctx, (now - start) % (DUR * SLIDES.length)); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const gerar = () => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    const types = ["video/mp4;codecs=avc1", "video/mp4", "video/webm;codecs=vp9", "video/webm"];
    const mime = types.find((m) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(m)) || "";
    const rec = new MediaRecorder(canvas.captureStream(30), mime ? { mimeType: mime, videoBitsPerSecond: 8000000 } : undefined);
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      const type = rec.mimeType || mime || "video/webm";
      setExt(type.includes("mp4") ? "mp4" : "webm");
      setUrl(URL.createObjectURL(new Blob(chunks, { type })));
      setStatus("Reel gerado. Baixe o arquivo abaixo.");
    };
    setStatus("Gerando o reel (16 segundos)...");
    rec.start(250);
    const start = performance.now();
    const step = (now: number) => {
      const t = now - start;
      draw(ctx, Math.min(t, DUR * SLIDES.length - 1));
      if (t < DUR * SLIDES.length) requestAnimationFrame(step); else rec.stop();
    };
    requestAnimationFrame(step);
  };
  return (
    <main style={{ background: "#020617", color: "#fff", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", gap: 20, padding: 32, fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: 28, margin: 0 }}>Reel Fluxo Azul — dark AIDA</h1>
      <canvas ref={canvasRef} width={1080} height={1920} style={{ width: 360, height: 640, borderRadius: 24, border: "1px solid #334155" }} />
      <button onClick={gerar} style={{ background: "#2563eb", color: "#fff", border: 0, borderRadius: 999, padding: "16px 32px", fontSize: 18, fontWeight: 700, cursor: "pointer" }}>Gerar reel</button>
      <p>{status}</p>
      {url && <a href={url} download={`reel-fluxo-azul.${ext}`} style={{ background: "#d4af37", color: "#111827", borderRadius: 999, padding: "16px 32px", fontSize: 18, fontWeight: 800, textDecoration: "none" }}>Baixar reel ({ext})</a>}
    </main>
  );
}
