import Link from "next/link";
import { Plus, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteEpisode } from "./actions";
import type { PodcastEpisodeRow } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

export default async function AdminPodcastPage() {
  const supabase = await createClient();
  const { data: episodes } = await supabase
    .from("podcast_episodes")
    .select("*")
    .order("number", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-white">The Bliss Podcast</h1>
          <p className="mt-2 text-white/50">
            New YouTube uploads appear on the site automatically. Add an episode here only to
            customize its title, description, or thumbnail, or to list one that isn&apos;t on
            YouTube.
          </p>
        </div>
        <Link
          href="/admin/podcast/new"
          className="focus-ring flex items-center gap-2 rounded-full bg-gradient-to-r from-blue to-purple px-5 py-2.5 text-sm font-semibold text-ink"
        >
          <Plus size={16} /> New Episode
        </Link>
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-charcoal text-xs uppercase tracking-wider text-white/40">
            <tr>
              <th className="px-5 py-3 font-medium">#</th>
              <th className="px-5 py-3 font-medium">Title</th>
              <th className="px-5 py-3 font-medium">Date</th>
              <th className="px-5 py-3 font-medium">Duration</th>
              <th className="px-5 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {(episodes as PodcastEpisodeRow[] | null)?.map((ep) => (
              <tr key={ep.id}>
                <td className="px-5 py-4 text-white/60">{ep.number}</td>
                <td className="px-5 py-4 font-medium text-white">{ep.title}</td>
                <td className="px-5 py-4 text-white/60">{formatDate(ep.episode_date)}</td>
                <td className="px-5 py-4 text-white/60">{ep.duration ?? "—"}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/podcast/${ep.id}`}
                      className="focus-ring flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-white/50 hover:bg-white/5 hover:text-white"
                    >
                      <Pencil size={15} /> Edit
                    </Link>
                    <DeleteButton action={deleteEpisode.bind(null, ep.id)} label="Delete" />
                  </div>
                </td>
              </tr>
            ))}
            {(!episodes || episodes.length === 0) && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-white/40">
                  No episodes yet. Upload your first one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
