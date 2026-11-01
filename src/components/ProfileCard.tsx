import { Profile } from "@/types/profile";

export default function ProfileCard({ profile }: { profile: Profile }) {  

    const imgSrc = profile.metadata.image? profile.metadata.image.imgix_url : "/anonymous.svg";

    return (
    <div className="flex flex-col items-center gap-2 text-center">
      <img src={imgSrc} alt={profile.title} className="w-32 h-32 object-cover rounded-full"/>
      <h3>{profile.title}</h3>
      <p>{profile.metadata.position}</p>
    </div>
  );
}