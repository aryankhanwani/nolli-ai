"use client";

import Image from "next/image";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { AnimatedButton } from "@/components/ui/animated-button";
import { MenuIcon, type MenuIconHandle } from "@/components/ui/menu-icon";

const navigation = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Compare", href: "#compare" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
];

/** Nav item with a two-layer text roll-up on hover. */
function NavLink({ label, href }: { label: string; href: string }) {
  return (
    <a href={href} className="nav-link focus-ring">
      <span className="nav-link-inner">
        <span className="nav-link-text">{label}</span>
        <span className="nav-link-text" aria-hidden="true">
          {label}
        </span>
      </span>
    </a>
  );
}

function Wordmark() {
  const pathname = usePathname();
  const lenis = useLenis();

  // Already on the homepage: a route change won't happen, so scroll to
  // top ourselves instead of leaving the click looking like a no-op.
  const handleClick = () => {
    if (pathname !== "/") return;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <Link
      href="/"
      className="brand-link focus-ring"
      aria-label="Nolli home"
      onClick={handleClick}
    >
      <Image
        src="/logo-white.png"
        alt=""
        width={2027}
        height={776}
        className="brand-logo"
        priority
      />
    </Link>
  );
}

export function SiteHeader() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScroll = useRef(0);
  const menuIconRef = useRef<MenuIconHandle>(null);

  // Morph the hamburger into an X (and back) whenever the menu opens/closes,
  // regardless of what drove the state change (tap or scroll auto-close).
  useEffect(() => {
    if (menuOpen) {
      menuIconRef.current?.startAnimation();
    } else {
      menuIconRef.current?.stopAnimation();
    }
  }, [menuOpen]);

  // Hide on scroll down, reveal on scroll up. Driven by Lenis so it stays in
  // sync with the smooth-scroll position rather than the native scrollY. We also
  // track whether the page has scrolled so the glass background can expand to
  // fill the full bar.
  useLenis(({ scroll }) => {
    const diff = scroll - lastScroll.current;
    lastScroll.current = scroll;

    if (scroll < 80) {
      setHidden(false);
    } else if (diff > 4) {
      setHidden(true);
      // Drop the open state so a later scroll-up never re-reveals a stale menu.
      setMenuOpen(false);
    } else if (diff < -4) {
      setHidden(false);
    }

    setScrolled(scroll > 24);
  });

  return (
    <header
      className={`site-header${hidden ? " site-header-hidden" : ""}${
        scrolled ? " site-header-scrolled" : ""
      }`}
    >
      <a href="#main-content" className="skip-link focus-ring">
        Skip to content
      </a>

      <div className="container-shell header-inner">
        <Wordmark />

        <nav aria-label="Primary navigation" className="desktop-nav">
          {navigation.map((item) => (
            <NavLink key={item.label} label={item.label} href={item.href} />
          ))}
        </nav>

        <div className="desktop-actions">
          <AnimatedButton href="/sign-in" variant="outline" size="default">
            Sign in
          </AnimatedButton>
          <AnimatedButton href="/start-free" variant="primary" size="default">
            Start free trial
          </AnimatedButton>
        </div>

        <details
          className="mobile-details"
          open={menuOpen}
          onToggle={(event) => setMenuOpen(event.currentTarget.open)}
        >
          <summary className="mobile-menu-trigger focus-ring">
            <span className="sr-only">Toggle navigation menu</span>
            <MenuIcon ref={menuIconRef} size={22} className="menu-icon" />
          </summary>

          <div className="mobile-panel">
            <nav aria-label="Mobile navigation" className="mobile-navigation">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="mobile-nav-link focus-ring"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mobile-actions">
              <AnimatedButton href="/sign-in" variant="outline" size="default">
                Sign in
              </AnimatedButton>
              <AnimatedButton href="/start-free" variant="primary" size="default">
                Start free
              </AnimatedButton>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
