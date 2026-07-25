import CTAButton from "@/components/CTAButton";

const steps = [
  {
    title: "Find the tickets the bot can't close",
    body: "I start in the queue, not the design tool. I read the escalations that off-the-shelf automation gives up on and find the pattern underneath them.",
  },
  {
    title: "Architect context, not just prompts",
    body: "The AI layer gets real access to account history, prior tickets, and system state — enough context to make an actual decision, not a scripted guess.",
  },
  {
    title: "Ship inside a real interface",
    body: "This isn't a chatbot bolted onto a widget. It's a React UI built for the support team's actual workflow, deployed and iterated in production.",
  },
  {
    title: "Measure the escalation drop",
    body: "Success is a number: fewer tickets reaching a human. I track it before and after, and that number is the deliverable.",
  },
];

export default function Process() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col gap-10 px-6 py-24">
      <div>
        <p className="font-body text-sm font-medium uppercase tracking-wide text-accent">
          How it gets built
        </p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-ink md:text-4xl">
          Context-aware AI, not templated automation
        </h1>
      </div>

      <ol className="flex flex-col gap-8">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-5">
            <span className="font-heading text-sm font-semibold text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="font-heading text-lg font-semibold text-ink">
                {step.title}
              </h2>
              <p className="mt-1 text-slate">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div>
        <CTAButton />
      </div>
    </section>
  );
}
