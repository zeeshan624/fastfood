"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ShoppingBag, Minus, Plus, Trash2, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";

type Props = { open: boolean; onClose: () => void };

export default function CartPanel({ open, onClose }: Props) {
  const { items, inc, dec, total, count } = useCart();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll while panel is open
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  const handleViewBucket = () => {
    onClose();
    router.push("/cart");
  };

  if (!mounted || !open) return null;

  const panelContent = (
    <>
      {/* Overlay — fixed to viewport via inline style to avoid any containing-block issues */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          background: "rgba(0,0,0,0.4)",
          zIndex: 9998,
        }}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100vh",
          width: "320px",
          maxWidth: "90vw",
          background: "white",
          zIndex: 9999,
          boxShadow: "-10px 0 30px rgba(0,0,0,0.2)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", borderBottom: "1px solid #f3f3f3" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ display: "flex", gap: "3px" }}>
              {[0, 1, 2].map(i => (
                <span key={i} style={{ width: "16px", height: "5px", background: "#E4002B", borderRadius: "2px" }} />
              ))}
            </div>
            <h2 style={{ fontWeight: 900, color: "#111", fontSize: "16px" }}>
              {count} Item{count !== 1 ? "s" : ""} Added
            </h2>
          </div>
          <button onClick={onClose} style={{ color: "#999", background: "none", border: "none", cursor: "pointer" }}>
            <X size={20} />
          </button>
        </div>

        {/* Empty state */}
        {items.length === 0 ? (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "12px", padding: "16px" }}>
            <ShoppingBag size={48} style={{ color: "#e5e5e5" }} />
            <p style={{ color: "#999", fontWeight: 600, fontSize: "14px" }}>Cart khali hai</p>
            <button
              onClick={onClose}
              style={{
                background: "#E4002B",
                color: "white",
                fontSize: "12px",
                fontWeight: 900,
                textTransform: "uppercase",
                padding: "10px 20px",
                borderRadius: "4px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Menu Dekhein
            </button>
          </div>
        ) : (
          <>
            {/* Items List */}
            <div style={{ flex: 1, overflowY: "auto", padding: "4px 0" }}>
              {items.map(item => (
                <div
                  key={item._id}
                  style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", borderBottom: "1px solid #fafafa" }}
                >
                  <div style={{ width: "56px", height: "56px", borderRadius: "4px", overflow: "hidden", background: "#FFF8F0", flexShrink: 0 }}>
                    <img src={item.imageUrl} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: "14px", fontWeight: 900, color: "#111", lineHeight: 1.2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {item.name}
                    </p>
                    <p style={{ fontSize: "12px", color: "#E4002B", fontWeight: 700, marginTop: "2px" }}>Rs {item.price}</p>

                    <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "6px" }}>
                      <button
                        onClick={() => dec(item._id)}
                        style={{ width: "24px", height: "24px", border: "1px solid #e5e5e5", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", background: "white", cursor: "pointer" }}
                      >
                        {item.quantity === 1 ? <Trash2 size={9} /> : <Minus size={10} />}
                      </button>
                      <span style={{ width: "24px", textAlign: "center", fontSize: "12px", fontWeight: 900, color: "#111" }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => inc(item._id)}
                        style={{ width: "24px", height: "24px", border: "1px solid #e5e5e5", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", background: "white", cursor: "pointer" }}
                      >
                        <Plus size={10} />
                      </button>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px", flexShrink: 0 }}>
                    <p style={{ fontSize: "14px", fontWeight: 900, color: "#111" }}>
                      Rs {item.price * item.quantity}
                    </p>
                    <button style={{ background: "#E4002B", color: "white", fontSize: "9px", fontWeight: 900, textTransform: "uppercase", padding: "4px 8px", borderRadius: "4px", display: "flex", alignItems: "center", gap: "2px", border: "none", cursor: "pointer" }}>
                      DETAILS <ChevronRight size={9} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Bar */}
            <div style={{ borderTop: "1px solid #e5e5e5", background: "white" }}>
              <button
                onClick={handleViewBucket}
                style={{
                  width: "100%",
                  background: "#E4002B",
                  color: "white",
                  fontWeight: 900,
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: "14px" }}>
                  {count} Items &nbsp;|&nbsp; Rs {total}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  View Bucket <ChevronRight size={16} />
                </span>
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );

  return createPortal(panelContent, document.body);
}
