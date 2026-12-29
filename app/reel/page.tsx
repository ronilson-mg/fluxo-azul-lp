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
  ctx.fillRect(W / 2 - 310, 1420, 620, 104);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 46px sans-serif";
  ctx.fillText("Link na bio", W / 2, 1474);
};
const draw = (ctx: CanvasRenderingContext2D, t: number) => {
  const W = 1080;
  const H = 1920;
  const idx = Math.min(SLIDES.length - 1, Math.floor(t / DUR));
  const slide = SLIDES[idx];
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#050914";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, W - 96, H - 96);
  ctx.fillStyle = "#12295e";
  ctx.beginPath();
  ctx.arc(W / 2, 420, 300, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#d4af37";
  ctx.font = "bold 46px sans-serif";
  ctx.fillText(slide.kicker, W / 2, 300);
  ctx.fillRect(W / 2 - 90, 350, 180, 6);
  const startY = 780 - (slide.lines.length - 4) * 62;
  slide.lines.forEach((line, i) => {
    ctx.fillStyle = i === slide.accent ? "#60a5fa" : "#ffffff";
    ctx.font = "bold 94px sans-serif";
    ctx.fillText(line, W / 2, startY + i * 124);
  });
  if (idx === SLIDES.length - 1) cta(ctx, W);
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "bold 40px sans-serif";
  ctx.fillText("@mentemilionariaemcasa", W / 2, 1740);
  ctx.fillStyle = "#334155";
  ctx.fillRect(90, 1820, W - 180, 10);
  ctx.fillStyle = "#d4af37";
  ctx.fillRect(90, 1820, (W - 180) * Math.min(1, t / (DUR * SLIDES.length)), 10);
};
export default function ReelPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState("Pronto para gerar");
  const [url, setUrl] = useState<string | null>(null);
  const [ext, setExt] = useState("mp4");
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const start = Date.now();
    draw(ctx, 1600);
    const id = setInterval(() => draw(ctx, (Date.now() - start) % (DUR * SLIDES.length)), 100);
    return () => clearInterval(id);
  }, []);
  const gerar = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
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
    const start = Date.now();
    draw(ctx, 0);
    rec.start(250);
    const id = setInterval(() => {
      const t = Date.now() - start;
      draw(ctx, Math.min(t, DUR * SLIDES.length - 1));
      if (t >= DUR * SLIDES.length) { clearInterval(id); rec.stop(); }
    }, 33);
  };
  return (
    <main style={{ background: "#020617", color: "#fff", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", gap: 20, padding: 32, fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 28, margin: 0 }}>Reel Fluxo Azul dark AIDA</h1>
      <canvas ref={canvasRef} width={1080} height={1920} style={{ width: 360, height: 640, borderRadius: 24, border: "1px solid #334155" }} />
      <button onClick={gerar} style={{ background: "#2563eb", color: "#fff", border: 0, borderRadius: 999, padding: "16px 32px", fontSize: 18, fontWeight: 700, cursor: "pointer" }}>Gerar reel</button>
      <p>{status}</p>
      {url && <a href={url} download={`reel-fluxo-azul.${ext}`} style={{ background: "#d4af37", color: "#111827", borderRadius: 999, padding: "16px 32px", fontSize: 18, fontWeight: 800, textDecoration: "none" }}>Baixar reel ({ext})</a>}
    </main>
  );
}
