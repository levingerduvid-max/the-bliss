import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteService } from "./actions";
import type { ServiceRow } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const supabase = await createClient();
  const { data: services } = await supabase
    .from("services")
    .select("*")
    .order("display_order", { ascending: true });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-white">Services</h1>
          <p className="mt-2 text-white/50">Edit the service cards shown across the site.</p>
        </div>
        <Link
          href="/admin/services/new"
          className="focus-ring flex items-center gap-2 rounded-full bg-gradient-to-r from-blue to-purple px-5 py-2.5 text-sm font-semibold text-ink"
        >
          <Plus size={16} /> New Service
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-charcoal text-xs uppercase tracking-wider text-white/40">
            <tr>
              <th className="px-5 py-3 font-medium">Name</th>
              <th className="px-5 py-3 font-medium">Tagline</th>
              <th className="px-5 py-3 font-medium">Color</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {(services as ServiceRow[] | null)?.map((service) => (
              <tr key={service.id}>
                <td className="px-5 py-4 font-medium text-white">{service.name}</td>
                <td className="px-5 py-4 text-white/60">{service.tagline}</td>
                <td className="px-5 py-4 text-white/60 capitalize">{service.color}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/services/${service.id}`}
                      className="focus-ring flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-white/50 hover:bg-white/5 hover:text-white"
                    >
                      <Pencil size={15} /> Edit
                    </Link>
                    <DeleteButton action={deleteService.bind(null, service.id)} label="Delete" />
                  </div>
                </td>
              </tr>
            ))}
            {(!services || services.length === 0) && (
              <tr>
                <td colSpan={4} className="px-5 py-10 text-center text-white/40">
                  No services yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
