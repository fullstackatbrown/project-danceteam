// function Name({eventName}) {
//     return {
//     <h1>{eventName}</h1>
//     }
// }

// function Image({image, subtitle, onImageClick}) {
//     return {
//         <button onClick={onImageClick}>{image}</button>
//         <h3>{subtitle}</h3>
//     }
// }

// function HandleImageClick({imageId}) {
//     redirect to imageId gallery website idk
// }
// <div>
// <Name eventName=whatevername />
// </div>
// <div>
//     <Image image=whateverimage substitle=substitle onImageClick=HandleImageClick(imageId) />
// </div>
// <div>
//     <Image image=whateverimage substitle=substitle onImageClick=HandleImageClick(imageId) />
// </div>
// <div>
//     <Image image=whateverimage substitle=substitle onImageClick=HandleImageClick(imageId) />
// </div>

import Link from "next/link";

export default function Event1Page() {
  return (
    <main className="content-width flex flex-col gap-6 py-10">
      <h1>event1</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
          <Link key={number} href="/gallery/event1/photo1">
            <img className="aspect-square w-full object-cover" src="/dance.svg" alt="Dance" />
          </Link>
        ))}
      </div>
    </main>
  );
}