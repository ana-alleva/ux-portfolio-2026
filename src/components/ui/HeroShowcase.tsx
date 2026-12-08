import { useRef, type MouseEvent } from "react";

type ShowcaseImage = {
  src: string;
  alt: string;
};

type HeroShowcaseProps = {
  images: ShowcaseImage[];
};

// Position, rotation and parallax depth for each floating screen, back to front.
const layers = [
  "left-[2%] top-[4%] w-[62%] -rotate-6 [--depth:10px] opacity-70",
  "right-[0%] top-[10%] w-[60%] rotate-3 [--depth:18px] opacity-90",
  "left-[10%] bottom-[6%] w-[58%] -rotate-2 [--depth:26px]",
  "right-[4%] bottom-[0%] w-[56%] rotate-6 [--depth:36px]",
];

export function HeroShowcase({ images }: HeroShowcaseProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const element = ref.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    element.style.setProperty("--mx", x.toFixed(3));
    element.style.setProperty("--my", y.toFixed(3));
  };

  const handleMouseLeave = () => {
    ref.current?.style.setProperty("--mx", "0");
    ref.current?.style.setProperty("--my", "0");
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative aspect-[4/3] w-full [--mx:0] [--my:0]"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[75%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-pink-500/50 via-fuchsia-500/30 to-violet-500/40 blur-[110px]" />

      {images.slice(0, layers.length).map((image, index) => (
        <div
          key={image.alt}
          className={`absolute ${layers[index]} transition-transform duration-300 ease-out motion-reduce:transition-none`}
          style={{
            translate:
              "calc(var(--mx) * var(--depth) * -1) calc(var(--my) * var(--depth) * -1)",
          }}
        >
          <div
            className="animate-float-slow"
            style={{ animationDelay: `${index * -1.7}s` }}
          >
            <img
              src={image.src}
              alt={image.alt}
              draggable={false}
              onContextMenu={(event) => event.preventDefault()}
              className="h-auto w-full select-none rounded-xl border border-white/10 shadow-2xl shadow-black/60 md:rounded-2xl"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
