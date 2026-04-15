import Image from "next/image";

export const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80",
    alt: "Grand ballroom set for a reception, chandeliers glowing",
  },
  {
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80",
    alt: "Candlelit dinner table with warm place settings",
  },
  {
    src: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=800&q=80",
    alt: "Arched heritage windows letting in soft afternoon light",
  },
] as const;

export default function Gallery() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:grid-rows-2 md:h-[560px]">
      <div className="relative overflow-hidden rounded-2xl sm:row-span-2">
        <Image
          src={GALLERY_IMAGES[0].src}
          alt={GALLERY_IMAGES[0].alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-700 hover:scale-105"
        />
      </div>
      <div className="relative h-64 overflow-hidden rounded-2xl sm:h-auto">
        <Image
          src={GALLERY_IMAGES[1].src}
          alt={GALLERY_IMAGES[1].alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-700 hover:scale-105"
        />
      </div>
      <div className="relative h-64 overflow-hidden rounded-2xl sm:h-auto">
        <Image
          src={GALLERY_IMAGES[2].src}
          alt={GALLERY_IMAGES[2].alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-700 hover:scale-105"
        />
      </div>
    </div>
  );
}
