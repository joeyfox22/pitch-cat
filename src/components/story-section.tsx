import { Camera, Quote } from "lucide-react";
import { MotionReveal } from "@/components/motion-reveal";
import { SectionHeading } from "@/components/section-heading";

export function StorySection() {
  return (
    <section id="story" className="story section">
      <div className="page-shell">
        <MotionReveal>
          <SectionHeading
            eyebrow="The origin story"
            title="The night the game stopped"
            copy="One bad candle from quitting, every eye in the stadium turned to the center circle."
          />
        </MotionReveal>

        <div className="story__grid">
          <div className="story__timeline" aria-hidden="true">
            <span>90:00</span>
            <i />
            <span>+∞</span>
          </div>

          <div className="story__beats">
            <MotionReveal>
              <article className="story-beat story-beat--opening">
                <span className="story-beat__time">23:47 / CAMERA 04</span>
                <p>
                  Every trader was tired. Every chart was bleeding. Every
                  degen was one bad candle away from quitting.
                </p>
              </article>
            </MotionReveal>

            <MotionReveal delay={0.06}>
              <article className="story-beat story-beat--flash">
                <Camera aria-hidden="true" />
                <div>
                  <b>The match stopped.</b>
                  <b>The crowd froze.</b>
                  <b>The cameras turned.</b>
                </div>
              </article>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <article className="story-beat story-beat--report">
                <span className="score-tag">PITCH REPORT / UNIDENTIFIED CAT</span>
                <p>
                  Nobody knew where it came from. Nobody knew who owned it. But
                  the cat stood in the middle of the field like it belonged
                  there.
                </p>
              </article>
            </MotionReveal>
          </div>

          <MotionReveal className="story__quote" direction="left">
            <Quote aria-hidden="true" />
            <blockquote>
              No fear.
              <br />
              No panic.
              <br />
              <em>No surrender.</em>
            </blockquote>
            <p>THE PITCH CAT MENTALITY</p>
          </MotionReveal>
        </div>

        <MotionReveal>
          <div className="story__final">
            <span>FINAL WHISTLE</span>
            <p>
              <strong>$PITCH is not a promise.</strong> It is a meme, a
              community, and a reminder for everyone who gets knocked down,
              rugged, laughed at, and still comes back for one more play.
            </p>
            <h3>When the game stops, the cat owns the pitch.</h3>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

