"use client";
import { MapPin, ClipboardList, UtensilsCrossed, X } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import InfoDialog from "./InfoDialog";

type Props = { open: boolean; onClose: () => void };

export default function Sidebar({ open, onClose }: Props) {
  const [mounted, setMounted] = useState(false);
  const [portalReady, setPortalReady] = useState(false);
  const [visible, setVisible] = useState(false);

  const [activeInfo, setActiveInfo] = useState<null | "privacy" | "terms" | "contact" | "restaurantLocation">(null);

  useEffect(() => setPortalReady(true), []);

  useEffect(() => {
    if (open) {
      setMounted(true);
      requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleTransitionEnd = () => {
    if (!open) setMounted(false);
  };

  if (!portalReady || !mounted) return null;

  const sidebarContent = (
    <>
      {/* Overlay */}
      <div
        style={{
          position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh",
          background: "rgba(0,0,0,0.4)", zIndex: 9998,
          opacity: visible ? 1 : 0, transition: "opacity 300ms ease-in-out",
        }}
        onClick={onClose}
      />

      {/* Sidebar Panel */}
      <div
        onTransitionEnd={handleTransitionEnd}
        style={{
          position: "fixed", top: 0, bottom: 0, left: 0, width: "260px",
          background: "#F7F8FA", zIndex: 9999,
          boxShadow: "10px 0 30px rgba(0,0,0,0.2)",
          display: "flex", flexDirection: "column", overflowY: "auto",
          transform: visible ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 300ms ease-in-out",
        }}
      >
        {/* Header: Close only (Login removed) */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "16px" }}>
          <button onClick={onClose} style={{ color: "#999", background: "none", border: "none", cursor: "pointer" }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ height: "1px", background: "#e5e5e5", margin: "0 16px" }} />

        {/* Main Nav Links */}
        <div style={{ display: "flex", flexDirection: "column", padding: "12px 0" }}>
          {/* Restaurant Location → opens simple info dialog (just addresses) */}
          <button
            onClick={() => { setActiveInfo("restaurantLocation"); }}
            style={{
              display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px",
              fontSize: "16px", fontWeight: 600, color: "#222", background: "none", border: "none",
              cursor: "pointer", textAlign: "left", width: "100%",
            }}
          >
            <div style={{ width: "28px", height: "28px", background: "#E4002B", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <MapPin size={14} color="white" />
            </div>
            Restaurant Location
          </button>

          {/* Track Order */}
          <Link
            href="/track-order"
            onClick={onClose}
            style={{
              display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px",
              fontSize: "16px", fontWeight: 600, textDecoration: "none", color: "#222",
            }}
          >
            <div style={{ width: "28px", height: "28px", background: "#E4002B", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <ClipboardList size={14} color="white" />
            </div>
            Track Order
          </Link>

          {/* Explore Menu → /menu */}
          <Link
            href="/menu"
            onClick={onClose}
            style={{
              display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px",
              fontSize: "16px", fontWeight: 600, textDecoration: "none", color: "#E4002B",
            }}
          >
            <div style={{ width: "28px", height: "28px", background: "#E4002B", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <UtensilsCrossed size={14} color="white" />
            </div>
            Explore Menu
          </Link>
        </div>

        <div style={{ height: "1px", background: "#e5e5e5", margin: "0 16px" }} />

        {/* Footer Links — only Privacy Policy, Terms & Conditions, Contact Us remain */}
        <div style={{ display: "flex", flexDirection: "column", padding: "12px 16px", gap: "16px" }}>
          <button
            onClick={() => setActiveInfo("terms")}
            style={{ fontSize: "14px", color: "#444", fontWeight: 500, background: "none", border: "none", textAlign: "left", cursor: "pointer", padding: 0 }}
          >
            Terms & Conditions
          </button>
          <button
            onClick={() => setActiveInfo("privacy")}
            style={{ fontSize: "14px", color: "#444", fontWeight: 500, background: "none", border: "none", textAlign: "left", cursor: "pointer", padding: 0 }}
          >
            Privacy Policy
          </button>
          <button
            onClick={() => setActiveInfo("contact")}
            style={{ fontSize: "14px", color: "#444", fontWeight: 500, background: "none", border: "none", textAlign: "left", cursor: "pointer", padding: 0 }}
          >
            Contact Us
          </button>
        </div>

        <div style={{ padding: "16px", marginTop: "auto" }}>
          <p style={{ fontSize: "10px", color: "#aaa" }}>2026 Fast Food. All rights reserved</p>
        </div>
      </div>
    </>
  );

  return (
    <>
      {createPortal(sidebarContent, document.body)}

      <InfoDialog open={activeInfo === "restaurantLocation"} onClose={() => setActiveInfo(null)} title="Restaurant Locations">
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <p style={{ fontWeight: 700, color: "#111", marginBottom: "2px" }}>Korangi 1</p>
            <p style={{ fontSize: "13px", color: "#666" }}>Plot 12, Sector 15, Korangi Industrial Area, Karachi</p>
          </div>
          <div>
            <p style={{ fontWeight: 700, color: "#111", marginBottom: "2px" }}>Korangi 2</p>
            <p style={{ fontSize: "13px", color: "#666" }}>Shop 4-5, Korangi Road, Near Hassan Square, Karachi</p>
          </div>
          <div>
            <p style={{ fontWeight: 700, color: "#111", marginBottom: "2px" }}>Korangi 3</p>
            <p style={{ fontSize: "13px", color: "#666" }}>Korangi Crossing, Main Shahrah-e-Faisal, Karachi</p>
          </div>
          <div>
            <p style={{ fontWeight: 700, color: "#111", marginBottom: "2px" }}>Korangi 4</p>
            <p style={{ fontSize: "13px", color: "#666" }}>Sector 31, Korangi Town, Karachi</p>
          </div>
        </div>
      </InfoDialog>

      <InfoDialog open={activeInfo === "privacy"} onClose={() => setActiveInfo(null)} title="Privacy Policy">
        <p style={{ marginBottom: "10px" }}>
          Fast Food Pakistan is committed to protecting your privacy. We collect only the information necessary to process your order, such as your name, mobile number, and delivery or pickup location.
        </p>
        <p style={{ marginBottom: "10px" }}>
          Your data is never sold to third parties. It is used solely to fulfill your order and improve our service quality.
        </p>
        <p>
          For any privacy concerns, please reach out to us via the Contact Us section.
        </p>
      </InfoDialog>

      <InfoDialog open={activeInfo === "terms"} onClose={() => setActiveInfo(null)} title="Terms & Conditions">
        <p style={{ marginBottom: "10px" }}>
          By placing an order with Fast Food Pakistan, you agree to provide accurate contact and location details for order fulfillment.
        </p>
        <p style={{ marginBottom: "10px" }}>
          Delivery charges apply based on distance from the selected restaurant location. Orders beyond 2 km may incur an additional Rs. 100 delivery surcharge.
        </p>
        <p>
          Prices and menu availability are subject to change without prior notice. All orders are subject to confirmation by the restaurant.
        </p>
      </InfoDialog>

      <InfoDialog open={activeInfo === "contact"} onClose={() => setActiveInfo(null)} title="Contact Us">
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div>
            <p style={{ fontWeight: 700, color: "#111", marginBottom: "2px" }}>Restaurant Locations</p>
            <p style={{ fontSize: "13px", color: "#666" }}>Korangi 1, Korangi 2, Korangi 3, Korangi 4 — Karachi</p>
          </div>
          <div>
            <p style={{ fontWeight: 700, color: "#111", marginBottom: "2px" }}>Phone</p>
            <p style={{ fontSize: "13px", color: "#666" }}>+92 300 1234567</p>
          </div>
          <div>
            <p style={{ fontWeight: 700, color: "#111", marginBottom: "2px" }}>WhatsApp</p>
            <p style={{ fontSize: "13px", color: "#666" }}>+92 300 7654321</p>
          </div>
          <div>
            <p style={{ fontWeight: 700, color: "#111", marginBottom: "2px" }}>Email</p>
            <p style={{ fontSize: "13px", color: "#666" }}>support@Fast Foodpakistan.com</p>
          </div>
        </div>
      </InfoDialog>
    </>
  );
}
