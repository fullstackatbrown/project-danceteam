import { getAllProfiles } from "@/lib/profile";
import { getTeamPhoto } from "@/lib/team-photo";
import ProfileCard from "@/components/ProfileCard";
import TeamPhotoCard from "@/components/TeamPhoto";

export default async function Team() {

  const profiles = await getAllProfiles();

  const teamPhoto = await getTeamPhoto();


  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col py-32 px-16 bg-white dark:bg-black">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Team
        </h1>
        {teamPhoto && <TeamPhotoCard teamPhoto={teamPhoto} />}
        {profiles.map((profile) => (<ProfileCard key={profile.id} profile={profile} />))}
      </main>
    </div>
  );
}
