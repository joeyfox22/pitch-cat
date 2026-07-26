import { BadgeCheck, CircleAlert, LockKeyhole } from "lucide-react";
import { MotionReveal } from "@/components/motion-reveal";
import { safetyMessages } from "@/data/content";
import { contractStatus } from "@/data/site";

export function SafetySection() {
  return (
    <section id="safety" className="safety section">
      <div className="page-shell">
        <MotionReveal>
          <div className="safety-panel">
            <div className="safety-panel__rail">
              <span>REFEREE NOTICE</span>
              <CircleAlert aria-hidden="true" />
              <span>VERIFY THE PLAY</span>
            </div>
            <div className="safety-panel__main">
              <header>
                <span><LockKeyhole aria-hidden="true" /> Launch safety</span>
                <h2>Protect your position</h2>
                <p>Scammers move fast. Official Pitch Cat channels are the only source of truth.</p>
              </header>
              <div className="safety-panel__contract">
                <div>
                  <span>OFFICIAL CONTRACT</span>
                  <strong>{contractStatus}</strong>
                </div>
                <button type="button" disabled aria-label="Contract copy unavailable until launch">
                  Copy unavailable
                </button>
              </div>
              <ul>
                {safetyMessages.map((message) => (
                  <li key={message}><BadgeCheck aria-hidden="true" />{message}</li>
                ))}
              </ul>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

