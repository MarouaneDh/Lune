import Image from "next/image";

type Props = { className?: string };

const SIZES = "(max-width: 768px) 100vw, 33vw";

function TrimesterImage({ src, className }: { src: string; className: string }) {
  return (
    <div className={`relative w-full h-full ${className}`}>
      <Image src={src} alt="" fill sizes={SIZES} className="object-cover" />
    </div>
  );
}

export function TrimesterOne({ className = "" }: Props) {
  return <TrimesterImage src="/generated/trimester-1.jpg" className={className} />;
}

export function TrimesterTwo({ className = "" }: Props) {
  return <TrimesterImage src="/generated/trimester-2.jpg" className={className} />;
}

export function TrimesterThree({ className = "" }: Props) {
  return <TrimesterImage src="/generated/trimester-3.jpg" className={className} />;
}
