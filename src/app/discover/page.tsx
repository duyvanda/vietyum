"use client";

import { useState } from "react";
import { TopAppBar } from "@/components/layout/TopAppBar";
import { BottomNav } from "@/components/layout/BottomNav";
import { RestaurantCard } from "@/components/cards/RestaurantCard";
import { restaurants } from "@/lib/mockData";

const CATEGORIES = [
  "All Categories",
  "Fine Dining",
  "Street Food",
  "Vegan-Friendly",
  "Cocktail Bars",
];

export default function DiscoverPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Categories");

  const filtered = restaurants.filter((r) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.tags.some((t) => t.toLowerCase().includes(q)) ||
      r.location.toLowerCase().includes(q);
    const matchesCategory =
      activeCategory === "All Categories" ||
      r.tags.some((t) =>
        t.toLowerCase().includes(activeCategory.toLowerCase())
      );
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-background text-on-background antialiased">
      <TopAppBar />

      {/* Main Content */}
      <main className="w-full pt-16 pb-28">
        {/* Search */}
        <section className="px-margin-mobile pt-stack-lg pb-base">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-outline">search</span>
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-surface-container-lowest border-b border-outline-variant py-4 pl-12 pr-4 font-body-lg text-body-lg text-on-surface focus:outline-none focus:border-primary placeholder:text-on-surface-variant/50 transition-colors"
              placeholder="Search restaurants..."
            />
          </div>
        </section>

        {/* Category Chips */}
        <section className="px-margin-mobile py-base mb-stack-md">
          <div className="flex space-x-stack-md overflow-x-auto no-scrollbar pb-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 font-label-md text-label-md px-4 py-2 rounded-full whitespace-nowrap active:scale-95 transition-all ${
                  activeCategory === cat
                    ? "bg-primary-container text-on-primary-container"
                    : "bg-[#FFEFE6] text-[#FF7A00] hover:bg-surface-variant/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Restaurant Grid */}
        <section className="px-margin-mobile grid grid-cols-1 gap-stack-lg">
          {filtered.length === 0 ? (
            <div className="col-span-full flex flex-col items-center py-20 gap-3 text-on-surface-variant">
              <span className="material-symbols-outlined text-[48px]">
                search_off
              </span>
              <p className="font-body-lg text-body-lg">No restaurants found</p>
            </div>
          ) : (
            filtered.map((restaurant, index) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                featured={index === 0}
              />
            ))
          )}
        </section>
      </main>

      <BottomNav active="discover" />
    </div>
  );
}
