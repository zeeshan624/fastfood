"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
};

export default function InfoDialog({ open, onClose, title, children }: Props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = original; };
  }, [open]);

  if (!mounted || !open) return null;

  const content = (
    <div
      style={{
        position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
        background: "rgba(0,0,0,0.5)", zIndex: 9999,
        display: "flex", alignItems: "center", justifyContent: "center", padding: "16px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "white", borderRadius: "8px", width: "100%", maxWidth: "420px",
          maxHeight: "80vh", overflowY: "auto", position: "relative",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid #f0f0f0", position: "sticky", top: 0, background: "white" }}>
          <h2 style={{ fontWeight: 900, fontSize: "16px", color: "#111" }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#999", cursor: "pointer" }}>
            <X size={20} />
          </button>
        </div>
        <div style={{ padding: "20px", fontSize: "14px", color: "#444", lineHeight: 1.6 }}>
          {children}
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}
