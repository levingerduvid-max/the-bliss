import { CompetitionForm } from "../CompetitionForm";
import { createCompetition } from "../actions";

export default async function NewCompetitionPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div>
      <h1 className="font-display text-3xl text-white">New Competition</h1>
      <p className="mt-2 text-white/50">Fill this out and it goes live immediately.</p>
      <div className="mt-8 max-w-3xl">
        <CompetitionForm action={createCompetition} error={error} />
      </div>
    </div>
  );
}
