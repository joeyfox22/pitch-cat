import {
  Cat,
  Flame,
  Goal,
  UsersRound,
} from "lucide-react";

export const navigation = [
  { label: "Story", href: "#story" },
  { label: "Community", href: "#community" },
  { label: "Memes", href: "#memes" },
  { label: "How to Join", href: "#join" },
  { label: "Socials", href: "#socials" },
] as const;

export const identityCards = [
  {
    number: "01",
    title: "Football Energy",
    description:
      "Match-night tension, stadium noise, chants, and the moment everything changes.",
    label: "HOME END",
    icon: Goal,
    tone: "gold",
  },
  {
    number: "02",
    title: "Trader Mentality",
    description:
      "For people who have watched the chart bleed and still return for another play.",
    label: "EXTRA TIME",
    icon: Flame,
    tone: "ivory",
  },
  {
    number: "03",
    title: "Cat Chaos",
    description:
      "Unpredictable, fearless, impossible to ignore, and always where it should not be.",
    label: "PITCH INVADER",
    icon: Cat,
    tone: "outline",
  },
  {
    number: "04",
    title: "Community First",
    description:
      "The memes, videos, jokes, and culture belong to the people on the pitch.",
    label: "THE CROWD",
    icon: UsersRound,
    tone: "dark",
  },
] as const;

export const joinSteps = [
  { title: "Follow the signal", detail: "Follow @pitchcatcoin on X." },
  { title: "Enter the stands", detail: "Join the official Telegram." },
  { title: "Make some noise", detail: "Create memes and AI videos." },
  {
    title: "Wait for the whistle",
    detail: "Wait for the official contract announcement.",
  },
  {
    title: "Defend the line",
    detail: "Never trust fake contract addresses.",
  },
] as const;

export const safetyMessages = [
  "Use official links only",
  "Beware of fake tokens",
  "No profit promises",
  "Always do your own research",
  "Never send funds to people claiming to be support",
  "Verify the contract through official Pitch Cat channels",
] as const;
