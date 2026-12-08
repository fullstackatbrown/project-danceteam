import { Profile } from "@/types/profile";
import { titleFont } from "@/lib/fonts";

export default function ProfileCard({ profile, showPosition = false }: { profile: Profile; showPosition?: boolean }) {
  const imgSrc = profile.metadata.image?.imgix_url;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex aspect-[4/5] items-center justify-center overflow-hidden bg-stone">
        {imgSrc ? (
          <img src={imgSrc} alt={profile.title} className="h-full w-full object-cover" />
        ) : (
          <span className="text-[10px] leading-[1.6] text-muted-text">PHOTO</span>
        )}
      </div>
      <div className="h-0.5 bg-brand-red" />
      <h3 className={`${titleFont.className} text-[26px] leading-none text-title-text md:text-[30px]`}>
        {profile.title}
      </h3>
      {showPosition && profile.metadata.position && (
        <p className="text-[11px] leading-[1.6] text-body-text">{profile.metadata.position}</p>
      )}
    </div>
  );
}
