import Link from "next/link";
import { getAllVideos } from "@/lib/video";
import { getYouTubeId } from "@/lib/youtube";
import VideoCard from "@/components/VideoCard";
import { titleFont } from "@/lib/fonts";

// The archive shows one featured video plus this many in the grid until "View All" is clicked.
const GRID_PREVIEW_COUNT = 5;

export default async function Videos({ searchParams }: PageProps<"/videos">) {
  const { view } = await searchParams;
  const showAll = view === "all";

  // Skip entries without a usable YouTube link so they don't leave an empty frame.
  const videos = (await getAllVideos()).filter((v) => getYouTubeId(v.metadata.youtube_url));
  const [featured, ...rest] = videos;
  const grid = showAll ? rest : rest.slice(0, GRID_PREVIEW_COUNT);
  const hasMore = !showAll && rest.length > GRID_PREVIEW_COUNT;

  return (
    <main className="flex flex-1 flex-col bg-white">
      <div className="mx-auto flex w-full max-w-[1327px] flex-col items-center px-6 pt-14 pb-16 md:px-0 md:pt-20 md:pb-[100px]">
        <h1 className={`${titleFont.className} text-center text-[56px] leading-none text-title-text md:text-[102px]`}>
          Video Archive
        </h1>

        {!featured ? (
          <p className="mt-10 text-muted-text">No videos yet. Check back soon!</p>
        ) : (
          <>
            <VideoCard video={featured} className="mt-10 aspect-video w-full md:mt-[60px] md:aspect-[1327/452]" />

            {/* Rows of three; a short last row stays centered like the design */}
            {grid.length > 0 && (
              <ul className="mt-[26px] flex w-full flex-wrap justify-center gap-[26px]">
                {grid.map((video) => (
                  <li
                    key={video.id}
                    className="w-full sm:w-[calc((100%-26px)/2)] lg:w-[calc((100%-52px)/3)]"
                  >
                    <VideoCard video={video} className="aspect-[425/262] w-full" />
                  </li>
                ))}
              </ul>
            )}

            {hasMore && (
              <Link
                href="/videos?view=all"
                scroll={false}
                className={`${titleFont.className} mt-[60px] flex h-[69px] w-[232px] items-center justify-center bg-brand-red text-[54px] leading-none text-white transition-opacity hover:opacity-90`}
              >
                View All
              </Link>
            )}
          </>
        )}
      </div>
    </main>
  );
}