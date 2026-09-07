import Image from "next/image";

export function TrustedClients({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:gap-x-6 ${className}`}>
      <span className="font-sans text-sm font-medium tracking-[-0.02em] text-[#111]/50">Trusted by</span>
      <Image src="/home/trusted-client-01.png" alt="GACKS client" width={117} height={32} className="h-8 w-auto object-contain" />
      <Image src="/home/trusted-client-02.png" alt="GACKS client" width={84} height={28} className="h-7 w-auto object-contain" />
      <Image src="/home/trusted-client-03.png" alt="GACKS client" width={86} height={38} className="h-8 w-auto object-contain" />
    </div>
  );
}
