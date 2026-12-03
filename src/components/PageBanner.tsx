import { displayFont } from "@/lib/fonts";

// A team photo that fades to dark brown behind a big page title.
// Without an image the banner is plain brown.
export default function PageBanner({ title, imageSrc }: { title: string; imageSrc?: string | null }) {
  return (
    <header className="relative h-[206fpx] overflow-hidden bg-b-brown md:h-[264px]">
      {imageSrc && (
        <>
          <img src={imageSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
          {/* dark on the left (behind the title), clear on the right */}
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_right,rgb(30_21_16/0.98)_0%,rgb(35_24_18/0.9)_25%,rgb(40_28_21/0.65)_50%,rgb(40_28_21/0.12)_75%,rgb(40_28_21/0)_100%)]"
          />
        </>
      )}
      <div className="relative mx-auto max-w-[1440px] px-6 pt-[72px] md:px-20 md:pt-[88px]">
        <h1 className={`${displayFont.className} text-[62px] leading-none text-white md:text-[88px]`}>
          {title}
        </h1>
      </div>
    </header>
  );
}
