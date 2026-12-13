"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import type { Currency } from "@/utils/currency";

interface CurrencyContextType {
  currency: Currency;
  toggleCurrency: () => void;
  setCurrency: (currency: Currency) => void;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);
const currencyEvent = "iris:currency";
let inMemoryCurrency: Currency = "PKR";

function subscribeToCurrency(listener: () => void) {
  const storageListener = (event: StorageEvent) => {
    if (!event.key || event.key === "currency") listener();
  };
  window.addEventListener("storage", storageListener);
  window.addEventListener(currencyEvent, listener);
  return () => {
    window.removeEventListener("storage", storageListener);
    window.removeEventListener(currencyEvent, listener);
  };
}

function readCurrency(): Currency {
  try {
    return localStorage.getItem("currency") === "USD" ? "USD" : "PKR";
  } catch {
    return inMemoryCurrency;
  }
}

function setCurrency(currency: Currency) {
  inMemoryCurrency = currency;
  try {
    localStorage.setItem("currency", currency);
  } catch {
    // Continue using the selected currency in this tab if storage is disabled.
  }
  window.dispatchEvent(new Event(currencyEvent));
}

const serverCurrency = (): Currency => "PKR";

export const CurrencyProvider = ({ children }: { children: React.ReactNode }) => {
  const currency = useSyncExternalStore(subscribeToCurrency, readCurrency, serverCurrency);
  const toggleCurrency = () => setCurrency(currency === "PKR" ? "USD" : "PKR");
  return (
    <CurrencyContext.Provider value={{ currency, toggleCurrency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
};
