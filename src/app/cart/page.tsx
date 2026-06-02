"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { CartItemRow } from "@/components/cart/CartItemRow";

export default function CartPage() {
  const router = useRouter();
  const { items, updateQty, removeItem } = useCartStore();
  const [promoCode, setPromoCode] = useState("");
  const [notes, setNotes] = useState("");

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const serviceFee = subtotal * 0.10;
  const tax = subtotal * 0.09;
  const total = subtotal + serviceFee + tax;

  return (
    <div className="bg-background text-on-background antialiased pb-[120px] min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-1/2 -translate-x-1/2 max-w-[480px] w-full z-50 flex items-center px-margin-mobile h-16 bg-surface">
        <button
          onClick={() => router.back()}
          aria-label="Go Back"
          className="text-primary hover:opacity-80 transition-opacity active:scale-95 p-2 -ml-2 rounded-full hover:bg-surface-variant/50 relative z-10"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="font-headline-md text-headline-md text-primary absolute left-1/2 -translate-x-1/2">
          VietYum Cart
        </div>
      </header>

      <main className="px-margin-mobile pt-24 max-w-lg mx-auto">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <span className="material-symbols-outlined text-outline text-[64px]">
              shopping_bag
            </span>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Your cart is empty
            </p>
            <Link
              href="/discover"
              className="bg-primary-container text-on-primary font-label-md text-label-md px-6 py-3 rounded-full"
            >
              Explore Restaurants
            </Link>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <section className="flex flex-col gap-stack-lg mb-8">
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onUpdateQty={(qty) => updateQty(item.id, qty)}
                  onRemove={() => removeItem(item.id)}
                />
              ))}
            </section>

            <hr className="border-outline-variant/30 mb-8" />

            {/* Special Requests */}
            <section className="mb-8">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-4">
                Special Requests
              </h3>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-4 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                <div className="flex items-start gap-2 mb-2">
                  <span className="material-symbols-outlined text-outline">
                    info
                  </span>
                  <span className="font-label-md text-label-md text-on-surface-variant uppercase">
                    Dietary Note / Allergy Information
                  </span>
                </div>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-transparent border-none p-0 focus:ring-0 font-body-lg text-body-lg text-on-surface placeholder:text-on-surface-variant/50 resize-none outline-none"
                  placeholder="e.g. No cilantro, peanut allergy..."
                  rows={3}
                />
              </div>
            </section>

            {/* Promo Code */}
            <section className="mb-8">
              <div className="flex items-center gap-2 bg-surface-container-low rounded-xl p-2 border border-outline-variant/50">
                <span className="material-symbols-outlined text-outline ml-2">
                  local_offer
                </span>
                <input
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                  className="flex-grow bg-transparent border-none p-2 font-body-lg text-body-lg text-on-surface placeholder:text-on-surface-variant/50 uppercase outline-none"
                  placeholder="Add promo code"
                  type="text"
                />
                <button className="font-label-md text-label-md text-primary bg-primary-container/10 px-4 py-2 rounded-lg hover:bg-primary-container/20 transition-colors">
                  APPLY
                </button>
              </div>
            </section>

            {/* Summary */}
            <section className="bg-surface-container-low rounded-2xl p-6 mb-8 border border-outline-variant/30">
              <div className="flex justify-between items-center mb-3">
                <span className="font-body-lg text-body-lg text-on-surface-variant">
                  Subtotal
                </span>
                <span className="font-body-lg text-body-lg text-on-surface">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center mb-3">
                <span className="font-body-lg text-body-lg text-on-surface-variant">
                  Service Fee (10%)
                </span>
                <span className="font-body-lg text-body-lg text-on-surface">
                  ${serviceFee.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center mb-3">
                <span className="font-body-lg text-body-lg text-on-surface-variant">
                  Tax (9%)
                </span>
                <span className="font-body-lg text-body-lg text-on-surface">
                  ${tax.toFixed(2)}
                </span>
              </div>
              <hr className="border-outline-variant/50 my-4" />
              <div className="flex justify-between items-center">
                <span className="font-headline-md text-headline-md text-on-surface">
                  Total
                </span>
                <span className="font-display-lg text-display-lg text-primary">
                  ${total.toFixed(2)}
                </span>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Bottom Checkout Bar */}
      {items.length > 0 && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 max-w-[480px] w-full z-50 bg-surface shadow-[0_-8px_30px_rgba(0,0,0,0.08)] px-margin-mobile py-4 pb-safe border-t border-outline-variant/20">
          <div className="max-w-lg mx-auto flex gap-4 items-center">
            <div className="hidden sm:flex flex-col shrink-0">
              <span className="font-label-md text-label-md text-on-surface-variant uppercase">
                Total
              </span>
              <span className="font-title-lg text-title-lg text-primary">
                ${total.toFixed(2)}
              </span>
            </div>
            <Link
              href="/checkout"
              className="flex-grow bg-primary-container text-on-primary font-title-lg text-title-lg py-4 rounded-xl hover:opacity-90 active:scale-[0.98] transition-all flex justify-center items-center gap-2 shadow-sm"
            >
              Proceed to Checkout
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
