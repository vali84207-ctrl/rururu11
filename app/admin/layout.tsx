import { AdminShell } from "@/components/admin/layout/AdminShell";
import "@/styles/admin.css";

export const metadata = {
  title: "Workspace | Silk Road Journeys",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}