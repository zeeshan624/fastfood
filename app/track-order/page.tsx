"use client";
import Link from "next/link";
import { Wrench, ArrowLeft } from "lucide-react";

export default function TrackOrderPage() {
  return (
    <div className="min-h-screen bg-[#F2F2F2] flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-sm p-8 max-w-sm w-full text-center">
        <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <Wrench size={28} className="text-orange-500" />
        </div>
        <h1 className="text-xl font-black text-gray-900 mb-2">Under Maintenance</h1>
        <p className="text-sm text-gray-500 leading-relaxed mb-6">
          Order tracking abhi maintenance mein hai. Hum behtar tareeqe se yeh feature jald wapas le kar aayenge.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#E4002B] hover:bg-[#c0001f] text-white font-black text-sm uppercase tracking-wider px-6 py-3 rounded-sm transition-colors"
        >
          <ArrowLeft size={16} />
          Homepage Par Wapas
        </Link>
      </div>
    </div>
  );
}



