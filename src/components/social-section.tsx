import { MessageCircle, RadioTower } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/data/site";

export function SocialSection() {
  return (
    <section id="socials" className="socials section">
      <div className="page-shell">
        <MotionReveal>
          <SectionHeading
            eyebrow="Official channels"
            title="Join the crowd"
            copy="The match-day chat and the broadcast feed. Choose your stand—or take both."
            inverted
          />
        </MotionReveal>
        <div className="socials__grid">
          <MotionReveal direction="right">
            <article className="social-card social-card--telegram">
              <div className="social-card__icon"><MessageCircle aria-hidden="true" /></div>
              <span className="social-card__signal">LIVE CHAT / ALWAYS LOUD</span>
              <h3>Telegram</h3>
              <p>Join the match-day chat, community memes, updates, and official launch announcements.</p>
              <ExternalLink href={siteConfig.socials.telegram} className="social-card__link" aria-label="Join the official Pitch Cat Telegram">
                Join Telegram
              </ExternalLink>
              <div className="social-card__chant" aria-hidden="true">PITCH • PITCH • PITCH •</div>
            </article>
          </MotionReveal>
          <MotionReveal direction="left" delay={0.07}>
            <article className="social-card social-card--x">
              <div className="social-card__xmark" aria-hidden="true">𝕏</div>
              <span className="social-card__signal"><RadioTower aria-hidden="true" /> OFFICIAL FEED</span>
              <h3>{siteConfig.socials.xHandle}</h3>
              <p>Follow the official account for Pitch Cat videos, memes, challenges, and launch updates.</p>
              <ExternalLink href={siteConfig.socials.x} className="social-card__link" aria-label="Follow the official Pitch Cat account on X">
                Follow on X
              </ExternalLink>
              <div className="social-card__lines" aria-hidden="true" />
            </article>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

