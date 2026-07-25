import CTAButton from "@/components/CTAButton";

export default function Home() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-24 md:py-36">
      <p className="font-body text-sm font-medium uppercase tracking-wide text-accent">
        AI-integrated support systems
      </p>
      <h1 className="font-heading text-4xl font-bold leading-tight text-ink md:text-5xl">
        I build custom AI-integrated React UIs for high-growth platforms
        like Flyrank.
      </h1>
      <p className="max-w-xl text-lg text-slate">
        I architect systems that resolve the customer support edge cases
        off-the-shelf chatbots can&apos;t handle — replacing rigid, templated
        automation with context-aware AI that delivers measurable
        reductions in human-escalated tickets.
      </p>
      <div>
        <CTAButton />
      </div>
    </section>
  );
}
