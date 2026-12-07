"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { findValidTable } from "@/data/tables";
import {
  addItemToCart,
  removeCartItem,
  syncCartWithMenu,
  updateCartItemQuantity,
  updateCartItemVariant,
} from "@/lib/cart";
import { calculateCartTotals } from "@/lib/pricing";
import type { CartItem, OrderRecord, OrderType } from "@/types/order";

const CART_STORAGE_KEY = "roofpi_cart_v1";
const ORDER_CONTEXT_KEY = "roofpi_order_context_v1";
const ACTIVE_ORDER_KEY = "roofpi_active_order_v1";

interface OrderContextState {
  orderType: OrderType;
  tableId?: string;
  qrDetected: boolean;
}

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreSnapshot {
  items: CartItem[];
  orderContext: OrderContextState;
  activeOrder: OrderRecord | null;
  hydrated: boolean;
}

const SERVER_SNAPSHOT: StoreSnapshot = {
  items: [],
  orderContext: {
    orderType: "dine-in",
    tableId: undefined,
    qrDetected: false,
  },
  activeOrder: null,
  hydrated: false,
};

let clientSnapshot: StoreSnapshot | null = null;
const listeners = new Set<() => void>();

function readInitialClientSnapshot(): StoreSnapshot {
  if (clientSnapshot) return clientSnapshot;

  let items: CartItem[] = [];
  let orderContext: OrderContextState = { ...SERVER_SNAPSHOT.orderContext };
  let activeOrder: OrderRecord | null = null;

  try {
    const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (savedCart) {
      const parsed = JSON.parse(savedCart) as CartItem[];
      if (Array.isArray(parsed)) {
        items = syncCartWithMenu(parsed);
      }
    }

    const savedCtx = window.sessionStorage.getItem(ORDER_CONTEXT_KEY);
    if (savedCtx) {
      const parsedCtx = JSON.parse(savedCtx) as OrderContextState;
      if (
        parsedCtx &&
        (parsedCtx.orderType === "dine-in" || parsedCtx.orderType === "takeaway")
      ) {
        const validTable = findValidTable(parsedCtx.tableId);
        orderContext = {
          orderType: parsedCtx.orderType,
          tableId: validTable?.id,
          qrDetected: Boolean(parsedCtx.qrDetected && validTable),
        };
      }
    }

    const savedOrder = window.sessionStorage.getItem(ACTIVE_ORDER_KEY);
    if (savedOrder) {
      const parsedOrder = JSON.parse(savedOrder) as OrderRecord;
      if (parsedOrder && parsedOrder.token && Array.isArray(parsedOrder.items)) {
        activeOrder = parsedOrder;
      }
    }
  } catch {
    // Ignore storage parsing errors
  }

  clientSnapshot = {
    items,
    orderContext,
    activeOrder,
    hydrated: true,
  };
  return clientSnapshot;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getClientSnapshot(): StoreSnapshot {
  return readInitialClientSnapshot();
}

function getServerSnapshot(): StoreSnapshot {
  return SERVER_SNAPSHOT;
}

function commitSnapshot(updater: (prev: StoreSnapshot) => StoreSnapshot) {
  const prev = readInitialClientSnapshot();
  const next = updater(prev);
  clientSnapshot = next;

  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next.items));
    window.sessionStorage.setItem(
      ORDER_CONTEXT_KEY,
      JSON.stringify(next.orderContext)
    );
    if (next.activeOrder) {
      window.sessionStorage.setItem(
        ACTIVE_ORDER_KEY,
        JSON.stringify(next.activeOrder)
      );
    } else {
      window.sessionStorage.removeItem(ACTIVE_ORDER_KEY);
    }
  } catch {
    // Ignore storage quota errors
  }

  for (const listener of listeners) {
    listener();
  }
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  grandTotal: number;
  hydrated: boolean;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (menuItemId: string, variantId?: string, quantity?: number) => void;
  setQuantity: (cartKey: string, quantity: number) => void;
  removeItem: (cartKey: string) => void;
  changeVariant: (cartKey: string, nextVariantId: string) => void;
  clearCart: () => void;
  orderContext: OrderContextState;
  setOrderTypeContext: (
    orderType: OrderType,
    tableId?: string,
    qrDetected?: boolean
  ) => void;
  applyTableFromQuery: (rawTableId?: string | null) => boolean;
  activeOrder: OrderRecord | null;
  saveActiveOrder: (order: OrderRecord) => void;
  clearActiveOrder: () => void;
  toast: ToastMessage | null;
  showToast: (text: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((text: string) => {
    const id = Date.now();
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 2600);
  }, []);

  const addItem = useCallback(
    (menuItemId: string, variantId?: string, quantity: number = 1) => {
      commitSnapshot((prev) => ({
        ...prev,
        items: addItemToCart(prev.items, menuItemId, variantId, quantity),
      }));
      showToast("Added to your Roof Pi tray");
    },
    [showToast]
  );

  const setQuantity = useCallback((cartKey: string, quantity: number) => {
    commitSnapshot((prev) => ({
      ...prev,
      items: updateCartItemQuantity(prev.items, cartKey, quantity),
    }));
  }, []);

  const removeItem = useCallback((cartKey: string) => {
    commitSnapshot((prev) => ({
      ...prev,
      items: removeCartItem(prev.items, cartKey),
    }));
  }, []);

  const changeVariant = useCallback((cartKey: string, nextVariantId: string) => {
    commitSnapshot((prev) => ({
      ...prev,
      items: updateCartItemVariant(prev.items, cartKey, nextVariantId),
    }));
  }, []);

  const clearCart = useCallback(() => {
    commitSnapshot((prev) => ({
      ...prev,
      items: [],
    }));
  }, []);

  const setOrderTypeContext = useCallback(
    (orderType: OrderType, tableId?: string, qrDetected: boolean = false) => {
      const validTable = findValidTable(tableId);
      commitSnapshot((prev) => ({
        ...prev,
        orderContext: {
          orderType,
          tableId: orderType === "dine-in" ? validTable?.id : undefined,
          qrDetected:
            orderType === "dine-in" && Boolean(validTable) && qrDetected,
        },
      }));
    },
    []
  );

  const applyTableFromQuery = useCallback((rawTableId?: string | null) => {
    const validTable = findValidTable(rawTableId);
    if (!validTable) return false;
    commitSnapshot((prev) => {
      if (
        prev.orderContext.orderType === "dine-in" &&
        prev.orderContext.tableId === validTable.id &&
        prev.orderContext.qrDetected
      ) {
        return prev;
      }
      return {
        ...prev,
        orderContext: {
          orderType: "dine-in",
          tableId: validTable.id,
          qrDetected: true,
        },
      };
    });
    return true;
  }, []);

  const saveActiveOrder = useCallback((order: OrderRecord) => {
    commitSnapshot((prev) => ({
      ...prev,
      activeOrder: order,
    }));
  }, []);

  const clearActiveOrder = useCallback(() => {
    commitSnapshot((prev) => ({
      ...prev,
      activeOrder: null,
    }));
  }, []);

  const totals = useMemo(
    () => calculateCartTotals(snapshot.items),
    [snapshot.items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items: snapshot.items,
      itemCount: totals.itemCount,
      grandTotal: totals.grandTotal,
      hydrated: snapshot.hydrated,
      isCartOpen,
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
      addItem,
      setQuantity,
      removeItem,
      changeVariant,
      clearCart,
      orderContext: snapshot.orderContext,
      setOrderTypeContext,
      applyTableFromQuery,
      activeOrder: snapshot.activeOrder,
      saveActiveOrder,
      clearActiveOrder,
      toast,
      showToast,
    }),
    [
      snapshot,
      totals,
      isCartOpen,
      addItem,
      setQuantity,
      removeItem,
      changeVariant,
      clearCart,
      setOrderTypeContext,
      applyTableFromQuery,
      saveActiveOrder,
      clearActiveOrder,
      toast,
      showToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
