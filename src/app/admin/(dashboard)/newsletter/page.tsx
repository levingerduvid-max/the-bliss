import { Download } from "lucide-react";
import { OwnerGuard } from "@/components/admin/OwnerGuard";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { createClient } from "@/lib/supabase/server";
import { deleteSubscriber } from "./actions";
import type { NewsletterSubscriber } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

async function NewsletterContent() {
  const supabase = await createClient();
  const { data: subscribers } = await supabase
    .from("newsletter_subscribers")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-white">Newsletter Subscribers</h1>
          <p className="mt-2 text-white/50">{subscribers?.length ?? 0} total subscribers.</p>
        </div>
        <a
          href="/admin/newsletter/export"
          className="focus-ring flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-white hover:border-blue hover:text-blue"
        >
          <Download size={16} /> Export CSV
        </a>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-charcoal text-xs uppercase tracking-wider text-white/40">
            <tr>
              <th className="px-5 py-3 font-medium">Email</th>
              <th className="px-5 py-3 font-medium">Subscribed</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {(subscribers as NewsletterSubscriber[] | null)?.map((s) => (
              <tr key={s.id}>
                <td className="px-5 py-4 font-medium text-white">{s.email}</td>
                <td className="px-5 py-4 text-white/60">
                  {new Date(s.created_at).toLocaleString()}
                </td>
                <td className="px-5 py-4 text-right">
                  <DeleteButton action={deleteSubscriber.bind(null, s.id)} label="Remove" />
                </td>
              </tr>
            ))}
            {(!subscribers || subscribers.length === 0) && (
              <tr>
                <td colSpan={3} className="px-5 py-10 text-center text-white/40">
                  No subscribers yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AdminNewsletterPage() {
  return (
    <OwnerGuard>
      <NewsletterContent />
    </OwnerGuard>
  );
}
