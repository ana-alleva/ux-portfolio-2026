import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type ZoomableImageProps = {
  src?: string;
  alt: string;
  className?: string;
};

export function ZoomableImage({ src, alt, className }: ZoomableImageProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <img
        src={src}
        alt={alt}
        draggable={false}
        onContextMenu={(event) => event.preventDefault()}
        onClick={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen(true);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Enlarge image: ${alt}`}
        className={cn("cursor-zoom-in", className)}
      />

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-[100] bg-black/90 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />

          <Dialog.Popup
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setOpen(false);
              }
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 outline-none transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 md:p-10"
          >
            <Dialog.Title className="sr-only">{alt}</Dialog.Title>

            <img
              src={src}
              alt={alt}
              draggable={false}
              onContextMenu={(event) => event.preventDefault()}
              className="max-h-full max-w-full rounded-xl object-contain md:rounded-2xl"
            />

            <Dialog.Close
              aria-label="Close image"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition hover:bg-pink-500"
            >
              <X className="h-5 w-5" />
            </Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
