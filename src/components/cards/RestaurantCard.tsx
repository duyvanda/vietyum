import Link from "next/link";
import { Restaurant } from "@/types/restaurant";

interface RestaurantCardProps {
  restaurant: Restaurant;
  featured?: boolean;
}

export function RestaurantCard({
  restaurant,
  featured = false,
}: RestaurantCardProps) {
  return (
    <Link
      href={`/restaurant/${restaurant.id}`}
      className={`bg-surface-container-lowest rounded-xl ambient-shadow border border-[#F2F2F2] overflow-hidden group cursor-pointer block ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      <div
        className={`relative w-full bg-surface-variant overflow-hidden ${
          featured ? "aspect-[2/1]" : "aspect-[3/2]"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-in-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <button
          aria-label={`Save ${restaurant.name}`}
          onClick={(e) => e.preventDefault()}
          className="absolute top-4 right-4 text-white hover:text-primary-container active:scale-90 transition-all p-2 rounded-full bg-black/20 backdrop-blur-sm"
        >
          <span className="material-symbols-outlined">bookmark_border</span>
        </button>
      </div>
      <div className="p-stack-md">
        <div className="flex justify-between items-start mb-stack-sm">
          <h2
            className={`text-on-surface ${
              featured
                ? "font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg"
                : "font-title-lg text-title-lg"
            }`}
          >
            {restaurant.name}
          </h2>
          <div className="flex items-center space-x-1 text-primary-container shrink-0 ml-2">
            <span className="material-symbols-outlined fill text-[20px]">
              star
            </span>
            <span
              className={
                featured ? "font-title-lg text-title-lg" : "font-label-md text-label-md"
              }
            >
              {restaurant.rating}
            </span>
          </div>
        </div>
        <p
          className={`font-body-md text-body-md text-on-surface-variant mb-stack-md ${
            featured ? "line-clamp-2" : "truncate"
          }`}
        >
          {restaurant.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {restaurant.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block bg-[#FFEFE6] text-[#FF7A00] font-label-md text-label-md px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
          <span className="inline-block bg-surface-variant text-on-surface-variant font-caption text-caption px-3 py-1 rounded-full border border-outline-variant">
            {restaurant.priceLevel}
          </span>
        </div>
      </div>
    </Link>
  );
}
