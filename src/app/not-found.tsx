import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue">404</p>
      <h1 className="font-display mt-4 text-4xl uppercase text-white sm:text-5xl">
        Wrong Turn
      </h1>
      <p className="mt-4 max-w-md text-white/60">
        This page doesn&apos;t exist — but there&apos;s always something happening back at The
        Bliss.
      </p>
      <div className="mt-8 flex gap-4">
        <Button href="/">Back Home</Button>
        <Button href="/events" variant="outline">
          See Events
        </Button>
      </div>
    </section>
  );
}
