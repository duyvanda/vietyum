"use client";

import { CartItem } from "@/types/cart";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQty: (qty: number) => void;
  onRemove: () => void;
}

export function CartItemRow({ item, onUpdateQty, onRemove }: CartItemRowProps) {
  return (
    <div className="flex items-start gap-4">
      {item.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt={item.name}
          className="w-24 h-24 object-cover rounded-xl shrink-0 border border-outline-variant/30"
        />
      ) : (
        <div className="w-24 h-24 rounded-xl shrink-0 bg-surface-container flex items-center justify-center border border-outline-variant/30">
          <span className="material-symbols-outlined text-outline text-[32px]">
            restaurant
          </span>
        </div>
      )}
      <div className="flex-grow min-w-0">
        <h3 className="font-title-lg text-title-lg text-on-surface mb-1">
          {item.name}
        </h3>
        <p className="font-body-md text-body-md text-on-surface-variant mb-2">
          {item.restaurantName}
        </p>
        <div className="flex justify-between items-center">
          <span className="font-title-lg text-title-lg text-primary">
            ${(item.price * item.qty).toFixed(2)}
          </span>
          <div className="flex items-center gap-3 bg-surface-container-low rounded-full px-3 py-1 border border-outline-variant/50">
            <button
              aria-label="Decrease quantity"
              onClick={() =>
                item.qty <= 1 ? onRemove() : onUpdateQty(item.qty - 1)
              }
              className="text-on-surface-variant hover:text-primary active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-[18px]">
                remove
              </span>
            </button>
            <span className="font-label-md text-label-md text-on-surface w-4 text-center">
              {item.qty}
            </span>
            <button
              aria-label="Increase quantity"
              onClick={() => onUpdateQty(item.qty + 1)}
              className="text-on-surface-variant hover:text-primary active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
