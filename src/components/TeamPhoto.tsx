import { TeamPhoto } from "@/types/team-photo";

export default function TeamPhotoCard({ teamPhoto }: { teamPhoto : TeamPhoto }) {  

    const imgSrc = teamPhoto.metadata.image? teamPhoto.metadata.image.imgix_url : "/window.svg";

    return (
    <div className="flex flex-col items-center gap-2 text-center">
      <img src={imgSrc} alt={teamPhoto.title} className="w-full max-w-xl h-auto rounded-md" />
      <h3>{teamPhoto.title}</h3>
      <p>{teamPhoto.metadata.subtitle}</p>
    </div>
  );
}