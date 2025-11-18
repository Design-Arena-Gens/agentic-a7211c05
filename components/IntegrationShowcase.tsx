const integrations = [
  {
    name: "Google Calendar",
    description:
      "Export ICS files with the correct timezone metadata and drop them into any calendar client without manual adjustments.",
    action: "ICS export",
  },
  {
    name: "Slack",
    description:
      "Copy-ready agenda summaries with local times for every teammate so you can paste into channels or DMs in one click.",
    action: "Copy rundown",
  },
  {
    name: "Notion & Docs",
    description:
      "Embed interactive timezone tables in documentation so distributed teams always stay aligned.",
    action: "Embed table",
  },
  {
    name: "API & Webhooks",
    description:
      "Use the generated JSON schedule payload to feed dashboards, bots, or automation workflows.",
    action: "Generate payload",
  },
];

export function IntegrationShowcase() {
  return (
    <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950 via-midnight-900 to-slate-950 p-6 shadow-inner shadow-sky-500/10">
      <header className="mb-6">
        <h2 className="text-xl font-semibold text-white">Built for every surface</h2>
        <p className="mt-1 text-sm text-slate-400">
          Drop your schedule into the tools you already use with one-click copies and downloads designed for distributed teams.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {integrations.map((integration) => (
          <article
            key={integration.name}
            className="flex flex-col gap-3 rounded-2xl border border-white/5 bg-slate-900/60 p-4 transition hover:border-sky-500/40"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">{integration.name}</h3>
              <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-sky-200">
                {integration.action}
              </span>
            </div>
            <p className="text-sm text-slate-300">{integration.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
