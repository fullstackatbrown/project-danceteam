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

export default function GalleryPage() {
  return (
    <main className="content-width flex flex-col gap-6 py-10">
      <h1>This is the gallery page</h1>
      <Imgs path="/dance.svg" alt="Dance" />
    </main>
  );
}

