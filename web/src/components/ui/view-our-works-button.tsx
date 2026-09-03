import { WipeButton } from "@/components/ui/wipe-button";

type ViewOurWorksButtonProps = {
  className?: string;
  label?: string;
  /** Defaults to the website portfolio. Service pages point it at "#pricing". */
  href?: string;
};

export function ViewOurWorksButton({
  className = "",
  label = "View our works",
  href = "/portfolio",
}: ViewOurWorksButtonProps) {
  return (
    <WipeButton
      href={href}
      wipeColor="#111111"
      wipeTextColor="#ffffff"
      className={`inline-flex rounded-lg border-2 border-[#111] bg-white px-6 py-2 font-geist text-base font-semibold tracking-[-0.05em] text-[#111] ${className}`}
    >
      {label}
    </WipeButton>
  );
}
