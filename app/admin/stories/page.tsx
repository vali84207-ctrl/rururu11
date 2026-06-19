import { AdminButton } from "@/components/admin/shared/AdminButton";
import { AdminCard } from "@/components/admin/shared/AdminCard";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";
import { getStories } from "@/lib/admin/queries";

export default async function AdminStoriesPage() {
  const stories = await getStories();

  return (
    <>
      <AdminPageHeader
        title="Stories"
        description="Dispatches and travel writing for the website."
        actions={<AdminButton variant="secondary">+ New story</AdminButton>}
      />

      <AdminCard padding={false}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-[var(--admin-border)] text-left">
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Title
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Author
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Status
                </th>
                <th className="px-5 py-3 font-sans text-xs font-medium uppercase tracking-wide text-[var(--admin-muted)]">
                  Published
                </th>
              </tr>
            </thead>
            <tbody>
              {stories.map((story) => (
                <tr
                  key={story.id}
                  className="border-b border-[var(--admin-border)] last:border-0"
                >
                  <td className="px-5 py-4">
                    <p className="font-sans text-sm font-medium text-[var(--admin-text)]">
                      {story.title}
                    </p>
                    <p className="font-sans text-xs text-[var(--admin-muted)]">
                      /{story.slug}
                    </p>
                  </td>
                  <td className="px-5 py-4 font-sans text-sm text-[var(--admin-muted)]">
                    {story.author}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={story.status} />
                  </td>
                  <td className="px-5 py-4 font-sans text-sm text-[var(--admin-muted)]">
                    {story.publishedAt
                      ? new Date(story.publishedAt).toLocaleDateString()
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminCard>
    </>
  );
}