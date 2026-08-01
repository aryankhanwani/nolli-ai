"use client";

/* eslint-disable @next/next/no-img-element */

import { Reveal, RevealItem } from "@/components/ui/reveal";

type Platform = "linkedin" | "x" | "instagram" | "facebook";

type Review = {
  text: string;
  image: string;
  name: string;
  role: string;
  platform: Platform;
  /** Link to where the testimonial was originally posted. */
  href: string;
};

// NOTE: `href` values point to the original post/profile on each platform —
// swap these for the real permalinks when wiring up production content.
const REVIEWS: Review[] = [
  {
    text: "Nolli helped us show three polished directions before our client meeting. Feedback went from abstract comments to immediate approvals.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=96&q=80",
    name: "Maya Iyer",
    role: "Principal Architect",
    platform: "linkedin",
    href: "https://www.linkedin.com/in/maya-iyer",
  },
  {
    text: "The speed is the difference. We used to lose days on mood boards. Now the first client conversation starts with a render.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&q=80",
    name: "Arjun Mehta",
    role: "Studio Founder",
    platform: "x",
    href: "https://x.com/arjun_builds",
  },
  {
    text: "Interior concepts finally look intentional from the first pass. Materials, light, and mood come through clearly enough for real decisions.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=96&q=80",
    name: "Leah Morgan",
    role: "Interior Designer",
    platform: "instagram",
    href: "https://www.instagram.com/leah.designs",
  },
  {
    text: "We can test facade ideas in minutes and keep the strongest option moving. It's part of our early design review rhythm now.",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=96&q=80",
    name: "Daniel Reyes",
    role: "Design Lead",
    platform: "linkedin",
    href: "https://www.linkedin.com/in/daniel-reyes",
  },
  {
    text: "Clients understand the project sooner. That alone saves us rounds of explanation, especially with residential interiors.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=96&q=80",
    name: "Nora Singh",
    role: "Visualization Director",
    platform: "x",
    href: "https://x.com/norasingh",
  },
  {
    text: "For pitch weeks this is a serious advantage. We explore, reject, and refine visuals without waiting on a separate render pass.",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=96&q=80",
    name: "Priya Shah",
    role: "Creative Director",
    platform: "facebook",
    href: "https://www.facebook.com/priya.shah",
  },
  {
    text: "It respects the sketch instead of replacing it with something generic. Useful for actual design work, not just pretty images.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=96&q=80",
    name: "Elias Hart",
    role: "Partner Architect",
    platform: "linkedin",
    href: "https://www.linkedin.com/in/elias-hart",
  },
  {
    text: "Our presentation decks feel sharper, and the team spends more time deciding what's right instead of producing throwaway drafts.",
    image:
      "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=96&q=80",
    name: "Sofia Almeida",
    role: "Project Architect",
    platform: "instagram",
    href: "https://www.instagram.com/sofia.almeida",
  },
];

const PLATFORM_LABEL: Record<Platform, string> = {
  linkedin: "LinkedIn",
  x: "X",
  instagram: "Instagram",
  facebook: "Facebook",
};

function PlatformIcon({ platform }: { platform: Platform }) {
  switch (platform) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.75V21h-4v-5.35c0-1.28-.02-2.92-1.9-2.92-1.9 0-2.19 1.38-2.19 2.82V21H9V9Z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.53 3h3.02l-6.6 7.54L21.75 21h-6.06l-4.75-6.2L5.5 21H2.47l7.06-8.07L2.25 3h6.21l4.29 5.67L17.53 3Zm-1.06 16.2h1.67L7.62 4.7H5.83l10.64 14.5Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle
            cx="12"
            cy="12"
            r="4"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
        </svg>
      );
  }
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="review-card">
      <blockquote className="review-quote">{review.text}</blockquote>
      <div className="review-foot">
        <img src={review.image} alt="" width={44} height={44} />
        <span className="review-person">
          <strong>{review.name}</strong>
          <span>{review.role}</span>
        </span>
        <a
          className="review-source focus-ring"
          href={review.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Read ${review.name}'s review on ${PLATFORM_LABEL[review.platform]}`}
        >
          <PlatformIcon platform={review.platform} />
        </a>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="content-section testimonials-section"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-shell">
        <Reveal className="section-header section-header-center">
          <RevealItem as="p" className="section-kicker">
            Testimonials
          </RevealItem>
          <RevealItem as="h2" id="testimonials-heading">
            Loved by architects and designers.
          </RevealItem>
          <RevealItem as="p" className="section-subtext">
            Real reviews from the teams shipping client-ready visuals with Nolli.
          </RevealItem>
        </Reveal>
      </div>

      <div className="reviews-marquee">
        <ul className="reviews-track" aria-label="Customer testimonials">
          {[...REVIEWS, ...REVIEWS].map((review, index) => (
            <li key={`${review.name}-${index}`} aria-hidden={index >= REVIEWS.length}>
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
