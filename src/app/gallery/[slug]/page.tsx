import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { getPerformance, getPhotos } from "../../lib/images";
import { bodyFont, displayFont } from "../fonts";
import PhotoGrid from "./PhotoGrid";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function AlbumPage({ params }: Props) {
  const { slug } = await params;
  const performance = await getPerformance(slug);
  const photos = await getPhotos(performance.id);

  return (
    <div className={bodyFont.className}>
    {/* Banner uses the album's cover photo, darkened so the title stays readable */}
    <header className="relative flex h-[204px] flex-col items-start justify-center overflow-hidden bg-[#3D2B1F] px-6 sm:h-[264px] sm:px-20">
      <img
        src={`${performance.metadata.cover_photo.imgix_url}?w=1920&auto=format,compress`}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a100c]/90 via-[#1a100c]/70 to-[#1a100c]/30" />
      <Link
        href="/gallery"
        className="relative -ml-2 mb-2 inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-medium uppercase tracking-wide text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-white"
      >
        <FiArrowLeft aria-hidden className="h-5 w-5" />
        Back to gallery
      </Link>
      <h1 className={`${displayFont.className} relative text-[62px] leading-none text-white sm:text-[88px]`}>
        {performance.title}
      </h1>
    </header>
    <div style={{ width: "100%", backgroundColor: "#FFF5EE", minHeight: "100vh" }}>
    <main className="content-width flex flex-col gap-6 py-10">
      <PhotoGrid
        photos={photos.map((photo) => ({
          slug: photo.slug,
          title: photo.title,
          caption: photo.metadata.caption ?? "",
          url: photo.metadata.image.imgix_url,
        }))}
      />
    </main>
    </div>
    </div>
  );
}
