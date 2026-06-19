import { SettingsForm } from "@/components/admin/settings/SettingsForm";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { getSettings } from "@/lib/admin/queries";

export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <>
      <AdminPageHeader
        title="Settings"
        description="Contact details, languages, and SEO — everything the website displays."
      />
      <SettingsForm settings={settings} />
    </>
  );
}