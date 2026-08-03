import { CtaButtons } from "@/components/ui/cta-buttons";
import { Reveal, RevealItem, RevealMedia } from "@/components/ui/reveal";

export function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-ambient" aria-hidden="true">
        <div className="hero-grid" />
      </div>

      <div className="container-shell hero-container">
        <Reveal className="hero-content" amount={0.6}>
          <RevealItem as="h1" id="hero-heading" className="hero-title">
            <span className="hero-title-line">Architecture, rendered exactly</span>
            <span className="hero-title-line">
              the way you always imagined it — in seconds.
            </span>
          </RevealItem>

          <RevealItem>
            <CtaButtons
              className="hero-actions"
              secondaryLabel="Explore the features"
              secondaryHref="#product-film"
            />
          </RevealItem>

          <RevealItem as="p" className="hero-note">
            No credit card required · Your first render ready in under 10 seconds.
          </RevealItem>
        </Reveal>

        <RevealMedia
          id="product-film"
          className="hero-video-wrap"
          delay={0.25}
        >
          <div className="hero-video-glow" aria-hidden="true" />
          <div className="hero-video-frame">
            <div className="hero-video-stage">
              <video
                className="hero-video"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Nolli turning a sketch into a photorealistic architectural render"
              >
                <source src="/hero-video-compressed.mp4" type="video/mp4" />
                Your browser does not support the video element.
              </video>
            </div>
          </div>
        </RevealMedia>
      </div>
    </section>
  );
}
