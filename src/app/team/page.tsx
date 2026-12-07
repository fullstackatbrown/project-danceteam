import { getAllProfiles } from "@/lib/profile";
import { getTeamPhoto } from "@/lib/team-photo";
import { Profile } from "@/types/profile";
import ProfileCard from "@/components/ProfileCard";
import PageBanner from "@/components/PageBanner";
import { bodyFont, displayFont } from "@/lib/fonts";

export default async function Team() {
  const [profiles, teamPhoto] = await Promise.all([getAllProfiles(), getTeamPhoto()]);

  const council = profiles.filter((p) => p.metadata.group === "e-board");
  const members = profiles.filter((p) => p.metadata.group !== "e-board");

  return (
    <main className={`${bodyFont.className} flex flex-1 flex-col bg-b-paper`}>
      <PageBanner title="Meet the Team" imageSrc={teamPhoto?.metadata.image?.imgix_url} />

      {council.length > 0 && (
        <ProfileSection eyebrow="Leadership" title="Executive Council" profiles={council} showPosition />
      )}
      {members.length > 0 && (
        <ProfileSection
          eyebrow="Brown Dance Team"
          title="Team Members"
          profiles={members}
          className="bg-white"
        />
      )}
    </main>
  );
}

function ProfileSection({
  eyebrow,
  title,
  profiles,
  showPosition = false,
  className = "",
}: {
  eyebrow: string;
  title: string;
  profiles: Profile[];
  showPosition?: boolean;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 p-6 md:p-20">
        <p className="text-[10px] uppercase leading-[1.6] text-b-red">{eyebrow}</p>
        <h2 className={`${displayFont.className} text-[42px] uppercase leading-none text-b-ink md:text-[56px]`}>
          {title}
        </h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {profiles.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} showPosition={showPosition} />
          ))}
        </div>
      </div>
    </section>
  );
}
