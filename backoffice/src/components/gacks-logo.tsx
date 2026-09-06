import Image from "next/image";

export function GacksLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-2xl font-bold leading-none tracking-tight">
      <Image
        className="shrink-0"
        src="/gacks-logo.svg"
        width={40}
        height={40}
        alt=""
        priority
      />
      <span className="gacks-wordmark">GACKS</span>
    </span>
  );
}
