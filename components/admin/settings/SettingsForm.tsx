"use client";

import { useState, useTransition } from "react";
import { AdminButton } from "@/components/admin/shared/AdminButton";
import { AdminCard } from "@/components/admin/shared/AdminCard";
import { AdminInput } from "@/components/admin/shared/AdminInput";
import { updateSettings } from "@/lib/admin/actions";
import type { AdminSettings } from "@/types/admin";

type SettingsFormProps = {
  settings: AdminSettings;
};

export function SettingsForm({ settings }: SettingsFormProps) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const languages = (formData.get("languages") as string)
        .split(",")
        .map((l) => l.trim())
        .filter(Boolean);

      const result = await updateSettings({
        whatsapp: formData.get("whatsapp") as string,
        email: formData.get("email") as string,
        socialInstagram: formData.get("socialInstagram") as string,
        socialFacebook: formData.get("socialFacebook") as string,
        languages,
        seoTitle: formData.get("seoTitle") as string,
        seoDescription: formData.get("seoDescription") as string,
      });
      setMessage(result.message);
    });
  }

  return (
    <form action={handleSubmit} className="flex max-w-2xl flex-col gap-6">
      <AdminCard>
        <h2 className="mb-5 font-sans text-sm font-semibold">Contact</h2>
        <div className="grid gap-5">
          <AdminInput
            label="WhatsApp"
            name="whatsapp"
            defaultValue={settings.whatsapp}
          />
          <AdminInput
            label="Email"
            name="email"
            type="email"
            defaultValue={settings.email}
          />
        </div>
      </AdminCard>

      <AdminCard>
        <h2 className="mb-5 font-sans text-sm font-semibold">Social</h2>
        <div className="grid gap-5">
          <AdminInput
            label="Instagram"
            name="socialInstagram"
            defaultValue={settings.socialInstagram}
          />
          <AdminInput
            label="Facebook"
            name="socialFacebook"
            defaultValue={settings.socialFacebook}
          />
        </div>
      </AdminCard>

      <AdminCard>
        <h2 className="mb-5 font-sans text-sm font-semibold">Languages</h2>
        <AdminInput
          label="Supported languages"
          name="languages"
          defaultValue={settings.languages.join(", ")}
          hint="Comma-separated: EN, RU, UZ"
        />
      </AdminCard>

      <AdminCard>
        <h2 className="mb-5 font-sans text-sm font-semibold">SEO</h2>
        <div className="grid gap-5">
          <AdminInput
            label="Site title"
            name="seoTitle"
            defaultValue={settings.seoTitle}
          />
          <AdminInput
            label="Meta description"
            name="seoDescription"
            multiline
            rows={3}
            defaultValue={settings.seoDescription}
          />
        </div>
      </AdminCard>

      <div className="flex items-center gap-4">
        <AdminButton type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save settings"}
        </AdminButton>
        {message && (
          <p className="font-sans text-sm text-[var(--admin-success)]">{message}</p>
        )}
      </div>
    </form>
  );
}