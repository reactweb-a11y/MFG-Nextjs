"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function useHeaderNavigation(breakpoint) {
  const pathname = usePathname();
  const [width, setWidth] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const wide = width !== null && width > breakpoint;
  const narrow = width !== null && !wide;

  useEffect(() => {
    const handleResize = () => {
      const nextWidth = window.innerWidth;
      setWidth(nextWidth);
      if (nextWidth > breakpoint) setMenuOpen(false);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoint]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const toggleMenu = () => setMenuOpen((previous) => !previous);
  const closeMenu = () => setMenuOpen(false);

  return { pathname, wide, narrow, menuOpen, toggleMenu, closeMenu };
}
