"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, Image, UtensilsCrossed, ShoppingBag, TrendingUp, Plus } from "lucide-react";

type Stats = { heroSlides: number; menuItems: number; orders: number };

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ heroSlides: 0, menuItems: 0, orders: 0 });

  useEffect(() => {
    Promise.all([
      fetch("/api/hero-slides").then(r => r.json()),
      fetch("/api/menu-items").then(r => r.json()),
      fetch("/api/orders").then(r => r.json()),
    ]).then(([slides, items, orders]) => {
      setStats({ heroSlides: slides.length, menuItems: items.length, orders: orders.length });
    }).catch(() => {});
  }, []);

  const cards = [
    { label: "Hero Slides", value: stats.heroSlides, icon: Image, href: "/admin-panel/hero-slides", color: "bg-blue-500" },
    { label: "Menu Items", value: stats.menuItems, icon: UtensilsCrossed, href: "/admin-panel/menu-items", color: "bg-[#E4002B]" },
    { label: "Orders", value: stats.orders, icon: ShoppingBag, href: "/admin-panel/orders", color: "bg-green-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3">
        <ShieldCheck size={24} className="text-[#E4002B]" />
        <div>
          <h1 className="text-xl font-black text-gray-900">KFC Admin Panel</h1>
          <p className="text-xs text-gray-500">Manage your menu, slides and orders</p>
        </div>
        <Link href="/" className="ml-auto text-xs font-bold text-gray-500 hover:text-[#E4002B] transition-colors">
          ← Back to Site
        </Link>
      </div>

      <div className="p-6 max-w-5xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {cards.map(({ label, value, icon: Icon, href, color }) => (
            <Link key={label} href={href}
              className="bg-white rounded-lg shadow-sm border border-gray-100 p-5 flex items-center gap-4 hover:shadow-md transition-shadow group">
              <div className={`${color} text-white p-3 rounded-lg group-hover:scale-110 transition-transform`}>
                <Icon size={22} />
              </div>
              <div>
                <p className="text-3xl font-black text-gray-900">{value}</p>
                <p className="text-sm text-gray-500 font-semibold">{label}</p>
              </div>
              <TrendingUp size={16} className="ml-auto text-gray-300 group-hover:text-gray-400" />
            </Link>
          ))}
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/admin-panel/menu-items?action=add"
            className="bg-[#E4002B] text-white rounded-lg p-5 flex items-center gap-3 hover:bg-[#c0001f] transition-colors">
            <Plus size={20} />
            <div>
              <p className="font-black">Add New Menu Item</p>
              <p className="text-xs opacity-80">Add to Top Deals, Best Sellers or Menu</p>
            </div>
          </Link>
          <Link href="/admin-panel/hero-slides?action=add"
            className="bg-gray-900 text-white rounded-lg p-5 flex items-center gap-3 hover:bg-gray-700 transition-colors">
            <Plus size={20} />
            <div>
              <p className="font-black">Add Hero Slide</p>
              <p className="text-xs opacity-80">Update homepage banner slides</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
