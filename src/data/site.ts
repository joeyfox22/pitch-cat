export type LaunchStatus = "prelaunch" | "live";

export type SiteConfig = {
  name: string;
  ticker: `$${string}`;
  tagline: string;
  description: string;
  launchStatus: LaunchStatus;
  socials: {
    telegram: string;
    x: string;
    xHandle: `@${string}`;
  };
  pumpFunUrl: string | null;
  contractAddress: string | null;
};

export const siteConfig = {
  name: "Pitch Cat",
  ticker: "$PITCH",
  tagline: "The cat that stopped the game.",
  description:
    "A Solana memecoin mascot for traders who refuse to quit. Built on football energy, comeback mentality, and community chaos.",
  launchStatus: "prelaunch",
  socials: {
    telegram: "https://t.me/PitchCatCoin",
    x: "https://x.com/pitchcatcoin",
    xHandle: "@pitchcatcoin",
  },
  pumpFunUrl: null,
  contractAddress: null,
} as const satisfies SiteConfig;

export const contractStatus = siteConfig.contractAddress
  ? siteConfig.contractAddress
  : "Coming after official launch.";

