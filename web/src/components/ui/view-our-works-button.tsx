import Link from "next/link";

type ViewOurWorksButtonProps = {
  className?: string;
};

export function ViewOurWorksButton({
  className = "",
}: ViewOurWorksButtonProps) {
  return (
    <Link
      href="/portfolio"
      className={`rounded-lg border-2 border-[#111] bg-white px-6 py-2 font-geist text-base font-semibold tracking-[-0.05em] text-[#111] transition duration-150 ease-out hover:bg-gray-50 active:scale-[0.97] ${className}`}
    >
      View our works
    </Link>
  );
}
