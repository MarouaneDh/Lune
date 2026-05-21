import Image from "next/image";

type Props = { className?: string };

const SIZES = "(max-width: 768px) 100vw, 33vw";

function Thumb({ src, className }: { src: string; className: string }) {
  return (
    <div className={`relative w-full h-full ${className}`}>
      <Image src={src} alt="" fill sizes={SIZES} className="object-cover" />
    </div>
  );
}

export function CycleThumb({ className = "" }: Props) {
  return <Thumb src="/generated/cycle.jpg" className={className} />;
}

export function ConceptionThumb({ className = "" }: Props) {
  return <Thumb src="/generated/conception.jpg" className={className} />;
}

export function JourneyThumb({ className = "" }: Props) {
  return <Thumb src="/generated/journey.jpg" className={className} />;
}

export function FoodsThumb({ className = "" }: Props) {
  return <Thumb src="/generated/foods.jpg" className={className} />;
}

export function MovementThumb({ className = "" }: Props) {
  return <Thumb src="/generated/movement.jpg" className={className} />;
}
