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

<<<<<<< HEAD
import Link from "next/link";

type ImgsProps = {
  path: string
  alt: string
}

function Imgs( {path, alt}: ImgsProps ) {
  return(
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {[1, 2, 3, 4].map((number) => (
        <Link key={number} href="/gallery/event1">
          <img className="aspect-square w-full object-cover" src={path} alt={alt} />
        </Link>
      ))}
    </div>
  )
}
=======
import { getImage } from "../lib/images";

// type ImgsProps = {
//   path: string
//   alt: string
// }
>>>>>>> 7d1ee4a (Set up the page so it pulls images from cosmic)

// function Imgs( {path, alt}: ImgsProps ) {
//   return(
//     <div>
//       {[1, 2, 3, 4].map((number) => (
//         <img key={number} src={path} alt={alt} />
//       ))}
//     </div>
//   )
// }

export default async function GalleryPage() {
  const image = await getImage("photo-1")
  return (
    <main className="content-width flex flex-col gap-6 py-10">
      <h1>This is the gallery page</h1>
      <img src={image.metadata.image.url} alt={image.title} />
    </main>
  );
}

