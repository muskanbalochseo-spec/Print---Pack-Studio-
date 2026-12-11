import Image from "next/image";

export function Hero() {
  return (
    <section
      aria-label="Print & Pack Studio creative branding solutions"
      className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 sm:rounded-3xl"
    >
      <Image
        src="/print-pack-homepage.jpg"
        alt="Print & Pack Studio: customized logos, thank you cards, custom stickers, butter paper and packaging."
        width={1600}
        height={905}
        priority
        sizes="(min-width: 1280px) 1216px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)"
        className="block h-auto w-full"
      />
    </section>
  );
}
