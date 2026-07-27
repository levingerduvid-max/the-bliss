import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ServiceForm } from "../ServiceForm";
import { updateService } from "../actions";
import type { ServiceRow } from "@/lib/supabase/types";

export default async function EditServicePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error } = await searchParams;

  const supabase = await createClient();
  const { data: service } = await supabase.from("services").select("*").eq("id", id).single();

  if (!service) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl text-white">Edit Service</h1>
      <p className="mt-2 text-white/50">{(service as ServiceRow).name}</p>
      <div className="mt-8 max-w-3xl">
        <ServiceForm
          service={service as ServiceRow}
          action={updateService.bind(null, id)}
          error={error}
        />
      </div>
    </div>
  );
}
