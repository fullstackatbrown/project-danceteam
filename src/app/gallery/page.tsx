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
import { getPerformances } from "../lib/images";

export default async function GalleryPage() {
  const performances = await getPerformances()
  return (
    <main className="content-width flex flex-col gap-6 py-10">
      <h1>This is the gallery page</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {performances.map((performance) => (
          <Link key={performance.slug} href={`/gallery/${performance.slug}`}>
            <img className="aspect-[4/3] w-full object-cover" src={performance.metadata.cover_photo.imgix_url} alt={performance.title} />
            <h2 className="font-semibold uppercase">{performance.title}</h2>
            <p className="text-xs uppercase text-zinc-500">{performance.metadata.date}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
