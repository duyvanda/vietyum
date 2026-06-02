"use client";

import { useCartStore } from "@/store/cartStore";
import { Restaurant } from "@/types/restaurant";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Props {
  restaurant: Restaurant;
}

export function RestaurantDetailClient({ restaurant }: Props) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const updateQty = useCartStore((s) => s.updateQty);
  const cartItems = useCartStore((s) => s.items);
  const totalQty = useCartStore((s) => s.totalQty)();

  const getItemQty = (id: string) =>
    cartItems.find((i) => i.id === id)?.qty ?? 0;

  const handleAdd = (
    id: string,
    name: string,
    price: number,
    image?: string
  ) => {
    addItem({
      id,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      name,
      price,
      image,
    });
  };

  const handleDecrease = (id: string) => {
    const qty = getItemQty(id);
    updateQty(id, qty - 1);
  };

  return (
    <div className="bg-background text-on-background antialiased min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 left-1/2 -translate-x-1/2 max-w-[480px] w-full z-50 h-16 bg-surface grid grid-cols-3 items-center px-margin-mobile">
        <button
          onClick={() => router.back()}
          aria-label="Go back"
          className="text-primary hover:opacity-80 transition-opacity active:scale-95 flex items-center justify-center p-2 -ml-2"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="font-headline-md text-headline-md text-primary truncate text-center">
          VietYum
        </h1>
        <div className="flex justify-end">
          <Link href="/cart" className="relative p-2">
            <span className="material-symbols-outlined text-primary">
              shopping_bag
            </span>
            {totalQty > 0 && (
              <span className="absolute top-0 right-0 w-5 h-5 bg-primary-container text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {totalQty}
              </span>
            )}
          </Link>
        </div>
      </header>

      <main className="pt-16 pb-8 max-w-2xl mx-auto">
        {/* Hero */}
        <section className="w-full h-80 md:h-96 relative overflow-hidden mb-stack-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover rounded-b-[16px]"
          />
          <div className="absolute bottom-4 right-4">
            <div className="bg-surface/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
              <span className="material-symbols-outlined text-primary fill text-[16px]">
                star
              </span>
              <span className="font-label-md text-label-md text-on-surface">
                {restaurant.rating}
              </span>
            </div>
          </div>
        </section>

        {/* Info */}
        <div className="px-margin-mobile mb-section-padding">
          <div className="flex justify-between items-start mb-stack-md">
            <div>
              <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface mb-2">
                {restaurant.name}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">
                  location_on
                </span>
                {restaurant.location}
              </p>
            </div>
            <button className="bg-surface-container px-3 py-1.5 rounded-full flex items-center gap-1 border border-outline-variant shrink-0 ml-2">
              <span className="material-symbols-outlined text-primary text-[18px]">
                favorite_border
              </span>
            </button>
          </div>

          <div className="flex gap-2 mb-stack-lg flex-wrap">
            {restaurant.tags.map((tag) => (
              <span
                key={tag}
                className="bg-[#FFEFE6] text-primary-container font-label-md text-label-md px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
            <span className="bg-[#FFEFE6] text-primary-container font-label-md text-label-md px-3 py-1 rounded-full">
              {restaurant.priceLevel}
            </span>
          </div>

          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mb-stack-lg">
            {restaurant.description}
          </p>

          <div className="space-y-stack-md py-base border-t border-surface-variant">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-[20px]">
                schedule
              </span>
              <div className="flex flex-col">
                <span className="font-body-md text-on-surface font-semibold">
                  Open Now
                </span>
                <span className="font-caption text-caption text-on-surface-variant">
                  {restaurant.hours}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-[20px]">
                location_on
              </span>
              <div className="flex flex-col">
                <span className="font-body-md text-on-surface font-semibold">
                  {restaurant.address}
                </span>
                <span className="font-caption text-caption text-on-surface-variant">
                  {restaurant.location}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Menu */}
        <section className="px-margin-mobile">
          <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-lg border-b border-surface-variant pb-2">
            Signature Menu
          </h3>
          <div className="flex flex-col gap-stack-lg">
            {restaurant.menu.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 bg-surface rounded-[16px] p-2 border border-transparent hover:border-surface-variant transition-colors"
              >
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-[12px] object-cover shrink-0"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-[12px] bg-surface-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-outline text-[32px]">
                      restaurant
                    </span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h4 className="font-title-lg text-title-lg text-on-surface mb-1">
                    {item.name}
                  </h4>
                  <p className="font-caption text-caption text-on-surface-variant line-clamp-2">
                    {item.description}
                  </p>
                </div>
                <div className="flex flex-col items-end justify-between h-full py-1 shrink-0 gap-2">
                  <span className="font-title-lg text-title-lg text-primary">
                    ${item.price}
                  </span>
                  {getItemQty(item.id) === 0 ? (
                    <button
                      aria-label={`Add ${item.name} to cart`}
                      onClick={() =>
                        handleAdd(item.id, item.name, item.price, item.image)
                      }
                      className="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:opacity-90 active:scale-95 transition-all"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        add
                      </span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() => handleDecrease(item.id)}
                        className="w-7 h-7 rounded-full bg-surface-variant text-on-surface flex items-center justify-center hover:opacity-80 active:scale-95 transition-all"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          remove
                        </span>
                      </button>
                      <span className="font-title-lg text-title-lg text-primary w-5 text-center">
                        {getItemQty(item.id)}
                      </span>
                      <button
                        aria-label="Increase quantity"
                        onClick={() =>
                          handleAdd(item.id, item.name, item.price, item.image)
                        }
                        className="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center hover:opacity-90 active:scale-95 transition-all"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          add
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* FAB — View Cart */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 max-w-[480px] w-full px-margin-mobile z-40">
        <Link
          href="/cart"
          className="w-full max-w-2xl mx-auto bg-primary-container text-on-primary font-title-lg text-title-lg py-3 rounded-full shadow-[0_4px_20px_rgba(255,122,0,0.3)] hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined">shopping_bag</span>
          View Cart{totalQty > 0 ? ` (${totalQty})` : ""}
        </Link>
      </div>
    </div>
  );
}
