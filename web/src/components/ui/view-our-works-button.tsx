import { WipeButton } from "@/components/ui/wipe-button";

type ViewOurWorksButtonProps = {
  className?: string;
};

export function ViewOurWorksButton({
  className = "",
}: ViewOurWorksButtonProps) {
  return (
    <WipeButton
      href="/portfolio"
      wipeColor="#111111"
      wipeTextColor="#ffffff"
      className={`inline-flex rounded-lg border-2 border-[#111] bg-white px-6 py-2 font-geist text-base font-semibold tracking-[-0.05em] text-[#111] ${className}`}
    >
      View our works
    </WipeButton>
  );
}
