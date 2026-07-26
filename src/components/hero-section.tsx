import Image from "next/image";
import { ChevronRight, MessageCircle, Radio, ShieldCheck } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { MotionReveal } from "@/components/motion-reveal";
import { contractStatus, siteConfig } from "@/data/site";

export function HeroSection() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <Image
          src="/images/pitch-cat-hero.webp"
          alt="Pitch Cat standing under stadium lights with one paw on a football"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="hero__image"
        />
        <div className="hero__vignette" />
        <div className="hero__scanlines" />
      </div>
      <div className="stadium-light stadium-light--left" aria-hidden="true" />
      <div className="stadium-light stadium-light--right" aria-hidden="true" />
      <div className="pitch-orbit" aria-hidden="true" />
      <div className="candles" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </div>

      <div className="page-shell hero__layout">
        <div className="hero__copy">
          <MotionReveal>
            <div className="hero__kicker">
              <span>Solana memecoin mascot</span>
              <b>Est. one chaotic night</b>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <p className="hero__ticker">{siteConfig.ticker}</p>
          </MotionReveal>
          <MotionReveal delay={0.14}>
            <h1 id="hero-title">
              Pitch Cat
              <span>owns the pitch.</span>
            </h1>
          </MotionReveal>
          <MotionReveal delay={0.2}>
            <p className="hero__lead">
              The cat that stopped the game. A Solana memecoin mascot for
              traders who refuse to quit.
            </p>
          </MotionReveal>
          <MotionReveal delay={0.26}>
            <div className="hero__ctas">
              <ExternalLink
                href={siteConfig.socials.telegram}
                aria-label="Join the official Pitch Cat Telegram"
                className="button button--gold"
                showIcon={false}
              >
                <MessageCircle aria-hidden="true" size={19} />
                Join Telegram
                <ChevronRight aria-hidden="true" size={18} />
              </ExternalLink>
              <ExternalLink
                href={siteConfig.socials.x}
                aria-label="Follow the official Pitch Cat account on X"
                className="button button--ghost"
              >
                Follow on X
              </ExternalLink>
              <button
                type="button"
                className="button button--disabled"
                disabled
                aria-describedby="pump-status"
              >
                Pump.fun — Coming Soon
              </button>
              <span id="pump-status" className="sr-only">
                The verified Pump.fun page is not available yet.
              </span>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.3}>
            <p className="hero__disclaimer">
              No promises. No guarantees. Just memes, community, and chaos.
            </p>
          </MotionReveal>
        </div>

        <MotionReveal className="hero__status-wrap" delay={0.35} direction="left">
          <aside className="launch-card" aria-label="Pitch Cat launch status">
            <div className="launch-card__top">
              <span><Radio aria-hidden="true" size={15} /> Match status</span>
              <b>Pre-launch</b>
            </div>
            <div className="launch-card__score">
              <span>PITCH</span>
              <strong>VS</strong>
              <span>THE WORLD</span>
            </div>
            <div className="launch-card__contract">
              <ShieldCheck aria-hidden="true" size={20} />
              <div>
                <span>Official contract</span>
                <strong>{contractStatus}</strong>
              </div>
            </div>
            <p>Only trust details posted through official Pitch Cat channels.</p>
          </aside>
        </MotionReveal>
      </div>

      <div className="hero__match-strip" aria-hidden="true">
        <span>MATCH INTERRUPTED</span>
        <span>•</span>
        <span>CAT ON THE PITCH</span>
        <span>•</span>
        <span>CROWD GOING FERAL</span>
      </div>
    </section>
  );
}
