
"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Minus, Plus, Trash2, ChevronLeft, ChevronRight, ChevronDown, ChevronUp,
  CheckCircle, Loader2, ShoppingBag, MapPin, Truck, AlertCircle, Check, X
} from "lucide-react";
import { createPortal } from "react-dom";
import { useCart } from "../context/CartContext";
import { useOrder, PICKUP_LOCATIONS } from "../context/OrderContext";
import Link from "next/link";
import FixedImage from "../components/FixedImage";

type AddonProduct = { _id: string; name: string; price: number; imageUrl: string };
type SelectedAddon = { itemId: string; name: string; price: number; quantity: number };

// ── Addons Modal (portal) ─────────────────────────────────────────────────────
function AddonsModal({
  products,
  selected,
  onAdd,
  onDec,
  onClose,
}: {
  products: AddonProduct[];
  selected: SelectedAddon[];
  onAdd: (p: AddonProduct) => void;
  onDec: (id: string) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return createPortal(
    <div
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)",
        zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "white", borderRadius: "8px", width: "100%", maxWidth: "400px",
          maxHeight: "80vh", display: "flex", flexDirection: "column",
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          background: "#E4002B", color: "white", padding: "12px 16px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          borderRadius: "8px 8px 0 0",
        }}>
          <span style={{ fontWeight: 900, fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Make It a Combo
          </span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "white", cursor: "pointer" }}>
            <X size={18} />
          </button>
        </div>

        {/* List */}
        <div style={{ overflowY: "auto", flex: 1 }}>
          {products.map(product => {
            const sel = selected.find(a => a.itemId === product._id);
            return (
              <div key={product._id} style={{
                display: "flex", alignItems: "center", gap: "10px",
                padding: "10px 16px", borderBottom: "1px solid #f5f5f5",
              }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "4px", overflow: "hidden", background: "#FFF8F0", flexShrink: 0 }}>
                  <img src={product.imageUrl} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: "13px", fontWeight: 700, color: "#111", margin: 0, lineHeight: 1.2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {product.name}
                  </p>
                  <p style={{ fontSize: "11px", color: "#E4002B", fontWeight: 600, margin: "2px 0 0" }}>
                    +Rs {product.price}
                  </p>
                </div>
                {sel ? (
                  <div style={{ display: "flex", alignItems: "center", border: "1px solid #e5e5e5", borderRadius: "4px", overflow: "hidden", flexShrink: 0 }}>
                    <button onClick={() => onDec(product._id)} style={{ width: "28px", height: "28px", display: "flex", alignItems: "center", justifyContent: "center", background: "white", border: "none", cursor: "pointer" }}>
                      <Minus size={11} />
                    </button>
                    <span style={{ width: "28px", textAlign: "center", fontSize: "12px", fontWeight: 900 }}>{sel.quantity}</span>
                    <button onClick={() => onAdd(product)} style={{ width: "28px", height: "28px", display: "flex", alignItems: "center", justifyContent: "center", background: "white", border: "none", cursor: "pointer" }}>
                      <Plus size={11} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => onAdd(product)}
                    style={{
                      background: "#E4002B", color: "white", border: "none",
                      fontSize: "11px", fontWeight: 900, textTransform: "uppercase",
                      padding: "6px 14px", borderRadius: "4px", cursor: "pointer", flexShrink: 0,
                    }}
                  >
                    ADD
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Done button */}
        <div style={{ padding: "12px 16px", borderTop: "1px solid #f0f0f0" }}>
          <button
            onClick={onClose}
            style={{
              width: "100%", background: "#111", color: "white", fontWeight: 900,
              fontSize: "13px", textTransform: "uppercase", padding: "10px",
              borderRadius: "6px", border: "none", cursor: "pointer",
            }}
          >
            Done
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

// ── Location Picker Dialog (portal) ──────────────────────────────────────────
function LocationPickerDialog({
  onClose,
  currentLocation,
  onSelect,
}: {
  onClose: () => void;
  currentLocation: string;
  onSelect: (loc: string) => void;
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return createPortal(
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}
      onClick={onClose}
    >
      <div
        style={{ background: "white", borderRadius: "8px", width: "100%", maxWidth: "360px", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)" }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", borderBottom: "1px solid #f0f0f0" }}>
          <span style={{ fontWeight: 900, fontSize: "15px", color: "#111" }}>Select Restaurant</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#999", cursor: "pointer" }}>
            <X size={18} />
          </button>
        </div>
        <div style={{ padding: "12px 18px", display: "flex", flexDirection: "column", gap: "8px" }}>
          {PICKUP_LOCATIONS.map(loc => (
            <button
              key={loc}
              onClick={() => { onSelect(loc); onClose(); }}
              style={{
                display: "flex", alignItems: "center", gap: "10px",
                padding: "11px 14px", borderRadius: "6px", textAlign: "left",
                border: currentLocation === loc ? "2px solid #E4002B" : "1px solid #e5e5e5",
                background: currentLocation === loc ? "#fff5f5" : "white",
                cursor: "pointer", width: "100%",
              }}
            >
              <MapPin size={14} color={currentLocation === loc ? "#E4002B" : "#999"} />
              <span style={{ flex: 1, fontSize: "14px", fontWeight: 600, color: "#222" }}>{loc}</span>
              {currentLocation === loc && <Check size={14} color="#E4002B" />}
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}

// ── Main Cart Page ────────────────────────────────────────────────────────────
export default function CartPage() {
  const { items, inc, dec, total, count, clear } = useCart();
  const { mode, pickupLocation, setPickupLocation, deliveryAddress, setDeliveryAddress } = useOrder();
  const router = useRouter();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [instructions, setInstructions] = useState("");
  const [errors, setErrors] = useState<{ name?: string; mobile?: string; location?: string; address?: string }>({});

  const [addonProducts, setAddonProducts] = useState<AddonProduct[]>([]);
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddon[]>([]);
  const [addonsModalOpen, setAddonsModalOpen] = useState(false);
  const [locationDialogOpen, setLocationDialogOpen] = useState(false);

  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<{ orderNumber: string; total: number; name: string; mode: string } | null>(null);

  const DELIVERY_BASE_FEE = 200;
  const deliveryFee = mode === "delivery" ? DELIVERY_BASE_FEE : 0;
  const addonsTotal = selectedAddons.reduce((s, a) => s + a.price * a.quantity, 0);
  const POS_FEE = 1;
  const subtotal = total;
  const gst = Math.round((subtotal + addonsTotal + deliveryFee) * 0.15);
  const grandTotal = subtotal + addonsTotal + deliveryFee + POS_FEE + gst;

  useEffect(() => {
    fetch("/api/menu-items?category=addons")
      .then(r => r.json())
      .then(data => { if (Array.isArray(data)) setAddonProducts(data); })
      .catch(() => {});
  }, []);

  const addAddon = (p: AddonProduct) => {
    setSelectedAddons(prev => {
      const ex = prev.find(a => a.itemId === p._id);
      if (ex) return prev.map(a => a.itemId === p._id ? { ...a, quantity: a.quantity + 1 } : a);
      return [...prev, { itemId: p._id, name: p.name, price: p.price, quantity: 1 }];
    });
  };
  const decAddon = (id: string) => {
    setSelectedAddons(prev =>
      prev.map(a => a.itemId === id ? { ...a, quantity: a.quantity - 1 } : a).filter(a => a.quantity > 0)
    );
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!name.trim()) e.name = "Naam zaroori hai";
    if (!/^03\d{9}$/.test(mobile)) e.mobile = "Valid Pakistan number dalein (03001234567)";
    if (!pickupLocation) e.location = `${mode === "delivery" ? "Delivery" : "Pickup"} restaurant select karna zaroori hai`;
    if (mode === "delivery" && !deliveryAddress.trim()) e.address = "Delivery address zaroori hai";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const placeOrder = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name, mobile, instructions, mode,
          pickupLocation, deliveryAddress: mode === "delivery" ? deliveryAddress : "",
          deliveryFee,
          items: items.map(i => ({ itemId: i._id, name: i.name, price: i.price, quantity: i.quantity, imageUrl: i.imageUrl })),
          addons: selectedAddons,
          subtotal, addonsTotal, posFee: POS_FEE, gst, total: grandTotal,
        }),
      });
      const data = await res.json();
      clear();
      setSelectedAddons([]);
      setOrder({ orderNumber: data.orderNumber, total: grandTotal, name, mode });
    } catch {
      alert("Order place nahi hua. Dobara try karein.");
    } finally {
      setLoading(false);
    }
  };

  // ── ORDER SUCCESS ─────────────────────────────────────────────────────────
  if (order) {
    return (
      <div className="min-h-screen bg-[#F2F2F2] flex items-center justify-center px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-sm w-full text-center">
          <CheckCircle size={60} className="text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-black text-gray-900 mb-1">Shukriya, {order.name}!</h2>
          <p className="text-gray-500 text-sm mb-5">Aapka order receive ho gaya hai.</p>
          <div className="bg-[#E4002B] text-white rounded-lg py-4 px-6 mb-4">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-80 mb-1">Order Number</p>
            <p className="text-4xl font-black tracking-wider">{order.orderNumber}</p>
          </div>
          <p className="text-sm text-gray-600 mb-1">Total: <strong>Rs {order.total}</strong></p>
          {order.mode === "delivery" && (
            <p className="text-xs text-orange-600 bg-orange-50 rounded px-3 py-2 mb-3 leading-relaxed">
              Note: Agar aapki location 2km se zyada door hui, to extra Rs 100 rider ko cash dena hoga.
            </p>
          )}
          <p className="text-xs text-gray-400 mb-6">Yeh number yaad rakhein apna order track karne ke liye.</p>
          <Link href="/" className="block bg-gray-900 text-white font-black text-sm uppercase tracking-wider py-3 rounded-lg hover:bg-gray-700 transition-colors">
            Menu par Wapas Jaein
          </Link>
        </div>
      </div>
    );
  }

  // ── EMPTY CART ────────────────────────────────────────────────────────────
  if (!items.length && !order) {
    return (
      <div className="min-h-screen bg-[#F2F2F2] flex flex-col items-center justify-center gap-4 px-4">
        <ShoppingBag size={60} className="text-gray-200" />
        <h2 className="text-xl font-black text-gray-400">Cart khali hai</h2>
        <Link href="/" className="bg-[#E4002B] text-white font-black uppercase text-sm px-8 py-3 rounded-lg hover:bg-[#c0001f] transition-colors">
          Menu Dekhein
        </Link>
      </div>
    );
  }

  // ── MAIN CART PAGE ────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      {/* Modals */}
      {addonsModalOpen && (
        <AddonsModal
          products={addonProducts}
          selected={selectedAddons}
          onAdd={addAddon}
          onDec={decAddon}
          onClose={() => setAddonsModalOpen(false)}
        />
      )}
      {locationDialogOpen && (
        <LocationPickerDialog
          currentLocation={pickupLocation}
          onSelect={(loc) => { setPickupLocation(loc); setErrors(v => ({ ...v, location: undefined })); }}
          onClose={() => setLocationDialogOpen(false)}
        />
      )}

      <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col lg:flex-row gap-5">

        {/* ── LEFT COLUMN ── */}
        <div className="flex-1 space-y-4">

          {/* Cart Items */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100">
              <button onClick={() => router.back()} className="text-gray-400 hover:text-[#E4002B] transition-colors">
                <ChevronLeft size={18} />
              </button>
              <h2 className="font-black text-gray-900 text-base">Items From Your Cart</h2>
            </div>

            <div className="max-h-[380px] overflow-y-auto">
              {items.map((item, idx) => (
                <div key={item._id}>
                  {idx > 0 && <div className="border-t border-gray-200 mx-4" />}
                  <div className="flex items-center gap-3 px-4 py-3">
                    <FixedImage src={item.imageUrl} alt={item.name} className="w-10 h-10" rounded="rounded" />
                    <div className="flex-1 min-w-0">
                      <p className="font-black text-gray-900 text-sm leading-tight truncate">{item.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">Rs {item.price} each</p>
                    </div>
                    <div className="flex items-center border border-gray-200 rounded overflow-hidden shrink-0">
                      <button onClick={() => dec(item._id)} className="w-7 h-7 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                        <Trash2 size={11} />
                      </button>
                      <span className="w-7 text-center text-xs font-black text-gray-900">{item.quantity}</span>
                      <button onClick={() => inc(item._id)} className="w-7 h-7 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                        <Plus size={11} />
                      </button>
                    </div>
                    <p className="text-sm font-black text-gray-900 w-16 text-right shrink-0">Rs {item.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Drinks / Sides — opens modal */}
          {addonProducts.length > 0 && (
            <button
              onClick={() => setAddonsModalOpen(true)}
              className="w-full bg-[#E4002B] hover:bg-[#c0001f] transition-colors rounded-lg shadow-sm px-4 py-4 flex items-center justify-between group"
            >
              <div className="flex items-center gap-2">
                <span className="text-base font-black text-white uppercase tracking-wide">
                  + Add Drinks / Sides
                </span>
                {selectedAddons.length > 0 && (
                  <span className="bg-white text-[#E4002B] text-[10px] font-black px-2 py-0.5 rounded-full">
                    {selectedAddons.reduce((s, a) => s + a.quantity, 0)} added
                  </span>
                )}
              </div>
              <ChevronRight size={20} className="text-white" />
            </button>
          )}
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="lg:w-[340px] space-y-4">

          {/* Items count */}
          <div className="bg-white rounded-lg shadow-sm px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex gap-[3px]">
                {[0,1,2].map(i => <span key={i} className="w-4 h-[5px] bg-[#E4002B] rounded-sm" />)}
              </div>
              <span className="font-black text-gray-900">{count} Items Added</span>
            </div>
          </div>

          {/* Restaurant selector — opens dialog */}
          <div className={`bg-white rounded-lg shadow-sm overflow-hidden ${errors.location ? "border-2 border-red-300" : ""}`}>
            <button
              onClick={() => setLocationDialogOpen(true)}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-2">
                {mode === "delivery" ? (
                  <Truck size={16} className="text-[#E4002B]" />
                ) : (
                  <MapPin size={16} className="text-[#E4002B]" />
                )}
                <div className="text-left">
                  <h3 className="font-black text-gray-900 text-xs uppercase tracking-wider">
                    {mode === "delivery" ? "Delivery From" : "Pickup From"}
                  </h3>
                  <p className={`text-sm font-bold ${pickupLocation ? "text-gray-800" : "text-gray-400 italic"}`}>
                    {pickupLocation || "Select restaurant"}
                  </p>
                </div>
              </div>
              <span className="text-xs font-black text-[#E4002B] uppercase tracking-wider shrink-0">Change</span>
            </button>

            {errors.location && (
              <div className="flex items-start gap-1.5 mx-4 mb-3 text-xs text-red-600 bg-red-50 rounded px-2 py-1.5">
                <AlertCircle size={13} className="mt-0.5 shrink-0" />
                <span>{errors.location}</span>
              </div>
            )}
            {mode === "delivery" && (
              <p className="text-[11px] text-gray-500 px-4 pb-3 leading-snug">
                Delivery fee: Rs {DELIVERY_BASE_FEE}. Agar aapki location 2km se zyada door hui, to extra Rs 100 rider ko dena hoga.
              </p>
            )}
          </div>

          {/* Customer Details */}
          <div className="bg-white rounded-lg shadow-sm p-4 space-y-3">
            <h3 className="font-black text-gray-900 text-sm uppercase tracking-wider border-b border-gray-100 pb-2">
              Aapki Details
            </h3>

            {/* Name */}
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">
                Naam <span className="text-[#E4002B]">*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Ahmed Khan"
                value={name}
                onChange={e => { setName(e.target.value); setErrors(v => ({ ...v, name: undefined })); }}
                className={`w-full border-2 rounded px-3 py-2 text-sm outline-none transition-colors
                  ${errors.name ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-[#E4002B]"}`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Mobile */}
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">
                Mobile Number <span className="text-[#E4002B]">{mode === "delivery" ? "* Must Required" : "*"}</span>
              </label>
              <div className="flex">
                <span className="bg-gray-100 border-2 border-r-0 border-gray-200 rounded-l px-3 py-2 text-sm text-gray-500 font-semibold">+92</span>
                <input
                  type="tel"
                  placeholder="3001234567"
                  value={mobile.replace(/^0/, "")}
                  onChange={e => {
                    const digitsOnly = e.target.value.replace(/\D/g, "");
                    setMobile("0" + digitsOnly);
                    setErrors(v => ({ ...v, mobile: undefined }));
                  }}
                  maxLength={10}
                  className={`flex-1 border-2 rounded-r px-3 py-2 text-sm outline-none transition-colors
                    ${errors.mobile ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-[#E4002B]"}`}
                />
              </div>
              {errors.mobile && <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>}
            </div>

            {/* Delivery Address */}
            {mode === "delivery" && (
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">
                  Delivery Address <span className="text-[#E4002B]">* Must Required</span>
                </label>
                <textarea
                  placeholder="House #, Street, Area, Landmark"
                  value={deliveryAddress}
                  onChange={e => { setDeliveryAddress(e.target.value); setErrors(v => ({ ...v, address: undefined })); }}
                  rows={2}
                  className={`w-full border-2 rounded px-3 py-2 text-sm outline-none transition-colors resize-none
                    ${errors.address ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-[#E4002B]"}`}
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>
            )}

            {/* Special Instructions */}
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">
                Special Instructions (Optional)
              </label>
              <textarea
                placeholder="Koi khaas request? (e.g. extra ketchup, kam mirch)"
                value={instructions}
                onChange={e => setInstructions(e.target.value)}
                rows={2}
                className="w-full border-2 border-gray-200 focus:border-[#E4002B] rounded px-3 py-2 text-sm outline-none transition-colors resize-none"
              />
            </div>
          </div>

           {/* Order Summary */}
           <div className="bg-white rounded-lg shadow-sm p-4">
             <h3 className="font-black text-gray-900 text-xs text-center uppercase tracking-wider mb-2.5">Your Order</h3>
             <div className="space-y-1.5 text-sm">
               <div className="flex justify-between text-gray-600">
                 <span>Sub Total :</span><span>Rs {subtotal}</span>
              </div>
              {addonsTotal > 0 && (
                <div className="flex justify-between text-gray-600">
                  <span>Add-ons :</span><span>Rs {addonsTotal}</span>
                </div>
              )}
              {mode === "delivery" && (
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee :</span><span>Rs {deliveryFee}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>POS Fee :</span><span>Rs {POS_FEE}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>GST (15%) :</span><span>Rs {gst}</span>
              </div>
              <div className="flex justify-between font-black text-gray-900 border-t border-gray-100 pt-2 text-base">
                <span>Total :</span><span className="text-[#E4002B]">Rs {grandTotal}</span>
              </div>
            </div>
          </div>

          {/* Place Order Button */}
          <button
            onClick={placeOrder}
            disabled={loading}
            className="w-full bg-[#E4002B] hover:bg-[#c0001f] disabled:opacity-70 text-white font-black uppercase tracking-wider py-4 rounded-lg text-sm transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Order Place Ho Raha Hai...
              </>
            ) : (
              <>
                Order Place Karein — Rs {grandTotal}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

