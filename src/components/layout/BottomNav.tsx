import Link from "next/link";

type NavKey = "discover" | "saved" | "reservations" | "profile";

interface BottomNavProps {
  active: NavKey;
}

const NAV_ITEMS: {
  key: NavKey;
  label: string;
  icon: string;
  href: string;
}[] = [
  { key: "discover", label: "Discover", icon: "explore", href: "/discover" },
  { key: "saved", label: "Saved", icon: "bookmark", href: "#" },
  { key: "reservations", label: "Reservations", icon: "restaurant", href: "#" },
  { key: "profile", label: "Profile", icon: "person", href: "#" },
];

export function BottomNav({ active }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 max-w-[480px] w-full z-50 flex justify-around items-center px-4 py-3 pb-safe bg-surface shadow-[0_-4px_20px_rgba(0,0,0,0.04)] rounded-t-xl">
      {NAV_ITEMS.map((item) => {
        const isActive = active === item.key;
        return (
          <Link
            key={item.key}
            href={item.href}
            className={`flex flex-col items-center justify-center px-3 py-1 rounded-xl active:scale-90 transition-all duration-200 ${
              isActive
                ? "text-primary bg-surface-container-low"
                : "text-on-surface-variant hover:bg-surface-variant/50"
            }`}
          >
            <span
              className={`material-symbols-outlined${isActive ? " fill" : ""}`}
            >
              {item.icon}
            </span>
            <span className="font-label-md text-label-md mt-1">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
