import Image from "next/image";

type Props = { className?: string };

const SIZES = "(max-width: 768px) 100vw, 40vw";

function StepImage({ src, className }: { src: string; className: string }) {
  return (
    <div className={`relative w-full h-full ${className}`}>
      <Image src={src} alt="" fill sizes={SIZES} className="object-cover" />
    </div>
  );
}

export function NaturalStep1({ className = "" }: Props) {
  return <StepImage src="/generated/natural-1.jpg" className={className} />;
}
export function NaturalStep2({ className = "" }: Props) {
  return <StepImage src="/generated/natural-2.jpg" className={className} />;
}
export function NaturalStep3({ className = "" }: Props) {
  return <StepImage src="/generated/natural-3.jpg" className={className} />;
}
export function NaturalStep4({ className = "" }: Props) {
  return <StepImage src="/generated/natural-4.jpg" className={className} />;
}
export function NaturalStep5({ className = "" }: Props) {
  return <StepImage src="/generated/natural-5.jpg" className={className} />;
}

export function IvfStep1({ className = "" }: Props) {
  return <StepImage src="/generated/ivf-1.jpg" className={className} />;
}
export function IvfStep2({ className = "" }: Props) {
  return <StepImage src="/generated/ivf-2.jpg" className={className} />;
}
export function IvfStep3({ className = "" }: Props) {
  return <StepImage src="/generated/ivf-3.jpg" className={className} />;
}
export function IvfStep4({ className = "" }: Props) {
  return <StepImage src="/generated/ivf-4.jpg" className={className} />;
}
export function IvfStep5({ className = "" }: Props) {
  return <StepImage src="/generated/ivf-5.jpg" className={className} />;
}
