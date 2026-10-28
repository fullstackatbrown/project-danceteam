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

type ImgsProps = {
  path: string
  alt: string
}

function Imgs( {path, alt}: ImgsProps ) {
  return(
    <div>
      {[1, 2, 3, 4].map((number) => (
        <img key={number} src={path} alt={alt} />
      ))}
    </div>
  )
}

export default function GalleryPage() {
  return (
    <main>
      <h1>This is the gallery page</h1>
      <Imgs path="/dance.svg" alt="Dance" />
    </main>
  );
}

