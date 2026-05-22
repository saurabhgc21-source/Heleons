"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import type { Product } from "@/lib/brands";

type OrderModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  brandName: string;
  product: Product | null;
  quantity: number;
};

const PAYMENT_OPTIONS = ["Bank Transfer", "Crypto Currency", "Card Payment"] as const;

type PaymentOption = (typeof PAYMENT_OPTIONS)[number];

export function OrderModal({ open, onOpenChange, brandName, product, quantity }: OrderModalProps) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    company: "",
    message: "",
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentOption>(PAYMENT_OPTIONS[0]);
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: keyof typeof formState, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const submitInquiry = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!product) return;

    setStatus("pending");
    setError(null);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          brand: brandName,
          product: product.name,
          quantity,
          paymentMethod,
          customer: formState,
          notes: formState.message,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to submit inquiry.");
      }

      setStatus("success");
      setFormState({ name: "", email: "", phone: "", country: "", company: "", message: "" });
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Submission failed.");
    }
  };

  const closeModal = () => {
    setStatus("idle");
    setError(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={closeModal}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="font-display text-3xl">Submit a premium inquiry</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Complete your order request for {product?.name ?? "this product"}. Your selected quantity will be included automatically.
          </DialogDescription>
        </DialogHeader>

        {status === "success" ? (
          <div className="rounded-3xl border border-lime/20 bg-lime/10 p-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-lime" />
            <h3 className="mt-6 font-display text-2xl">Inquiry submitted</h3>
            <p className="mt-3 text-muted-foreground">
              Thank you. Our partnership team will review your request and respond within 24 business hours.
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-ink/90"
            >
              Close panel
            </button>
          </div>
        ) : (
          <form onSubmit={submitInquiry} className="grid gap-6">
            <div className="space-y-5 rounded-3xl border border-black/10 bg-slate-50 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Brand</p>
                  <p className="mt-2 text-sm font-semibold text-ink">{brandName}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Product</p>
                  <p className="mt-2 text-sm font-semibold text-ink">{product?.name}</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Quantity</p>
                  <p className="mt-2 text-sm font-semibold text-ink">{quantity}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Preferred payment</p>
                  <div className="mt-3 grid gap-2">
                    {PAYMENT_OPTIONS.map((option) => (
                      <label key={option} className="inline-flex items-center gap-3 rounded-3xl border border-black/10 bg-white px-4 py-3">
                        <input
                          type="radio"
                          name="payment"
                          value={option}
                          checked={paymentMethod === option}
                          onChange={() => setPaymentMethod(option)}
                          className="h-4 w-4 accent-lime"
                        />
                        <span className="text-sm text-ink">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Name</span>
                <input
                  value={formState.name}
                  onChange={(event) => handleChange("name", event.target.value)}
                  required
                  className="mt-2 w-full rounded-3xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-lime/70"
                  placeholder="Full name"
                />
              </label>
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Email</span>
                <input
                  value={formState.email}
                  onChange={(event) => handleChange("email", event.target.value)}
                  type="email"
                  required
                  className="mt-2 w-full rounded-3xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-lime/70"
                  placeholder="email@company.com"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Phone</span>
                <input
                  value={formState.phone}
                  onChange={(event) => handleChange("phone", event.target.value)}
                  required
                  className="mt-2 w-full rounded-3xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-lime/70"
                  placeholder="Country code + number"
                />
              </label>
              <label className="block">
                <span className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Company</span>
                <input
                  value={formState.company}
                  onChange={(event) => handleChange("company", event.target.value)}
                  required
                  className="mt-2 w-full rounded-3xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-lime/70"
                  placeholder="Company name"
                />
              </label>
            </div>

            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Country</span>
              <input
                value={formState.country}
                onChange={(event) => handleChange("country", event.target.value)}
                required
                className="mt-2 w-full rounded-3xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-lime/70"
                placeholder="Country"
              />
            </label>

            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Message</span>
              <textarea
                value={formState.message}
                onChange={(event) => handleChange("message", event.target.value)}
                required
                className="mt-2 min-h-[140px] w-full rounded-[2rem] border border-black/10 bg-white px-4 py-4 text-sm text-ink outline-none transition focus:border-lime/70"
                placeholder="Tell us about your market, required volumes, and delivery timeline."
              />
            </label>

            {error && <p className="rounded-3xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}

            <DialogFooter>
              <button
                type="button"
                onClick={closeModal}
                className="inline-flex items-center justify-center rounded-full border border-black/10 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-black/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={status === "pending"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink/90 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "pending" ? "Sending inquiry…" : "Submit inquiry"}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </DialogFooter>
          </form>
        )}

      </DialogContent>
    </Dialog>
  );
}
