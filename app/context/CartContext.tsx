"use client";
import { createContext, useContext, useReducer, ReactNode } from "react";

export type CartItem = {
  _id: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
};

type State = { items: CartItem[] };
type Action =
  | { type: "ADD"; item: Omit<CartItem, "quantity"> }
  | { type: "REMOVE"; id: string }
  | { type: "INC"; id: string }
  | { type: "DEC"; id: string }
  | { type: "CLEAR" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD": {
      const exists = state.items.find((i) => i._id === action.item._id);
      if (exists)
        return { items: state.items.map((i) => i._id === action.item._id ? { ...i, quantity: i.quantity + 1 } : i) };
      return { items: [...state.items, { ...action.item, quantity: 1 }] };
    }
    case "REMOVE": return { items: state.items.filter((i) => i._id !== action.id) };
    case "INC": return { items: state.items.map((i) => i._id === action.id ? { ...i, quantity: i.quantity + 1 } : i) };
    case "DEC": return {
      items: state.items
        .map((i) => i._id === action.id ? { ...i, quantity: i.quantity - 1 } : i)
        .filter((i) => i.quantity > 0),
    };
    case "CLEAR": return { items: [] };
    default: return state;
  }
}

const CartContext = createContext<{
  items: CartItem[];
  add: (item: Omit<CartItem, "quantity">) => void;
  remove: (id: string) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  clear: () => void;
  total: number;
  count: number;
} | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });
  const total = state.items.reduce((s, i) => s + i.price * i.quantity, 0);
  const count = state.items.reduce((s, i) => s + i.quantity, 0);
  return (
    <CartContext.Provider value={{
      items: state.items,
      add: (item) => dispatch({ type: "ADD", item }),
      remove: (id) => dispatch({ type: "REMOVE", id }),
      inc: (id) => dispatch({ type: "INC", id }),
      dec: (id) => dispatch({ type: "DEC", id }),
      clear: () => dispatch({ type: "CLEAR" }),
      total,
      count,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
}
