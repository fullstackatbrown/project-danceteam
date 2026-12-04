// function ImageCard({image, event, link}) {
//     return {
//         <div href= >
//         <div}>{image}</div>
//         <h2>{event}</h2>
//         </div>

//     }
// }

// .map()

//<h1>Gallery</h1>
//   <div>
//       <div><ImageCard image=file.svg event=whatevername link=imageId /></div>
//       <div><ImageCard image=whateverImage event=whatevername onCardClick=HandleClick(imageId) /></div>
//        <div><ImageCard image=whateverImage event=whatevername onCardClick=HandleClick(imageId) /></div>
//   </div>

import Link from "next/link";
import { getPerformances, getPhotoCount } from "../lib/images";
import { bodyFont, displayFont } from "./fonts";

// Banner background image; null renders a plain dark banner
const HERO_IMAGE: string | null = "/gallery-hero.png";

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function GalleryPage() {
  const performances = await getPerformances()
  const photoCounts = await Promise.all(performances.map((p) => getPhotoCount(p.id)))

  return (
    <main className={`${bodyFont.className} flex-1 bg-[#f4f0e8] text-[#17140c]`}>
      <header className="relative flex h-[204px] items-center overflow-hidden bg-[#1a100c] sm:h-[264px]">
        {HERO_IMAGE && (
          <>
            <img
              src={HERO_IMAGE}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-[70%_center] [image-rendering:pixelated] sm:inset-auto sm:top-[-49px] sm:left-[3.3%] sm:aspect-[952/218] sm:h-auto sm:min-h-[calc(100%+49px)] sm:w-[120.6%] sm:max-w-none sm:object-[left_top]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a100c]/90 via-[#1a100c]/75 via-40% to-transparent to-62%" />
          </>
        )}
        <h1 className={`${displayFont.className} relative px-6 text-[62px] leading-none text-white sm:px-20 sm:text-[88px]`}>
          Photo Gallery
        </h1>
      </header>

      <div className="grid grid-cols-2 gap-x-4 gap-y-8 px-6 pt-6 pb-7 sm:grid-cols-3 sm:gap-x-7 sm:gap-y-[34px] sm:px-20 sm:pt-20 sm:pb-[84px]">
        {performances.map((performance, i) => (
          <Link key={performance.slug} href={`/gallery/${performance.slug}`} className="group">
            <img
              className="aspect-[163/208] w-full object-cover transition-opacity group-hover:opacity-90 sm:aspect-[6/5]"
              src={performance.metadata.cover_photo.imgix_url}
              alt={performance.title}
            />
            <h2 className={`${displayFont.className} mt-4 text-[26px] leading-none uppercase sm:text-[32px]`}>
              {performance.title}
            </h2>
            <p className="mt-3.5 text-[10px] uppercase text-[#9c9890]">
              {formatDate(performance.metadata.date)} · {photoCounts[i]} {photoCounts[i] === 1 ? "photo" : "photos"}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
