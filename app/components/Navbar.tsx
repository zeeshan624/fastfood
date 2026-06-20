"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, ShoppingBag, ChevronDown } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useOrder } from "../context/OrderContext";
import Sidebar from "./Sidebar";
import CartPanel from "./CartPanel";
import LocationDialog from "./LocationDialog";

export default function Navbar() {
  const { mode, setMode, pickupLocation, deliveryAddress } = useOrder();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const { count } = useCart();

  const navItems: { key: "delivery" | "pickup"; label: string }[] = [
    { key: "delivery", label: "DELIVERY" },
    { key: "pickup", label: "PICKUP" },
  ];

  const locationLabel = mode === "pickup"
    ? pickupLocation
    : (deliveryAddress ? deliveryAddress : "Set Address");

  return (
    <>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <CartPanel open={cartOpen} onClose={() => setCartOpen(false)} />
      <LocationDialog open={locationOpen} onClose={() => setLocationOpen(false)} />

      {/* DESKTOP */}
      <nav className="hidden md:flex items-center justify-between bg-white border-b border-gray-200 px-6 py-2 h-[64px] shadow-sm sticky top-0 z-30">
        <div className="flex items-center gap-5">
          <button onClick={() => setSidebarOpen(true)} className="text-gray-700 hover:text-[#E4002B] transition-colors">
            <Menu size={24} />
          </button>
          <Link href="/">
            <span className="font-black italic text-[#E4002B] text-3xl tracking-tight" style={{ fontFamily: "Arial Black, Arial, sans-serif" }}>Fast Food</span>
          </Link>
          <div className="flex items-center gap-1 ml-2">
            {navItems.map(({ key, label }) => {
              const isActive = mode === key;
              return (
                <button key={key} onClick={() => setMode(key)}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded text-sm font-bold tracking-wider transition-all
                    ${isActive ? "border-2 border-[#E4002B] text-[#E4002B]" : "border-2 border-transparent text-gray-800 hover:text-[#E4002B]"}`}>
                  {label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLocationOpen(true)}
            className="flex flex-col items-start bg-[#F0F4FA] border border-[#D0D8E8] rounded px-4 py-1.5 min-w-[180px] max-w-[220px] hover:border-[#E4002B] transition-colors"
          >
            <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider">
              {mode === "pickup" ? "Pickup From" : "Deliver To"}
            </span>
            <div className="flex items-center gap-1 w-full">
              <span className="text-sm font-bold text-gray-800 truncate">{locationLabel}</span>
              <ChevronDown size={13} className="text-gray-500 shrink-0" />
            </div>
          </button>
          <button onClick={() => setCartOpen(true)} className="relative p-2 hover:bg-gray-100 rounded transition-colors">
            <ShoppingBag size={26} className="text-[#E4002B]" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#E4002B] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE */}
      <nav className="md:hidden bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
        <div className="flex items-center justify-between px-4 py-2.5">
          <button onClick={() => setSidebarOpen(true)} className="text-gray-700 hover:text-[#E4002B] transition-colors">
            <Menu size={22} />
          </button>
          <button
            onClick={() => setLocationOpen(true)}
            className="flex flex-col items-start bg-[#F0F4FA] border border-[#D0D8E8] rounded px-3 py-1 max-w-[140px]"
          >
            <span className="text-[9px] text-gray-500 font-semibold uppercase">
              {mode === "pickup" ? "Pickup From" : "Deliver To"}
            </span>
            <div className="flex items-center gap-1 w-full">
              <span className="text-xs font-bold text-gray-800 truncate">{locationLabel}</span>
              <ChevronDown size={11} className="text-gray-500 shrink-0" />
            </div>
          </button>
          <div className="flex items-center gap-2">
            <button onClick={() => setCartOpen(true)} className="relative p-1">
              <ShoppingBag size={22} className="text-[#E4002B]" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#E4002B] text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
            <Link href="/">
              <span className="font-black italic text-[#E4002B] text-2xl" style={{ fontFamily: "Arial Black, Arial, sans-serif" }}>Fast Food</span>
            </Link>
          </div>
        </div>
        <div className="flex items-center border-t border-gray-100 px-2 pb-1.5 pt-1.5 gap-1">
          {navItems.map(({ key, label }) => {
            const isActive = mode === key;
            return (
              <button key={key} onClick={() => setMode(key)}
                className={`flex-1 py-1.5 rounded text-[11px] font-bold tracking-wider transition-all
                  ${isActive ? "border-2 border-[#E4002B] text-[#E4002B]" : "border-2 border-transparent text-gray-700"}`}>
                {label}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
