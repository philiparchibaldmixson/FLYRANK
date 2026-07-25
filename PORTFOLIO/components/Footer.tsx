import CTAButton from "./CTAButton";

export default function Footer() {
  return (
    <footer className="border-t border-slate/20">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-6 py-16 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-xl font-semibold text-ink">
            Ready to see this working on your queue?
          </p>
          <p className="mt-1 text-sm text-slate">
            One call. No deck, no pitch — a look at how the system would
            handle your actual edge cases.
          </p>
        </div>
        <CTAButton />
      </div>
      <div className="mx-auto max-w-5xl px-6 pb-8 text-xs text-slate">
        © {new Date().getFullYear()} Filipe Reis
      </div>
    </footer>
  );
}
