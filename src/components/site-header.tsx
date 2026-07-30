import Image from "next/image";
import Link from "next/link";

import { AnimatedButton } from "@/components/ui/animated-button";

const navigation = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Why SplitShire", href: "#why-splitshire" },
  { label: "Gallery styles", href: "#gallery-styles" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
];

function Wordmark() {
  return (
    <Link
      href="/"
      className="brand-link focus-ring"
      aria-label="Nolli home"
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

function MenuIcon({ open = false }: { open?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`size-5 ${open ? "menu-icon-open" : "menu-icon-closed"}`}
      fill="none"
    >
      {open ? (
        <path
          d="m5 5 10 10M15 5 5 15"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M3 6.25h14M3 13.75h14"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link focus-ring">
        Skip to content
      </a>

      <div className="container-shell header-inner">
        <Wordmark />

        <nav aria-label="Primary navigation" className="desktop-nav">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link focus-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="desktop-actions">
          <AnimatedButton href="/sign-in" variant="ghost" size="default">
            Sign in
          </AnimatedButton>
          <AnimatedButton href="/start-free" variant="primary" size="default">
            Start free trial
          </AnimatedButton>
        </div>

        <details className="mobile-details">
          <summary className="mobile-menu-trigger focus-ring">
            <span className="sr-only">Toggle navigation menu</span>
            <MenuIcon />
            <MenuIcon open />
          </summary>

          <div className="mobile-panel">
            <nav aria-label="Mobile navigation" className="mobile-navigation">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="mobile-nav-link focus-ring"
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
