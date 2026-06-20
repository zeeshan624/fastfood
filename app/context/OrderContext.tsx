"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export type OrderMode = "delivery" | "pickup";

export const PICKUP_LOCATIONS = [
  "Korangi 1",
  "Korangi 2",
  "Korangi 3",
  "Korangi 4",
];

type OrderContextType = {
  mode: OrderMode;
  setMode: (m: OrderMode) => void;
  pickupLocation: string;
  setPickupLocation: (loc: string) => void;
  deliveryAddress: string;
  setDeliveryAddress: (addr: string) => void;
};

const OrderContext = createContext<OrderContextType | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<OrderMode>("pickup");
  const [pickupLocation, setPickupLocation] = useState<string>(PICKUP_LOCATIONS[0]);
  const [deliveryAddress, setDeliveryAddress] = useState<string>("");

  return (
    <OrderContext.Provider
      value={{ mode, setMode, pickupLocation, setPickupLocation, deliveryAddress, setDeliveryAddress }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be inside OrderProvider");
  return ctx;
}
