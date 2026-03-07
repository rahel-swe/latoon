import ProfileDetailsHeader from "@/src/components/settings/profile-details-header";
import ProfileDetails from "@/src/components/settings/profile-details-form";
import SectionLayout from "@/src/components/layouts/section-layout";

export default function ProfilePage() {
  return (
    <SectionLayout title="Profile">
      <div className="flex flex-col gap-10 mt-8">
        <ProfileDetailsHeader />
        <ProfileDetails />
      </div>
    </SectionLayout>
  );
}
