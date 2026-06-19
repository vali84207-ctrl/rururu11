import { AdminCard } from "@/components/admin/shared/AdminCard";
import { AdminPageHeader } from "@/components/admin/shared/AdminPageHeader";
import { StatusBadge } from "@/components/admin/shared/StatusBadge";
import { getMessages } from "@/lib/admin/queries";

export default async function AdminMessagesPage() {
  const messages = await getMessages();
  const unread = messages.filter((m) => m.status === "unread").length;

  return (
    <>
      <AdminPageHeader
        title="Messages"
        description={
          unread > 0
            ? `${unread} unread message${unread > 1 ? "s" : ""} waiting.`
            : "All caught up."
        }
      />

      <div className="flex flex-col gap-3">
        {messages.map((msg) => (
          <AdminCard
            key={msg.id}
            className={msg.status === "unread" ? "border-[var(--admin-accent)]" : ""}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <p className="font-sans text-sm font-semibold text-[var(--admin-text)]">
                    {msg.subject}
                  </p>
                  <StatusBadge status={msg.status} />
                </div>
                <p className="mt-1 font-sans text-xs text-[var(--admin-muted)]">
                  {msg.name} ·{" "}
                  <a
                    href={`mailto:${msg.email}`}
                    className="text-[var(--admin-accent)]"
                  >
                    {msg.email}
                  </a>
                  {msg.tourSlug && (
                    <span> · Re: {msg.tourSlug}</span>
                  )}
                </p>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[var(--admin-muted)]">
                  {msg.body}
                </p>
              </div>
              <time className="shrink-0 font-sans text-xs text-[var(--admin-muted)]">
                {new Date(msg.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </time>
            </div>
          </AdminCard>
        ))}
      </div>
    </>
  );
}