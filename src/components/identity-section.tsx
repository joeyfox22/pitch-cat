import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";
import { identityCards } from "@/data/content";

export function IdentitySection() {
  return (
    <section id="memes" className="identity section">
      <div className="page-shell">
        <MotionReveal>
          <SectionHeading
            eyebrow="The starting lineup"
            title="Built for the comeback"
            copy="Four forces. One fearless mascot. Zero interest in playing it safe."
            inverted
          />
        </MotionReveal>

        <div className="identity__grid">
          {identityCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <MotionReveal key={card.number} delay={index * 0.06}>
                <article
                  className={`identity-card identity-card--${card.tone}`}
                  tabIndex={0}
                >
                  <div className="identity-card__top">
                    <span>{card.number}</span>
                    <Icon aria-hidden="true" />
                  </div>
                  <div>
                    <span className="identity-card__label">{card.label}</span>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                  <div className="identity-card__barcode" aria-hidden="true">
                    <i /><i /><i /><i /><i /><i /><i />
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
      <div className="identity__type" aria-hidden="true">
        NEVER SUBBED OFF
      </div>
    </section>
  );
}

