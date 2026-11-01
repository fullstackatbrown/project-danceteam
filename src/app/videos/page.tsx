import { getAllVideos } from "@/lib/video";
import VideoCard from "@/components/VideoCard";

export default async function Videos() {

  const videos = await getAllVideos();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col py-32 px-16 bg-white dark:bg-black">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Videos
        </h1>
        {videos.map((video) => (<VideoCard key={video.id} video={video} />))}
      </main>
    </div>
  );
}