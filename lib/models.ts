import mongoose, { Schema, model, models } from "mongoose";

// ── Hero Slide ─────────────────────────────────────────────────────────────────
const HeroSlideSchema = new Schema({
  title: { type: String, default: "" },
  imageUrl: { type: String, required: true },
  order: { type: Number, default: 0 },
  active: { type: Boolean, default: true },
}, { timestamps: true });
export const HeroSlide = models.HeroSlide || model("HeroSlide", HeroSlideSchema);

// ── Menu Item ──────────────────────────────────────────────────────────────────
const MenuItemSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String, default: "" },
  price: { type: Number, required: true },
  imageUrl: { type: String, required: true },
  category: { type: String, default: "top-deals" },
  active: { type: Boolean, default: true },
  order: { type: Number, default: 0 },
  ingredients: [{ type: String }],
  calories: { type: Number, default: 0 },
}, { timestamps: true });
export const MenuItem = models.MenuItem || model("MenuItem", MenuItemSchema);

// ── Order ──────────────────────────────────────────────────────────────────────
const OrderItemSchema = new Schema({
  itemId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  imageUrl: { type: String, default: "" },
});

const AddonItemSchema = new Schema({
  itemId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, default: 1 },
});

const OrderSchema = new Schema({
  orderNumber: { type: String, unique: true },
  customerName: { type: String, required: true },
  mobile: { type: String, required: true },

  mode: { type: String, enum: ["delivery", "pickup"], default: "pickup" },
  pickupLocation: { type: String, default: "" },
  deliveryAddress: { type: String, default: "" },
  deliveryFee: { type: Number, default: 0 },

  instructions: { type: String, default: "" },
  items: [OrderItemSchema],
  addons: [AddonItemSchema],

  subtotal: { type: Number, default: 0 },
  addonsTotal: { type: Number, default: 0 },
  posFee: { type: Number, default: 1 },
  gst: { type: Number, default: 0 },
  total: { type: Number, required: true },
  status: {
    type: String,
    enum: ["pending", "confirmed", "preparing", "ready", "delivered", "cancelled"],
    default: "pending",
  },
}, { timestamps: true });

// Generate a 5-character alphanumeric prefix (uppercase letters + digits, no ambiguous chars)
function generatePrefix(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // excludes O,0,I,1 to avoid confusion
  let result = "";
  for (let i = 0; i < 5; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

// Order number format: <5-char alphanumeric prefix>-<4-digit sequence>
// Prefix is generated once and reused for all orders by storing it in a counter doc.
const CounterSchema = new Schema({
  key: { type: String, unique: true },
  prefix: { type: String, required: true },
  seq: { type: Number, default: 0 },
});
const Counter = models.Counter || model("Counter", CounterSchema);

OrderSchema.pre("save", async function () {
  if (!this.orderNumber) {
    let counter = await Counter.findOne({ key: "order" });
    if (!counter) {
      counter = await Counter.create({ key: "order", prefix: generatePrefix(), seq: 0 });
    }
    counter.seq += 1;
    await counter.save();
    this.orderNumber = `${counter.prefix}-${String(counter.seq).padStart(4, "0")}`;
  }
});

export const Order = models.Order || model("Order", OrderSchema);
