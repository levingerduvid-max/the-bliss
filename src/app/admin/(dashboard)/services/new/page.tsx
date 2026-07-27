import { ServiceForm } from "../ServiceForm";
import { createService } from "../actions";

export default async function NewServicePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div>
      <h1 className="font-display text-3xl text-white">New Service</h1>
      <div className="mt-8 max-w-3xl">
        <ServiceForm action={createService} error={error} />
      </div>
    </div>
  );
}
