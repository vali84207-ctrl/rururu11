import type { BookingStatus, MessageStatus, StoryStatus, TourStatus } from "@/types/admin";

type Status = TourStatus | BookingStatus | MessageStatus | StoryStatus;

const styles: Record<string, string> = {
  draft: "bg-[#ebe4d8] text-[#5c5349]",
  published: "bg-[#dce8df] text-[#3d5c47]",
  archived: "bg-[#ebe4d8] text-[#8a8075]",
  new: "bg-[#fde8e0] text-[#9e4a3a]",
  contacted: "bg-[#e8eef5] text-[#3a5a7c]",
  negotiating: "bg-[#f5edd8] text-[#7a5c20]",
  confirmed: "bg-[#dce8df] text-[#3d5c47]",
  completed: "bg-[#ebe4d8] text-[#5c5349]",
  cancelled: "bg-[#f0e0e0] text-[#8a4a4a]",
  unread: "bg-[#fde8e0] text-[#9e4a3a]",
  read: "bg-[#ebe4d8] text-[#5c5349]",
  replied: "bg-[#dce8df] text-[#3d5c47]",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex rounded px-2 py-0.5 font-sans text-[0.7rem] font-medium uppercase tracking-wide ${styles[status] ?? "bg-[#ebe4d8] text-[#5c5349]"}`}
    >
      {status}
    </span>
  );
}