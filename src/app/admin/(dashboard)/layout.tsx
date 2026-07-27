import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/supabase/auth";
import { AdminNav } from "@/components/admin/AdminNav";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await getCurrentProfile();

  if (!profile) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen bg-ink">
      <AdminNav role={profile.role} email={profile.email} />
      <main id="main-content" className="flex-1 overflow-y-auto px-8 py-10 lg:px-12">
        {children}
      </main>
    </div>
  );
}
