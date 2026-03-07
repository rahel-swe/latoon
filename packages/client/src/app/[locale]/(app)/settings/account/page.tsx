import AccountAccess from "@/src/components/settings/account-access";
import AccountDangerZone from "@/src/components/settings/account-danger-zone";
import SecuritySettings from "@/src/components/settings/security-settings";
import SectionLayout from "@/src/components/layouts/section-layout";

const AccountPage = () => {
  return (
    <SectionLayout title="Account">
      <div className="w-full flex flex-col gap-6 px-4 sm:px-10 my-8">
        <AccountAccess />
        <SecuritySettings />
        <AccountDangerZone />
      </div>
    </SectionLayout>
  );
};

export default AccountPage;
