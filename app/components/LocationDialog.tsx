"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, MapPin, Check } from "lucide-react";
import { useOrder, PICKUP_LOCATIONS } from "../context/OrderContext";

type Props = { open: boolean; onClose: () => void };

export default function LocationDialog({ open, onClose }: Props) {
  const { mode, pickupLocation, setPickupLocation, deliveryAddress, setDeliveryAddress } = useOrder();
  const [mounted, setMounted] = useState(false);
  const [tempAddress, setTempAddress] = useState(deliveryAddress);
  const [tempPickup, setTempPickup] = useState(pickupLocation);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (open) {
      setTempAddress(deliveryAddress);
      setTempPickup(pickupLocation);
    }
  }, [open, deliveryAddress, pickupLocation]);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = original; };
  }, [open]);

  if (!mounted || !open) return null;

  const handleSave = () => {
    if (mode === "pickup") {
      setPickupLocation(tempPickup);
    } else {
      setDeliveryAddress(tempAddress);
    }
    onClose();
  };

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
          background: "white", borderRadius: "8px", width: "100%", maxWidth: "380px",
          maxHeight: "85vh", overflowY: "auto", position: "relative",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid #f0f0f0" }}>
          <h2 style={{ fontWeight: 900, fontSize: "16px", color: "#111" }}>
            {mode === "pickup" ? "Select Restaurant Location" : "Enter Delivery Address"}
          </h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#999", cursor: "pointer" }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: "20px" }}>
          {mode === "pickup" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {PICKUP_LOCATIONS.map((loc) => (
                <button
                  key={loc}
                  onClick={() => setTempPickup(loc)}
                  style={{
                    display: "flex", alignItems: "center", gap: "10px",
                    padding: "12px 14px", borderRadius: "6px", textAlign: "left",
                    border: tempPickup === loc ? "2px solid #E4002B" : "1px solid #e5e5e5",
                    background: tempPickup === loc ? "#fff5f5" : "white",
                    cursor: "pointer", width: "100%",
                  }}
                >
                  <MapPin size={16} color={tempPickup === loc ? "#E4002B" : "#999"} />
                  <span style={{ flex: 1, fontSize: "14px", fontWeight: 600, color: "#222" }}>{loc}</span>
                  {tempPickup === loc && <Check size={16} color="#E4002B" />}
                </button>
              ))}
            </div>
          ) : (
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#666", textTransform: "uppercase", marginBottom: "8px" }}>
                Apna Pura Address Likhein
              </label>
              <textarea
                value={tempAddress}
                onChange={(e) => setTempAddress(e.target.value)}
                placeholder="House #, Street, Area, City"
                rows={3}
                style={{
                  width: "100%", border: "2px solid #e5e5e5", borderRadius: "6px",
                  padding: "10px 12px", fontSize: "14px", outline: "none", resize: "none",
                }}
              />
            </div>
          )}
        </div>

        <div style={{ padding: "16px 20px", borderTop: "1px solid #f0f0f0" }}>
          <button
            onClick={handleSave}
            disabled={mode === "delivery" && !tempAddress.trim()}
            style={{
              width: "100%", background: "#E4002B", color: "white", fontWeight: 900,
              fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.05em",
              padding: "12px", borderRadius: "6px", border: "none", cursor: "pointer",
              opacity: mode === "delivery" && !tempAddress.trim() ? 0.5 : 1,
            }}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(content, document.body);
}
