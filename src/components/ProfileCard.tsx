import { Profile } from "@/types/profile";
import { displayFont } from "@/lib/fonts";

export default function ProfileCard({ profile, showPosition = false }: { profile: Profile; showPosition?: boolean }) {
  const imgSrc = profile.metadata.image?.imgix_url;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex aspect-[4/5] items-center justify-center overflow-hidden bg-b-stone">
        {imgSrc ? (
          <img src={imgSrc} alt={profile.title} className="h-full w-full object-cover" />
        ) : (
          <span className="text-[10px] leading-[1.6] text-b-muted">PHOTO</span>
        )}
      </div>
      <div className="h-0.5 bg-b-red" />
      <h3 className={`${displayFont.className} text-[26px] leading-none text-b-ink md:text-[30px]`}>
        {profile.title}
      </h3>
      {showPosition && profile.metadata.position && (
        <p className="text-[11px] leading-[1.6] text-b-muted">{profile.metadata.position}</p>
      )}
    </div>
  );
}
