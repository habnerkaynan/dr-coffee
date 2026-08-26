"use client";

import { useEffect, useRef } from "react";
import QRCode from "qrcode";

export default function PixQRCode({ text }: { text: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, text, {
      errorCorrectionLevel: "M",
      margin: 2,
      scale: 6,
      color: { dark: "#0a0a0a", light: "#ffffff" },
    }).catch((err) => {
      console.error("Failed to render Pix QR code", err);
    });
  }, [text]);

  return <canvas ref={canvasRef} />;
}
