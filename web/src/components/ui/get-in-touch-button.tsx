import { WipeButton } from "@/components/ui/wipe-button";
import { whatsappUrl } from "@/lib/site";

type GetInTouchButtonProps = {
  className?: string;
};

export function GetInTouchButton({ className = "" }: GetInTouchButtonProps) {
  return (
    <WipeButton
      href={whatsappUrl()}
      wipeColor="#FFE733"
      wipeTextColor="#111111"
      className={`inline-flex rounded-lg bg-[#1B46F4] px-6 py-2 font-geist text-base font-semibold tracking-[-0.05em] text-white ${className}`}
    >
      Chat on WhatsApp
    </WipeButton>
  );
}
