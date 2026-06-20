"use client";
import { useEffect, useState } from "react";
import { Plus, Trash2, X, Check, Loader2, ArrowUp, ArrowDown } from "lucide-react";
import Link from "next/link";

type Slide = { _id: string; title: string; imageUrl: string; order: number; active: boolean };
type Form = Omit<Slide, "_id">;
const EMPTY: Form = { title: "", imageUrl: "", order: 0, active: true };

export default function AdminHeroSlides() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<Form>(EMPTY);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    fetch("/api/hero-slides?all=1").then(r => r.json()).then(data => { setSlides(Array.isArray(data) ? data : []); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const openAdd = () => { setForm(EMPTY); setEditing(null); setShowForm(true); };
  const openEdit = (s: Slide) => { setForm({ title: s.title, imageUrl: s.imageUrl, order: s.order, active: s.active }); setEditing(s._id); setShowForm(true); };
  const closeForm = () => { setShowForm(false); setEditing(null); };

  const save = async () => {
    if (!form.imageUrl) return;
    setSaving(true);
    const url = editing ? `/api/hero-slides/${editing}` : "/api/hero-slides";
    await fetch(url, { method: editing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaving(false); closeForm(); load();
  };

  const del = async (id: string) => {
    if (!confirm("Delete this slide?")) return;
    await fetch(`/api/hero-slides/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
        <Link href="/admin-panel" className="text-xs text-gray-500 hover:text-[#E4002B]">← Admin</Link>
        <h1 className="text-lg font-black text-gray-900">Hero Slides</h1>
        <button onClick={openAdd} className="ml-auto flex items-center gap-1.5 bg-[#E4002B] text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-[#c0001f] transition-colors">
          <Plus size={16} /> Add Slide
        </button>
      </div>

      <div className="p-4 max-w-4xl mx-auto">
        {loading ? (
          <div className="flex justify-center py-20"><Loader2 size={32} className="animate-spin text-[#E4002B]" /></div>
        ) : (
          <div className="space-y-3">
  {slides.length === 0 && (
    <p className="text-center text-gray-400 py-10">
      No slides yet. Add your first slide!
    </p>
  )}

  {slides.map((slide) => (
    <div
      key={slide._id}
      className={`bg-white rounded-lg shadow-sm border border-gray-100 flex items-center gap-4 p-3 ${
        !slide.active ? "opacity-50" : ""
      }`}
    >
      {/* Fixed Size Image */}
      <div className="w-[128px] h-[80px] min-w-[128px] max-w-[128px] flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
        <img
          src={slide.imageUrl}
          alt={slide.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="font-black text-gray-900 truncate">
          {slide.title || "Untitled Slide"}
        </p>

        <p className="text-xs text-gray-400 truncate">
          {slide.imageUrl}
        </p>

        <span
          className={`text-[10px] font-black px-2 py-0.5 rounded-full mt-1 inline-block ${
            slide.active
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          {slide.active ? "Active" : "Hidden"} · Order: {slide.order}
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-2 shrink-0">
        <button
          onClick={() => openEdit(slide)}
          className="border border-gray-200 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-lg hover:border-[#E4002B] hover:text-[#E4002B] transition-colors"
        >
          Edit
        </button>

        <button
          onClick={() => del(slide._id)}
          className="border border-red-100 text-red-400 text-xs font-bold px-2 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  ))}
</div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-black text-gray-900">{editing ? "Edit Slide" : "Add Slide"}</h2>
              <button onClick={closeForm} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Title (optional)</label>
                <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  className="w-full border-2 border-gray-200 rounded-lg px-3 py-2 text-sm focus:border-[#E4002B] outline-none" placeholder="Slide title..." />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Image URL *</label>
                <input value={form.imageUrl} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))}
                  className="w-full border-2 border-gray-200 rounded-lg px-3 py-2 text-sm focus:border-[#E4002B] outline-none" placeholder="https://..." />
                {form.imageUrl && <img src={form.imageUrl} alt="preview" className="mt-2 h-32 w-full object-cover rounded-lg" />}
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-1 block">Display Order</label>
                <input type="number" value={form.order} onChange={e => setForm(f => ({ ...f, order: Number(e.target.value) }))}
                  className="w-full border-2 border-gray-200 rounded-lg px-3 py-2 text-sm focus:border-[#E4002B] outline-none" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="slideActive" checked={form.active} onChange={e => setForm(f => ({ ...f, active: e.target.checked }))} className="accent-[#E4002B]" />
                <label htmlFor="slideActive" className="text-sm font-semibold text-gray-700">Active</label>
              </div>
            </div>
            <div className="p-5 border-t border-gray-100 flex gap-3">
              <button onClick={closeForm} className="flex-1 border-2 border-gray-200 text-gray-700 font-bold py-2.5 rounded-lg">Cancel</button>
              <button onClick={save} disabled={saving}
                className="flex-1 bg-[#E4002B] text-white font-black py-2.5 rounded-lg hover:bg-[#c0001f] transition-colors flex items-center justify-center gap-2 disabled:opacity-60">
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                {saving ? "Saving..." : "Save Slide"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
