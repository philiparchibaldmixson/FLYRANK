import CTAButton from "@/components/CTAButton";

export default function Contact() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-start gap-6 px-6 py-24 md:py-32">
      <h1 className="font-heading text-3xl font-bold text-ink md:text-4xl">
        Let&apos;s look at your queue.
      </h1>
      <p className="text-lg text-slate">
        Thirty minutes. Bring your worst support edge cases — the ones your
        current automation keeps punting to a human — and I&apos;ll show you
        how I&apos;d architect the fix.
      </p>
      <CTAButton />
    </section>
  );
}
