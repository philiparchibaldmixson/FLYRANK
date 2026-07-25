import CTAButton from "@/components/CTAButton";

export default function Work() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-24">
      <div>
        <p className="font-body text-sm font-medium uppercase tracking-wide text-accent">
          Case study
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-ink md:text-4xl">
          Flyrank: resolving the edge cases the chatbot couldn&apos;t
        </h1>
      </div>

      <p className="text-lg text-slate">
        Flyrank&apos;s existing support automation handled the easy tickets
        fine. It failed on everything with real complexity — the cases that
        got escalated to a human every time. I took over their most
        problematic queue as a trial project and rebuilt the resolution
        path with a context-aware AI system, not another templated flow.
      </p>

      <div className="border border-slate/20 p-6">
        <p className="font-heading text-sm font-semibold uppercase tracking-wide text-slate">
          Full write-up in progress
        </p>
        <p className="mt-2 text-slate">
          This page will carry the before/after ticket-escalation data, the
          system architecture, and the specific edge cases resolved. Ask me
          directly on a call for the current numbers.
        </p>
      </div>

      <div>
        <CTAButton />
      </div>
    </section>
  );
}
