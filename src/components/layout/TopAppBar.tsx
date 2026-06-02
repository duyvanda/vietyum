"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

interface TopAppBarProps {
  showBack?: boolean;
  title?: string;
  rightSlot?: React.ReactNode;
}

export function TopAppBar({
  showBack = false,
  title = "VietYum",
  rightSlot,
}: TopAppBarProps) {
  const router = useRouter();
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (showBack) return;
    let lastScrollTop = 0;
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (barRef.current) {
        if (scrollTop > lastScrollTop && scrollTop > 64) {
          barRef.current.style.transform = "translateY(-100%)";
        } else {
          barRef.current.style.transform = "translateY(0)";
        }
      }
      lastScrollTop = scrollTop;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showBack]);

  if (showBack) {
    return (
      <header className="fixed top-0 left-1/2 -translate-x-1/2 max-w-[480px] w-full z-50 h-16 bg-surface grid grid-cols-3 items-center px-margin-mobile">
        <button
          onClick={() => router.back()}
          aria-label="Go back"
          className="text-primary hover:opacity-80 transition-opacity active:scale-95 flex items-center justify-center p-2 -ml-2"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="font-headline-md text-headline-md text-primary truncate text-center">
          {title}
        </h1>
        <div className="flex justify-end">{rightSlot}</div>
      </header>
    );
  }

  return (
    <header
      ref={barRef}
      className="fixed top-0 left-1/2 -translate-x-1/2 max-w-[480px] w-full z-50 flex items-center justify-center px-margin-mobile h-16 bg-surface transition-transform duration-300"
    >
      <h1 className="font-headline-md text-headline-md text-primary">
        {title}
      </h1>
    </header>
  );
}
