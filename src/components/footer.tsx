import { ExternalLink } from "@/components/external-link";
import { contractStatus, siteConfig } from "@/data/site";

const footerLinks = [
  { label: "Story", href: "#story" },
  { label: "Community", href: "#community" },
  { label: "Safety", href: "#safety" },
] as const;

export function Footer() {
  return (
    <footer className="footer">
      <div className="page-shell">
        <div className="footer__top">
          <div>
            <a href="#top" className="footer__brand"><span>Pitch Cat</span><strong>{siteConfig.ticker}</strong></a>
            <p>{siteConfig.tagline}</p>
          </div>
          <p className="footer__statement">No promises. No guarantees.<br />Just memes, community, and chaos.</p>
        </div>
        <div className="footer__middle">
          <nav aria-label="Footer navigation">
            {footerLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            <ExternalLink href={siteConfig.socials.telegram} showIcon={false}>Telegram</ExternalLink>
            <ExternalLink href={siteConfig.socials.x} showIcon={false}>X</ExternalLink>
          </nav>
          <div className="footer__contract"><span>Contract status</span><strong>{contractStatus}</strong></div>
        </div>
        <div className="footer__bottom">
          <p>{siteConfig.ticker} is a community memecoin created for entertainment and culture. Nothing on this website is financial advice or a guarantee of value. Always verify official links and do your own research.</p>
          <span>© {new Date().getFullYear()} Pitch Cat. All memes reserved.</span>
        </div>
      </div>
    </footer>
  );
}

