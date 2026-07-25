async function getStatus() {
  // Placeholder fetch against a public API to prove the deploy
  // pipeline can fetch and render data server-side, not just static HTML.
  const res = await fetch("https://api.github.com/zen", {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    return "unreachable";
  }

  return res.text();
}

export default async function Health() {
  const message = await getStatus();

  return (
    <section className="mx-auto flex max-w-xl flex-col gap-4 px-6 py-24">
      <h1 className="font-heading text-2xl font-bold text-ink">
        Health check
      </h1>
      <p className="text-slate">Build: OK</p>
      <p className="text-slate">Fetch test: {message}</p>
      <p className="text-xs text-slate/70">
        This page confirms the deploy pipeline can fetch and render
        server-side data. Not linked in nav.
      </p>
    </section>
  );
}
