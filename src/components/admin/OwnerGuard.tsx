import { ShieldAlert } from "lucide-react";
import { getCurrentProfile } from "@/lib/supabase/auth";

export async function OwnerGuard({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();

  if (profile?.role !== "owner") {
    return (
      <div className="grain-card mx-auto mt-16 max-w-md rounded-2xl border border-line p-8 text-center">
        <ShieldAlert className="mx-auto text-orange" size={28} />
        <h1 className="font-display mt-4 text-xl text-white">Owner Access Only</h1>
        <p className="mt-2 text-sm text-white/50">
          This section is restricted to the Owner account.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
