import { Clapperboard, Film, Sparkles } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { MotionReveal } from "@/components/motion-reveal";
import { siteConfig } from "@/data/site";

export function ChallengeSection() {
  return (
    <section id="community" className="challenge section">
      <div className="page-shell">
        <MotionReveal>
          <div className="challenge-board">
            <div className="challenge-board__header">
              <span><Clapperboard aria-hidden="true" /> Creator fixture</span>
              <span>Open call / Community</span>
            </div>

            <div className="challenge-board__content">
              <div className="challenge-board__copy">
                <span className="challenge-board__round">ROUND 01</span>
                <h2>AI Video<br />Airdrop Challenges</h2>
                <p>
                  Create the funniest or most cinematic Pitch Cat AI video.
                  Post it on X, tag <strong>{siteConfig.socials.xHandle}</strong>,
                  and use <strong>{siteConfig.ticker}</strong>. Best community
                  videos may receive small community airdrops.
                </p>
                <ExternalLink
                  href={siteConfig.socials.x}
                  className="button button--ink"
                  aria-label="Create a Pitch Cat video and tag the official X account"
                >
                  Create. Post. Tag {siteConfig.socials.xHandle}.
                </ExternalLink>
                <small>
                  Airdrops are community rewards only. They are not investment
                  promises.
                </small>
              </div>

              <div className="challenge-phone" role="img" aria-label="Pitch Cat video challenge visual">
                <div className="challenge-phone__notch" />
                <div className="challenge-phone__screen">
                  <span className="challenge-phone__live">CREATOR CAM</span>
                  <Sparkles aria-hidden="true" />
                  <strong>PITCH<br />INVASION</strong>
                  <div className="challenge-phone__play">
                    <Film aria-hidden="true" />
                  </div>
                  <p>YOUR VIDEO HERE</p>
                </div>
                <div className="challenge-phone__tags">
                  <span>@pitchcatcoin</span>
                  <span>$PITCH</span>
                </div>
              </div>
            </div>

            <div className="challenge-board__footer">
              <span>01 — Create</span>
              <span>02 — Post</span>
              <span>03 — Tag</span>
              <span>04 — Make the crowd roar</span>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
