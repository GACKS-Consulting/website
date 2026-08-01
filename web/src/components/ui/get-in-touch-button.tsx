import Link from "next/link";

type GetInTouchButtonProps = {
  className?: string;
};

export function GetInTouchButton({ className = "" }: GetInTouchButtonProps) {
  return (
    <Link
      href="/contact"
      className={`rounded-lg bg-[#1B46F4] px-6 py-2 font-geist text-base font-semibold tracking-[-0.05em] text-white transition duration-150 ease-out hover:bg-[#1739cc] active:scale-[0.97] ${className}`}
    >
      Get in Touch
    </Link>
  );
}
