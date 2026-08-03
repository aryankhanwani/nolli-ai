import Image from "next/image";
import Link from "next/link";

import { BeforeAfterSection } from "@/components/before-after-section";
import { ComparisonSection } from "@/components/comparison-section";
import { FeatureShowcaseSection } from "@/components/feature-showcase-section";
import { HeroSection } from "@/components/hero-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { SiteHeader } from "@/components/site-header";
import { StatsBand } from "@/components/stats-band";
import { TestimonialsSection } from "@/components/testimonials-section";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Reveal, RevealItem } from "@/components/ui/reveal";

const planIncludes = [
  "Up to 800 photorealistic renders a month",
  "3,500 render credits every month",
  "20 image-to-video exports",
  "Every gallery style, interior & exterior",
  "Unlimited private downloads",
  "3–5 second render speed",
];

const footerGroups: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Features", href: "#features" },
      { label: "Compare", href: "#compare" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Testimonials", href: "#testimonials" },
      { label: "Sign in", href: "/sign-in" },
      { label: "Start free trial", href: "/start-free" },
    ],
  },
];

const footerSocials: { label: string; href: string; icon: "x" | "linkedin" | "instagram" }[] = [
  { label: "Nolli on X", href: "https://x.com", icon: "x" },
  { label: "Nolli on LinkedIn", href: "https://www.linkedin.com", icon: "linkedin" },
  { label: "Nolli on Instagram", href: "https://www.instagram.com", icon: "instagram" },
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8.4l2.7 2.7L12.6 4.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SocialIcon({ icon }: { icon: "x" | "linkedin" | "instagram" }) {
  if (icon === "x") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.53 3h3.02l-6.6 7.54L21.75 21h-6.06l-4.75-6.2L5.5 21H2.47l7.06-8.07L2.25 3h6.21l4.29 5.67L17.53 3Zm-1.06 16.2h1.67L7.62 4.7H5.83l10.64 14.5Z" />
      </svg>
    );
  }
  if (icon === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.35c0-1.28-.02-2.92-1.9-2.92-1.9 0-2.19 1.38-2.19 2.82V21H9V9Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
    </svg>
  );
}

function PricingSection() {
  return (
    <section
      id="pricing"
      className="content-section pricing-section"
      aria-labelledby="pricing-heading"
    >
      <div className="container-shell">
        <Reveal className="pricing-intro">
          <RevealItem as="span" className="pricing-pill">
            Simple pricing
          </RevealItem>
          <RevealItem as="h2" id="pricing-heading">
            One plan. Everything included.
          </RevealItem>
          <RevealItem as="p">
            Start free for 7 days. No commitment, cancel anytime.
          </RevealItem>
        </Reveal>

        <Reveal className="price-card" amount={0.25}>
          <RevealItem className="price-plan">
            <span className="trial-badge">7-day free trial</span>
            <div className="price-row">
              <span className="price-currency">₹</span>
              <strong>2,500</strong>
              <span className="price-period">/mo</span>
            </div>
            <p className="billing-note">
              Free for 7 days, then billed monthly. Cancel anytime.
            </p>
            <AnimatedButton
              href="/start-free"
              variant="primary"
              className="price-cta"
            >
              Start your free trial
            </AnimatedButton>
            <p className="risk-note">No card charged for the first 7 days.</p>
          </RevealItem>

          <RevealItem className="price-features">
            <p className="price-features-label">Everything included</p>
            <ul className="price-list">
              {planIncludes.map((item) => (
                <li key={item}>
                  <span className="price-check">
                    <CheckIcon />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="price-note">
              Need more power? Buy extra credits anytime — no plan upgrade
              required.
            </p>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-shell footer-inner">
        <div className="footer-brand">
          <Link
            href="/"
            className="footer-brand-link focus-ring"
            aria-label="Nolli home"
          >
            <Image
              src="/logo-white.png"
              alt="Nolli"
              width={2027}
              height={776}
              className="footer-logo"
            />
          </Link>
          <p>
            AI rendering for architects and interior designers who need faster
            client-ready visuals.
          </p>
          <div className="footer-social">
            {footerSocials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="footer-social-link focus-ring"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <SocialIcon icon={social.icon} />
              </a>
            ))}
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {footerGroups.map((group) => (
            <div className="footer-link-group" key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="footer-nav-link focus-ring">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Oversized wordmark rising from the base edge — the closing beat.
          Split per-letter so each glyph lifts and glows on hover. */}
      <div className="footer-wordmark container-shell" aria-hidden="true">
        {"Nolli".split("").map((letter, index) => (
          <span key={index} className="footer-wordmark-letter">
            {letter}
          </span>
        ))}
      </div>

      <div className="footer-bottom">
        <div className="container-shell footer-bottom-inner">
          <p>© 2026 Nolli · AI rendering for architects & designers</p>
          <div className="footer-legal">
            <Link href="/sign-in" className="focus-ring">
              Sign in
            </Link>
            <Link href="/terms" className="focus-ring">
              Terms of service
            </Link>
            <Link href="/privacy" className="focus-ring">
              Privacy policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <StatsBand />
        <HowItWorksSection />
        <FeatureShowcaseSection />
        <ComparisonSection />
        <BeforeAfterSection />
        <TestimonialsSection />
        <PricingSection />
      </main>
      <SiteFooter />
    </div>
  );
}
