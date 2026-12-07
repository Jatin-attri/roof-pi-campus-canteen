"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "@/hooks/use-cart";

export function ToastBanner() {
  const { toast } = useCart();

  return (
    <div className="pointer-events-none fixed top-20 right-4 left-4 z-50 flex justify-center sm:justify-end no-print">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#27312F]/10 bg-[#27312F] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] shadow-lg"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#A7DCCB]" />
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
