import { AnnouncementBar } from "@/components/announcement-bar";
import { ChallengeSection } from "@/components/challenge-section";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { IdentitySection } from "@/components/identity-section";
import { JoinSection } from "@/components/join-section";
import { Navbar } from "@/components/navbar";
import { SafetySection } from "@/components/safety-section";
import { SocialSection } from "@/components/social-section";
import { StorySection } from "@/components/story-section";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <AnnouncementBar />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <StorySection />
        <IdentitySection />
        <ChallengeSection />
        <JoinSection />
        <SafetySection />
        <SocialSection />
      </main>
      <Footer />
    </>
  );
}

