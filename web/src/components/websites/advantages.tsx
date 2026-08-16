import {
  ProcessCards,
  type ProcessCard,
} from "@/components/design/design-process";

const advantages: ProcessCard[] = [
  {
    number: "01",
    title: "SEO Optimized",
    body: "Clean structure, fast load times and proper metadata from day one.",
    tone: "light",
    iconSrc: "/websites/icon-seo.svg",
  },
  {
    number: "02",
    title: "Fast & Responsive",
    body: "Every site loads quickly and adapts to any screen size.",
    tone: "blue",
    iconSrc: "/websites/icon-responsive.svg",
  },
  {
    number: "03",
    title: "Modern Design",
    body: "A clean, innovative look tailored to your brand, never generic.",
    tone: "blue",
    iconSrc: "/websites/icon-design.svg",
  },
  {
    number: "04",
    title: "Premium Build",
    body: "Hand-coded and hosted with care, no page builders and no shortcuts.",
    tone: "light",
    iconSrc: "/websites/icon-build.svg",
  },
];

export function Advantages() {
  return (
    <ProcessCards
      eyebrow="Website advantages"
      heading="Handling your website with care, every step of the way"
      description="Every website we create is built to look great, load fast and help your business grow."
      steps={advantages}
      compact
    />
  );
}
