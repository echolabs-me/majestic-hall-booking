"use client";

import { useEffect } from "react";
import { Check, X } from "lucide-react";

export type ToastState = {
  id: number;
  message: string;
  variant: "success" | "error";
} | null;

type Props = {
  toast: ToastState;
  onDismiss: () => void;
};

export default function Toast({ toast, onDismiss }: Props) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onDismiss, 3000);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isSuccess = toast.variant === "success";

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
    >
      <div
        className={`pointer-events-auto flex items-center gap-3 rounded-full border px-5 py-3 shadow-lg shadow-charcoal/10 backdrop-blur
          ${
            isSuccess
              ? "border-emerald-300 bg-emerald-50 text-emerald-800"
              : "border-red-300 bg-red-50 text-red-700"
          }`}
      >
        <span
          className={`inline-flex h-6 w-6 items-center justify-center rounded-full
            ${isSuccess ? "bg-emerald-500 text-white" : "bg-red-500 text-white"}`}
        >
          {isSuccess ? (
            <Check className="h-4 w-4" strokeWidth={3} />
          ) : (
            <X className="h-4 w-4" strokeWidth={3} />
          )}
        </span>
        <p className="text-sm font-medium">{toast.message}</p>
      </div>
    </div>
  );
}
