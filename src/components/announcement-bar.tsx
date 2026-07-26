import { Radio } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { siteConfig } from "@/data/site";

export function AnnouncementBar() {
  return (
    <div className="announcement">
      <div className="page-shell announcement__inner">
        <span className="announcement__status">
          <Radio aria-hidden="true" size={14} />
          Pre-match
        </span>
        <p>
          <strong>{siteConfig.ticker}</strong> is preparing to enter the pitch.
          Follow the launch live.
        </p>
        <ExternalLink
          href={siteConfig.socials.x}
          aria-label="Follow the Pitch Cat launch live on X"
          className="announcement__link"
        >
          Follow live
        </ExternalLink>
      </div>
    </div>
  );
}

