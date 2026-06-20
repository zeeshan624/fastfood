"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, Minus, Plus, ChevronRight } from "lucide-react";
import { useCart } from "../context/CartContext";

type Item = {
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
};

export default function ItemModal({ item, onClose }: { item: Item; onClose: () => void }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Only render portal after client mount (avoids SSR mismatch)
  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll while modal is open
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, []);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      add({ _id: item._id, name: item.name, price: item.price, imageUrl: item.imageUrl });
    }
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 900);
  };

  if (!mounted) return null;

  const modalContent = (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0,0,0,0.6)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "white",
          borderRadius: "8px",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
          width: "100%",
          maxWidth: "340px",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top red stripes */}
        <div style={{ display: "flex", gap: "3px", padding: "16px 16px 0" }}>
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ width: "20px", height: "5px", background: "#E4002B", borderRadius: "2px" }} />
          ))}
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            zIndex: 10,
            background: "#E4002B",
            color: "white",
            width: "28px",
            height: "28px",
            borderRadius: "4px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "none",
            cursor: "pointer",
          }}
        >
          <X size={16} />
        </button>

        {/* Image */}
        <div style={{ height: "180px", background: "#FFF8F0", overflow: "hidden", marginTop: "8px" }}>
          <img src={item.imageUrl} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>

        {/* Content */}
        <div style={{ padding: "16px", textAlign: "center" }}>
          <h3 style={{ fontWeight: 900, color: "#111", fontSize: "18px", marginBottom: "4px" }}>{item.name}</h3>
          <p style={{ fontSize: "12px", color: "#666", lineHeight: "1.4", marginBottom: "16px", padding: "0 8px" }}>
            {item.description || "Deliciously crafted with Fast Food's secret blend of herbs and spices."}
          </p>

          {/* Qty selector */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", marginBottom: "16px" }}>
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              style={{
                width: "32px",
                height: "32px",
                border: "2px solid #e5e5e5",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "white",
                cursor: "pointer",
              }}
            >
              <Minus size={14} />
            </button>
            <span style={{ fontWeight: 900, fontSize: "18px", width: "24px", textAlign: "center" }}>{qty}</span>
            <button
              onClick={() => setQty((q) => q + 1)}
              style={{
                width: "32px",
                height: "32px",
                border: "2px solid #e5e5e5",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "white",
                cursor: "pointer",
              }}
            >
              <Plus size={14} />
            </button>
          </div>

          {/* Add to Bucket button */}
          <button
            onClick={handleAdd}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "12px",
              borderRadius: "4px",
              fontWeight: 900,
              fontSize: "13px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              color: "white",
              background: added ? "#16a34a" : "#E4002B",
              border: "none",
              cursor: "pointer",
            }}
          >
            {added ? (
              "✓ Added to Bucket!"
            ) : (
              <>
                <span>RS {item.price * qty}</span>
                <span style={{ opacity: 0.5 }}>|</span>
                ADD TO BUCKET
                <ChevronRight size={16} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
