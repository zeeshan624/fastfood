"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Plus, Pencil, Trash2, X, Check, Loader2, ImageOff } from "lucide-react";
import Link from "next/link";
import FixedImage from "@/app/components/FixedImage";

type Item = { _id: string; name: string; description: string; price: number; imageUrl: string; category: string; active: boolean; order: number; calories: number; ingredients: string[] };
type Form = Omit<Item, "_id">;

const EMPTY: Form = { name: "", description: "", price: 0, imageUrl: "", category: "top-deals", active: true, order: 0, calories: 0, ingredients: [] };
const CATEGORIES = ["top-deals", "best-sellers", "menu", "midnight", "mex-it-up", "everyday-value", "sharing", "condiments", "addons"];

// ── Modal Form — rendered via Portal so it's always centered over everything ──
function ItemFormModal({
  form, setForm, editing, saving, ingInput, setIngInput,
  onSave, onClose, onAddIng, onRemoveIng,
}: {
  form: Form;
  setForm: React.Dispatch<React.SetStateAction<Form>>;
  editing: string | null;
  saving: boolean;
  ingInput: string;
  setIngInput: (v: string) => void;
  onSave: () => void;
  onClose: () => void;
  onAddIng: () => void;
  onRemoveIng: (i: number) => void;
}) {
  const [previewErrored, setPreviewErrored] = useState(false);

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
          background: "white", borderRadius: "8px", width: "100%", maxWidth: "420px",
          maxHeight: "90vh", overflowY: "auto", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Top red stripes + close */}
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", gap: "3px", padding: "16px 16px 0" }}>
            {[0, 1, 2].map(i => <span key={i} style={{ width: "20px", height: "5px", background: "#E4002B", borderRadius: "2px" }} />)}
          </div>
          <button onClick={onClose} style={{ position: "absolute", top: "12px", right: "12px", background: "#E4002B", color: "white", width: "28px", height: "28px", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", border: "none", cursor: "pointer" }}>
            <X size={16} />
          </button>
        </div>

        {/* Image preview */}
        <div style={{ margin: "8px 16px 0", height: "180px", borderRadius: "4px", overflow: "hidden", background: "#FFF8F0", position: "relative" }}>
          {form.imageUrl && !previewErrored ? (
            <img
              src={form.imageUrl}
              alt="preview"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
              onError={() => setPreviewErrored(true)}
              onLoad={() => setPreviewErrored(false)}
            />
          ) : (
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px", background: "#fafafa" }}>
              <ImageOff size={28} color="#ccc" />
              <span style={{ fontSize: "10px", color: "#999", fontWeight: 600 }}>
                {form.imageUrl ? "Image URL invalid" : "Paste an Image URL below"}
              </span>
            </div>
          )}
        </div>

        {/* Name — center, large */}
        <div style={{ padding: "12px 16px 0", textAlign: "center" }}>
          <input
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            placeholder="Item Name *"
            style={{
              width: "100%", textAlign: "center", fontSize: "18px", fontWeight: 900, color: "#111",
              outline: "none", border: "none", borderBottom: "2px solid transparent", paddingBottom: "4px",
            }}
            onFocus={e => e.target.style.borderBottomColor = "#E4002B"}
            onBlur={e => e.target.style.borderBottomColor = "transparent"}
          />
        </div>

        {/* Form fields */}
        <div style={{ padding: "12px 16px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div>
            <label style={{ fontSize: "11px", fontWeight: 700, color: "#666", textTransform: "uppercase", marginBottom: "4px", display: "block" }}>Description</label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={2}
              placeholder="Short description..."
              style={{ width: "100%", border: "2px solid #e5e5e5", borderRadius: "8px", padding: "8px 12px", fontSize: "14px", outline: "none", resize: "none" }}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={{ fontSize: "11px", fontWeight: 700, color: "#666", textTransform: "uppercase", marginBottom: "4px", display: "block" }}>Price (Rs) *</label>
              <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: Number(e.target.value) }))}
                style={{ width: "100%", border: "2px solid #e5e5e5", borderRadius: "8px", padding: "8px 12px", fontSize: "14px", outline: "none" }} />
            </div>
            <div>
              <label style={{ fontSize: "11px", fontWeight: 700, color: "#666", textTransform: "uppercase", marginBottom: "4px", display: "block" }}>Calories</label>
              <input type="number" value={form.calories} onChange={e => setForm(f => ({ ...f, calories: Number(e.target.value) }))}
                style={{ width: "100%", border: "2px solid #e5e5e5", borderRadius: "8px", padding: "8px 12px", fontSize: "14px", outline: "none" }} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: "11px", fontWeight: 700, color: "#666", textTransform: "uppercase", marginBottom: "4px", display: "block" }}>Category *</label>
            <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              style={{ width: "100%", border: "2px solid #e5e5e5", borderRadius: "8px", padding: "8px 12px", fontSize: "14px", outline: "none" }}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c.replace("-", " ").toUpperCase()}</option>)}
            </select>
          </div>

          <div>
            <label style={{ fontSize: "11px", fontWeight: 700, color: "#666", textTransform: "uppercase", marginBottom: "4px", display: "block" }}>Image URL *</label>
            <input
              value={form.imageUrl}
              onChange={e => { setForm(f => ({ ...f, imageUrl: e.target.value })); setPreviewErrored(false); }}
              placeholder="https://..."
              style={{ width: "100%", border: "2px solid #e5e5e5", borderRadius: "8px", padding: "8px 12px", fontSize: "14px", outline: "none" }}
            />
            <p style={{ fontSize: "10px", color: "#999", marginTop: "4px" }}>Full direct image link required (ending in .jpg, .png, .webp etc.)</p>
          </div>

          <div>
            <label style={{ fontSize: "11px", fontWeight: 700, color: "#666", textTransform: "uppercase", marginBottom: "4px", display: "block" }}>Display Order</label>
            <input type="number" value={form.order} onChange={e => setForm(f => ({ ...f, order: Number(e.target.value) }))}
              style={{ width: "100%", border: "2px solid #e5e5e5", borderRadius: "8px", padding: "8px 12px", fontSize: "14px", outline: "none" }} />
          </div>

          <div>
            <label style={{ fontSize: "11px", fontWeight: 700, color: "#666", textTransform: "uppercase", marginBottom: "4px", display: "block" }}>Ingredients</label>
            <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
              <input
                value={ingInput}
                onChange={e => setIngInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && onAddIng()}
                placeholder="Type & press Enter or Add"
                style={{ flex: 1, border: "2px solid #e5e5e5", borderRadius: "8px", padding: "8px 12px", fontSize: "14px", outline: "none" }}
              />
              <button onClick={onAddIng} style={{ background: "#111", color: "white", padding: "0 14px", borderRadius: "8px", fontSize: "12px", fontWeight: 700, border: "none", cursor: "pointer" }}>Add</button>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {form.ingredients.map((ing, i) => (
                <span key={i} style={{ display: "flex", alignItems: "center", gap: "4px", background: "#f3f3f3", color: "#444", fontSize: "12px", padding: "4px 10px", borderRadius: "999px" }}>
                  {ing}
                  <button onClick={() => onRemoveIng(i)} style={{ background: "none", border: "none", color: "#999", cursor: "pointer", display: "flex" }}><X size={10} /></button>
                </span>
              ))}
            </div>
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: "8px", background: "#fafafa", borderRadius: "8px", padding: "10px 12px", cursor: "pointer" }}>
            <input type="checkbox" checked={form.active} onChange={e => setForm(f => ({ ...f, active: e.target.checked }))} style={{ accentColor: "#E4002B", width: "16px", height: "16px" }} />
            <span style={{ fontSize: "14px", fontWeight: 600, color: "#444" }}>Active — site pe visible hoga</span>
          </label>
        </div>

        {/* Footer */}
        <div style={{ padding: "0 16px 16px" }}>
          <button
            onClick={onSave}
            disabled={saving || !form.name || !form.imageUrl || !form.price}
            style={{
              width: "100%", background: "#E4002B", color: "white", fontWeight: 900,
              padding: "12px", borderRadius: "6px", border: "none", cursor: "pointer",
              fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.05em",
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              opacity: saving || !form.name || !form.imageUrl || !form.price ? 0.5 : 1,
            }}
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
            {saving ? "Saving..." : editing ? "Update Item" : "Save Item"}
          </button>
          <button onClick={onClose} style={{ width: "100%", color: "#999", fontSize: "12px", fontWeight: 600, padding: "8px", background: "none", border: "none", cursor: "pointer" }}>
            Cancel
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function AdminMenuItems() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<Form>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [filterCat, setFilterCat] = useState("all");
  const [ingInput, setIngInput] = useState("");

  const load = () => {
    setLoading(true);
    fetch("/api/menu-items?all=1")
      .then(r => r.json())
      .then(data => {
        const sorted = Array.isArray(data) ? [...data].sort((a, b) => a.order - b.order || a.name.localeCompare(b.name)) : [];
        setItems(sorted);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const openAdd = () => { setForm(EMPTY); setEditing(null); setShowForm(true); setIngInput(""); };
  const openEdit = (item: Item) => {
    setForm({ name: item.name, description: item.description, price: item.price, imageUrl: item.imageUrl, category: item.category, active: item.active, order: item.order, calories: item.calories || 0, ingredients: item.ingredients || [] });
    setEditing(item._id); setShowForm(true); setIngInput("");
  };
  const closeForm = () => { setShowForm(false); setEditing(null); };

  const save = async () => {
    if (!form.name || !form.imageUrl || !form.price) return;
    setSaving(true);
    const url = editing ? `/api/menu-items/${editing}` : "/api/menu-items";
    const method = editing ? "PUT" : "POST";
    await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSaving(false); closeForm(); load();
  };

  const del = async (id: string) => {
    if (!confirm("Delete this item?")) return;
    await fetch(`/api/menu-items/${id}`, { method: "DELETE" });
    load();
  };

  const toggleActive = async (item: Item) => {
    await fetch(`/api/menu-items/${item._id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...item, active: !item.active }) });
    load();
  };

  const addIng = () => { if (ingInput.trim()) { setForm(f => ({ ...f, ingredients: [...f.ingredients, ingInput.trim()] })); setIngInput(""); } };
  const removeIng = (i: number) => setForm(f => ({ ...f, ingredients: f.ingredients.filter((_, idx) => idx !== i) }));

  const filtered = filterCat === "all" ? items : items.filter(i => i.category === filterCat);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
        <Link href="/admin-panel" className="text-xs text-gray-500 hover:text-[#E4002B]">← Admin</Link>
        <h1 className="text-lg font-black text-gray-900">Menu Items</h1>
        <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2 py-0.5 rounded-full">{items.length} total</span>
        <button onClick={openAdd} className="ml-auto flex items-center gap-1.5 bg-[#E4002B] text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-[#c0001f] transition-colors">
          <Plus size={16} /> Add Item
        </button>
      </div>

      <div className="p-4 max-w-6xl mx-auto">
        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {["all", ...CATEGORIES].map(cat => (
            <button key={cat} onClick={() => setFilterCat(cat)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors
                ${filterCat === cat ? "bg-[#E4002B] text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-[#E4002B]"}`}>
              {cat.replace("-", " ")}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 size={32} className="animate-spin text-[#E4002B]" /></div>
        ) : (
          <div className="space-y-3">
            {filtered.map(item => (
              <div key={item._id} className={`bg-white rounded-lg shadow-sm border p-3 flex items-center gap-3 ${!item.active ? "opacity-50" : "border-gray-100"}`}>
                {/* Small thumbnail */}
                <div className="relative shrink-0">
                  <FixedImage src={item.imageUrl} alt={item.name} className="w-16 h-16" rounded="rounded-lg" />
                  {!item.imageUrl && (
                    <span className="absolute -bottom-1 -right-1 bg-red-500 text-white text-[8px] font-bold px-1 py-0.5 rounded-full leading-none">
                      !
                    </span>
                  )}
                </div>

                {/* Name + description + price */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-bold text-gray-900 text-sm leading-snug truncate">{item.name}</h3>
                    <span className={`shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase
                      ${item.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {item.active ? "Active" : "Hidden"}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 leading-snug truncate mb-1">{item.description || "No description"}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-[#E4002B] font-black text-sm">Rs {item.price}</p>
                    <span className="text-[10px] text-gray-400 capitalize">· {item.category.replace("-", " ")}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => openEdit(item)} className="flex items-center gap-1 border border-gray-200 text-gray-700 text-xs font-bold px-3 py-2 rounded-lg hover:border-[#E4002B] hover:text-[#E4002B] transition-colors">
                    <Pencil size={12} /> Edit
                  </button>
                  <button onClick={() => toggleActive(item)} className={`flex items-center gap-1 text-xs font-bold px-3 py-2 rounded-lg transition-colors
                    ${item.active ? "bg-yellow-50 text-yellow-700 border border-yellow-200" : "bg-green-50 text-green-700 border border-green-200"}`}>
                    <Check size={12} /> {item.active ? "Hide" : "Show"}
                  </button>
                  <button onClick={() => del(item._id)} className="flex items-center justify-center w-9 h-9 border border-red-100 text-red-400 rounded-lg hover:bg-red-50 transition-colors">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal — rendered via Portal, always centered */}
      {showForm && (
        <ItemFormModal
          form={form}
          setForm={setForm}
          editing={editing}
          saving={saving}
          ingInput={ingInput}
          setIngInput={setIngInput}
          onSave={save}
          onClose={closeForm}
          onAddIng={addIng}
          onRemoveIng={removeIng}
        />
      )}
    </div>
  );
}
