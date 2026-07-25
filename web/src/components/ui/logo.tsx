import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  iconSize?: number;
  textClassName?: string;
};

export function Logo({
  iconSize = 28,
  textClassName = "text-lg font-bold tracking-tight text-gray-900",
}: LogoProps) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Image
        src="/GACKS Logo.svg"
        alt="GACKS logo"
        width={iconSize}
        height={iconSize}
        priority
      />
      <span className={textClassName}>GACKS</span>
    </Link>
  );
}
