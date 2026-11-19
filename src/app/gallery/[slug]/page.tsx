import Link from "next/link";
import { getPerformance, getPhotos } from "../../lib/images";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function AlbumPage({ params }: Props) {
  const { slug } = await params;
  const performance = await getPerformance(slug);
  const photos = await getPhotos(performance.id);

  return (
    <>
    <div style={{ width: '100%', height: '264px', backgroundColor: "#3D2B1F",
       display: "flex", alignItems: "center", paddingLeft: "32px"
      
      }}>
      <h1 style={{ color: "#ffffff", fontWeight: "bold", margin: 0, fontSize: "48px",
        fontFamily: "'Montserrat', 'Arial', sans-serif"
      }}>{performance.title}</h1>
      
    </div>
    <div style={{ width: "100%", backgroundColor: "#FFF5EE", minHeight: "100vh" }}>
    <main className="content-width flex flex-col gap-6 py-10">
      <Link href="/gallery">&larr; Back to gallery</Link>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {photos.map((photo) => (
          <img key={photo.slug} className="aspect-square w-full object-cover" src={photo.metadata.image.imgix_url} alt={photo.title} />
        ))}
      </div>
    </main>
    </div>
    </>
  );
}
