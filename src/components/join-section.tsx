import { ArrowDown, MessageCircle } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { joinSteps } from "@/data/content";
import { siteConfig } from "@/data/site";

export function JoinSection() {
  return (
    <section id="join" className="join section">
      <div className="page-shell">
        <MotionReveal>
          <SectionHeading
            eyebrow="Player tunnel"
            title="Enter the pitch"
            copy="Five moves. No fake signals. Follow the official channels and wait for the whistle."
          />
        </MotionReveal>

        <div className="join__tunnel">
          {joinSteps.map((step, index) => (
            <MotionReveal key={step.title} delay={index * 0.045}>
              <article className="join-step">
                <span className="join-step__number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
                {index < joinSteps.length - 1 ? <ArrowDown aria-hidden="true" /> : null}
              </article>
            </MotionReveal>
          ))}
        </div>

        <MotionReveal>
          <div className="join__actions">
            <ExternalLink
              href={siteConfig.socials.x}
              className="button button--dark"
              aria-label="Follow the official Pitch Cat account on X"
            >
              Follow {siteConfig.socials.xHandle}
            </ExternalLink>
            <ExternalLink
              href={siteConfig.socials.telegram}
              className="button button--outline-dark"
              aria-label="Join the official Pitch Cat Telegram"
            >
              <MessageCircle aria-hidden="true" size={18} />
              Join Telegram
            </ExternalLink>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

