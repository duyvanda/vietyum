"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";

const PAYMENT_METHODS = [
  { value: "apple_pay", label: "Apple Pay", icon: "phone_iphone" },
  {
    value: "credit_card",
    label: "•••• 4242",
    icon: "credit_card",
    sub: "Expires 12/25",
  },
  { value: "cash", label: "Pay at Restaurant", icon: "payments" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clear } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState("apple_pay");
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const serviceFee = subtotal * 0.10;
  const tax = subtotal * 0.09;
  const total = subtotal + serviceFee + tax;

  const handleConfirm = () => {
    if (processing || success) return;
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      clear();
      setTimeout(() => router.push("/discover"), 2000);
    }, 1500);
  };

  return (
    <div className="bg-background text-on-background antialiased min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-1/2 -translate-x-1/2 max-w-[480px] w-full z-50 flex items-center px-margin-mobile h-16 bg-surface justify-center">
        <button
          onClick={() => router.back()}
          aria-label="Go back"
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-variant transition-colors absolute left-margin-mobile"
        >
          <span className="material-symbols-outlined text-on-surface">
            arrow_back
          </span>
        </button>
        <h1 className="font-headline-md text-headline-md text-primary">
          VietYum Checkout
        </h1>
      </header>

      <main className="flex-grow pt-[88px] pb-32 px-margin-mobile max-w-lg mx-auto w-full">
        {/* Order Summary */}
        <section className="mb-stack-lg">
          <h2 className="font-title-lg text-title-lg text-on-surface mb-stack-md">
            Order Summary
          </h2>
          <div className="bg-surface rounded-xl p-6 ambient-shadow border border-outline-variant/30 flex flex-col gap-4">
            {items.length > 0 ? (
              items.map((item) => (
                <div key={item.id} className="flex justify-between items-start">
                  <div>
                    <h3 className="font-body-lg text-body-lg text-on-surface font-semibold">
                      {item.name}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                      {item.qty} × ${item.price}
                    </p>
                  </div>
                  <span className="font-body-lg text-body-lg text-on-surface">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))
            ) : (
              <p className="font-body-md text-body-md text-on-surface-variant">
                No items in cart
              </p>
            )}

            <hr className="border-t border-outline-variant/50 my-2" />
            <div className="flex justify-between items-center">
              <span className="font-body-md text-body-md text-on-surface-variant">
                Subtotal
              </span>
              <span className="font-body-md text-body-md text-on-surface">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-body-md text-body-md text-on-surface-variant">
                Service Fee (10%)
              </span>
              <span className="font-body-md text-body-md text-on-surface">
                ${serviceFee.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-body-md text-body-md text-on-surface-variant">
                Tax (9%)
              </span>
              <span className="font-body-md text-body-md text-on-surface">
                ${tax.toFixed(2)}
              </span>
            </div>
            <div className="mt-4 pt-4 border-t border-outline-variant flex justify-between items-end">
              <span className="font-title-lg text-title-lg text-on-surface">
                Total
              </span>
              <span className="font-display-lg text-display-lg text-primary">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </section>

        {/* Payment Method */}
        <section className="mb-stack-lg">
          <h2 className="font-title-lg text-title-lg text-on-surface mb-stack-md">
            Payment Method
          </h2>
          <div className="flex flex-col gap-3">
            {PAYMENT_METHODS.map((method) => (
              <label
                key={method.value}
                className={`relative flex items-center justify-between p-4 rounded-xl border cursor-pointer hover:bg-surface-variant/20 transition-colors ${
                  paymentMethod === method.value
                    ? "border-primary bg-primary-container/10"
                    : "border-outline-variant/50 bg-surface"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-on-surface">
                    <span className="material-symbols-outlined">
                      {method.icon}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body-lg text-body-lg text-on-surface font-semibold">
                      {method.label}
                    </span>
                    {method.sub && (
                      <span className="font-caption text-caption text-on-surface-variant">
                        {method.sub}
                      </span>
                    )}
                  </div>
                </div>
                <input
                  type="radio"
                  name="payment_method"
                  value={method.value}
                  checked={paymentMethod === method.value}
                  onChange={() => setPaymentMethod(method.value)}
                  className="w-5 h-5 accent-primary"
                />
              </label>
            ))}
          </div>
        </section>

        {/* Secure Note */}
        <div className="flex items-center justify-center gap-2 mt-8 text-on-surface-variant opacity-80">
          <span className="material-symbols-outlined text-sm">lock</span>
          <span className="font-caption text-caption">
            Payments are secure and encrypted.
          </span>
        </div>
      </main>

      {/* Bottom Action */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 max-w-[480px] w-full bg-surface/90 backdrop-blur-md border-t border-outline-variant/20 p-4 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-40">
        <div className="max-w-lg mx-auto w-full">
          <button
            onClick={handleConfirm}
            disabled={processing || success}
            className={`w-full font-title-lg text-title-lg py-4 rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 ${
              success
                ? "bg-green-500 text-white"
                : "bg-primary-container text-on-primary-container hover:opacity-90 active:scale-[0.98]"
            } disabled:opacity-75 disabled:cursor-not-allowed`}
          >
            {success ? (
              <>
                <span className="material-symbols-outlined">check_circle</span>
                Payment Successful
              </>
            ) : processing ? (
              "Processing..."
            ) : (
              <>
                <span className="material-symbols-outlined">lock_open</span>
                Confirm &amp; Pay
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
