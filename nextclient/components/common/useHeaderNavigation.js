"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function useHeaderNavigation(breakpoint, { resetCtaOnRoute = true } = {}) {
  const pathname = usePathname();
  const [width, setWidth] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [ctaHovered, setCtaHovered] = useState(false);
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
    setHovered(null);
    if (resetCtaOnRoute) setCtaHovered(false);
  }, [pathname, resetCtaOnRoute]);

  const toggleMenu = () => setMenuOpen((previous) => !previous);
  const closeMenu = () => setMenuOpen(false);

  return { pathname, wide, narrow, menuOpen, hovered, setHovered,
    ctaHovered, setCtaHovered, toggleMenu, closeMenu };
}
