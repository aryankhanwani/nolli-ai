import Image from "next/image";
import Link from "next/link";

import { HeroSection } from "@/components/hero-section";
import { SiteHeader } from "@/components/site-header";
import { WhySwitcher } from "@/components/why-switcher-section";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";

const studioLogos = [
  "PLANFORM",
  "ATRIUM",
  "NORTHLINE",
  "SECTION",
  "ARCHFRAME",
  "TERRAIN",
  "MONO",
  "ARC LIGHT",
];

const workflowSteps = [
  {
    number: "01",
    title: "Upload your sketch",
    description:
      "Start with a sketch, 3D model view, site photo, or SketchUp screenshot. Nolli keeps the source idea visible while preparing it for a polished render.",
    image: "/step-1.png",
    imageAlt: "Architectural source sketch uploaded into Nolli",
  },
  {
    number: "02",
    title: "Pick your style",
    description:
      "Choose a built-in gallery style or add a prompt for mood, material, lighting, and camera direction so the output matches the client brief.",
    image: "/step-2.png",
    imageAlt: "Nolli style selection interface for architectural rendering",
  },
  {
    number: "03",
    title: "Impress your client",
    description:
      "Generate presentation-ready renders in seconds, compare the strongest options, and share client-friendly visuals without slowing the design process.",
    image: "/step-3.png",
    imageAlt: "Finished architectural render ready for client review",
  },
];

const pricingStats = [
  { value: "Up to 800", label: "renders/mo" },
  { value: "20", label: "image-to-video exports" },
  { value: "3,500", label: "credits/mo" },
];

const includedFeatures = [
  "Photorealistic architectural renders in seconds",
  "Unlimited downloads for stock photos, videos, and sounds",
  "All creations stay 100% private to you",
  "Interior and exterior visualization in any style",
];

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Why SplitShire", href: "#why-splitshire" },
      { label: "Gallery styles", href: "#gallery-styles" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Product film", href: "#product-film" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Start free trial", href: "/start-free" },
      { label: "Sign in", href: "/sign-in" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const testimonials = [
  {
    text: "SplitShire helped us show three polished directions before our client meeting. The feedback changed from abstract comments to immediate approvals.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=96&q=80",
    name: "Maya Iyer",
    role: "Principal Architect",
  },
  {
    text: "The speed is the difference. We used to lose days preparing mood boards and rough visuals. Now the first client conversation starts with a render.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&q=80",
    name: "Arjun Mehta",
    role: "Studio Founder",
  },
  {
    text: "Interior concepts finally look intentional from the first pass. Materials, light, and spatial mood come through clearly enough for real decisions.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=96&q=80",
    name: "Leah Morgan",
    role: "Interior Designer",
  },
  {
    text: "We can test facade ideas in minutes and keep the strongest option moving. It has become part of our early design review rhythm.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=96&q=80",
    name: "Daniel Reyes",
    role: "Design Lead",
  },
  {
    text: "Clients understand the project sooner. That alone saves us rounds of explanation, especially with residential interiors.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=96&q=80",
    name: "Nora Singh",
    role: "Visualization Director",
  },
  {
    text: "The built-in styles give our team a shared visual language. We can still prompt freely, but the baseline is much more controlled.",
    image:
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=96&q=80",
    name: "Owen Clarke",
    role: "Architectural Designer",
  },
  {
    text: "For pitch weeks, this is a serious advantage. We can explore, reject, and refine visuals without waiting on a separate render pass.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=96&q=80",
    name: "Priya Shah",
    role: "Creative Director",
  },
  {
    text: "It respects the sketch instead of replacing it with something generic. That makes it useful for actual design work, not just pretty images.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=96&q=80",
    name: "Elias Hart",
    role: "Partner Architect",
  },
  {
    text: "Our presentation decks feel sharper, and the team spends more time deciding what is right instead of producing throwaway render drafts.",
    image:
      "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=96&q=80",
    name: "Sofia Almeida",
    role: "Project Architect",
  },
];

const firstTestimonialColumn = testimonials.slice(0, 3);
const secondTestimonialColumn = testimonials.slice(3, 6);
const thirdTestimonialColumn = testimonials.slice(6, 9);

function SectionHeader({
  eyebrow,
  title,
  subtext,
  headingId,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  subtext?: string;
  headingId: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`section-header ${
        align === "center" ? "section-header-center" : ""
      }`}
    >
      <p className="section-kicker">{eyebrow}</p>
      <h2 id={headingId}>{title}</h2>
      {subtext ? <p className="section-subtext">{subtext}</p> : null}
    </div>
  );
}

function LogoGroup({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="logo-marquee-group" aria-hidden={hidden}>
      {studioLogos.map((logo) => (
        <span className="logo-tile" key={logo}>
          <span className="logo-symbol" />
          <span>{logo}</span>
        </span>
      ))}
    </div>
  );
}

function LogoMarquee() {
  return (
    <section
      className="logo-marquee-section"
      aria-label="Architecture studio logo row"
    >
      <div className="container-shell logo-marquee-shell">
        <div className="logo-marquee" aria-label="Example studio logo row">
          <div className="logo-track">
            <LogoGroup />
            <LogoGroup hidden />
          </div>
        </div>
      </div>
    </section>
  );
}

function WhySplitShireSection() {
  return (
    <section
      id="why-splitshire"
      className="content-section switcher-section"
      aria-labelledby="why-heading"
    >
      <div className="container-shell">
        <SectionHeader
          eyebrow="Why SplitShire"
          title="Why 3,500 Architects and Interior Designers Switched to SplitShire"
          headingId="why-heading"
          align="center"
        />
        <WhySwitcher />
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="content-section testimonials-section"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-shell">
        <SectionHeader
          eyebrow="Testimonials"
          title="What architects say after switching."
          subtext="Fast visuals are useful only when they help real client conversations. These teams use SplitShire to move reviews forward."
          headingId="testimonials-heading"
          align="center"
        />

        <div className="testimonials-mask">
          <div className="testimonials-columns">
            <TestimonialsColumn
              testimonials={firstTestimonialColumn}
              duration={17}
            />
            <TestimonialsColumn
              className="testimonials-column-md"
              testimonials={secondTestimonialColumn}
              duration={21}
            />
            <TestimonialsColumn
              className="testimonials-column-lg"
              testimonials={thirdTestimonialColumn}
              duration={19}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function WorkflowImage({
  image,
  imageAlt,
}: {
  image: string;
  imageAlt: string;
}) {
  return (
    <div className="how-card-media">
      <Image
        src={image}
        alt={imageAlt}
        width={367}
        height={300}
        className="how-card-image"
        sizes="(min-width: 64rem) 33vw, 100vw"
      />
    </div>
  );
}

function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="content-section how-section"
      aria-labelledby="how-heading"
    >
      <div className="container-shell">
        <SectionHeader
          eyebrow="How it works"
          title="From source material to finished visuals."
          headingId="how-heading"
        />

        <div className="how-grid">
          {workflowSteps.map((step) => (
            <article className="how-card" key={step.number}>
              <WorkflowImage image={step.image} imageAlt={step.imageAlt} />
              <div className="how-card-body">
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryStylesSection() {
  return (
    <section
      id="gallery-styles"
      className="content-section gallery-section"
      aria-labelledby="gallery-heading"
    >
      <div className="container-shell gallery-layout">
        <div className="gallery-copy">
          <SectionHeader
            eyebrow="Built-in style control"
            title="The Only Architecture AI with Built-In Gallery Styles."
            subtext="Move from a rough direction to a consistent visual language without rebuilding prompts from scratch."
            headingId="gallery-heading"
          />
        </div>

        <div className="gallery-video-frame">
          <video
            className="gallery-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Preview of built-in architecture gallery styles"
          >
            <source src="/anystyle.mp4" type="video/mp4" />
            Your browser does not support the video element.
          </video>
        </div>
      </div>
    </section>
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
        <div className="pricing-intro">
          <span className="pricing-pill">Start for free</span>
          <h2 id="pricing-heading">
            3,500 architects are already winning clients with this. Join them.
          </h2>
          <p>7 days free. No commitment. Renders ready in seconds.</p>
        </div>

        <div className="pricing-card">
          <div className="pricing-ribbon">
            <span>Most popular plan</span>
            <span>Loved by 3,500+ architects and designers</span>
          </div>

          <div className="pricing-grid">
            <div className="plan-summary">
              <span className="trial-badge">7-Day Free Trial</span>
              <div className="price-row">
                <span className="price-currency">₹</span>
                <strong>2,500</strong>
                <span>/mo</span>
              </div>
              <p className="billing-note">
                After your free 7 days, billed monthly.
              </p>

              <div className="pricing-stats">
                {pricingStats.map((stat) => (
                  <div className="pricing-stat" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/start-free"
                className="button button-primary pricing-cta focus-ring"
              >
                Claim my 7-day free trial
              </Link>
              <p className="risk-note">
                Risk-free. No card charged for 7 days. Cancel anytime.
              </p>
            </div>

            <div className="included-panel">
              <p className="included-label">Everything included</p>
              <ul className="pricing-list">
                {includedFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>

              <div className="more-power">
                <strong>Need more power?</strong>
                <p>
                  Buy additional credits anytime, with no plan upgrade needed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section
      className="final-cta-section"
      aria-labelledby="final-cta-heading"
    >
      <div className="container-shell final-cta-inner">
        <div className="final-cta-copy">
          <p className="section-kicker">Ready when the sketch is</p>
          <h2 id="final-cta-heading">
            Turn your next idea into a client-ready render.
          </h2>
          <p>
            Start with a sketch, model view, or site photo and create polished
            architectural visuals before the next review.
          </p>
        </div>

        <div className="final-cta-actions">
          <Link
            href="/start-free"
            className="button button-primary button-large focus-ring"
          >
            Start free trial
          </Link>
          <a
            href="#product-film"
            className="button button-outline button-large focus-ring"
          >
            Watch product film
          </a>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-shell footer-inner">
        <div className="footer-brand">
          <Link href="/" className="footer-brand-link focus-ring">
            <span className="footer-brand-mark" aria-hidden="true" />
            <span>SplitShire</span>
          </Link>
          <p>
            AI rendering for architects and interior designers who need faster
            client-ready visuals.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          {footerGroups.map((group) => (
            <div className="footer-link-group" key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="focus-ring">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="footer-bottom">
          <p>© 2026 SplitShire. All rights reserved.</p>
          <p>Built for fast architectural visualization workflows.</p>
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
        <LogoMarquee />
        <HowItWorksSection />
        <WhySplitShireSection />
        <GalleryStylesSection />
        <TestimonialsSection />
        <PricingSection />
        <FinalCTASection />
      </main>
      <SiteFooter />
    </div>
  );
}
