import Image from "next/image";

export function HeroIllustration({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full h-full ${className}`}>
      <Image
        src="/generated/hero.jpg"
        alt=""
        fill
        priority
        sizes="(max-width: 768px) 100vw, 40vw"
        className="object-cover"
      />
    </div>
  );
}
