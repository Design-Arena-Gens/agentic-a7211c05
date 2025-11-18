"use client";

import { useMemo, useState } from "react";
import { DateTime } from "luxon";
import { ClockCard } from "@/components/ClockCard";
import { TimezoneSearch } from "@/components/TimezoneSearch";
import { MeetingPlanner } from "@/components/MeetingPlanner";
import { IntegrationShowcase } from "@/components/IntegrationShowcase";
import { useCurrentTime } from "@/hooks/useCurrentTime";
import { usePersistentState } from "@/hooks/usePersistentState";
import { getShortName } from "@/lib/timezones";

const systemZone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "UTC";
const defaultZones = Array.from(new Set(["UTC", systemZone, "America/New_York", "Europe/London"]))
  .filter(Boolean)
  .slice(0, 6);

const defaultPreferences = {
  zones: defaultZones,
  primaryZone: systemZone ?? "UTC",
};

type Preferences = typeof defaultPreferences;

export default function Page() {
  const now = useCurrentTime();
  const [preferences, setPreferences, hydrated] = usePersistentState<Preferences>(
    "world-clock-preferences",
    defaultPreferences
  );
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  const zones = preferences.zones.length > 0 ? preferences.zones : defaultZones;
  const primaryZone = preferences.primaryZone || zones[0] || "UTC";

  const integrationPayload = useMemo(() => {
    return zones.map((zone) => {
      const zoned = now.setZone(zone);
      return {
        zone,
        iso: zoned.toISO(),
        label: zone.split("/").slice(-1)[0]?.replace(/_/g, " ") ?? zone,
        short: getShortName(zone, zoned.toJSDate()),
        offsetMinutes: zoned.offset,
      };
    });
  }, [zones, now]);

  const handleAddZone = (zone: string) => {
    setPreferences((prev) => {
      if (prev.zones.includes(zone)) return prev;
      return {
        ...prev,
        zones: [...prev.zones, zone],
      };
    });
  };

  const handleRemoveZone = (zone: string) => {
    setPreferences((prev) => {
      const zones = prev.zones.filter((item) => item !== zone);
      const primaryZone = prev.primaryZone === zone ? zones[0] ?? "UTC" : prev.primaryZone;
      return { zones, primaryZone };
    });
  };

  const handleSetPrimary = (zone: string) => {
    setPreferences((prev) => ({
      ...prev,
      primaryZone: zone,
      zones: [zone, ...prev.zones.filter((item) => item !== zone)],
    }));
  };

  const copyPayload = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify({ generatedAt: now.toISO(), zones: integrationPayload }, null, 2));
      setCopyState("copied");
      setTimeout(() => setCopyState("idle"), 2000);
    } catch (error) {
      console.warn("Failed to copy integration payload", error);
      setCopyState("error");
      setTimeout(() => setCopyState("idle"), 2000);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-midnight-800 to-sky-900/40 p-8 shadow-2xl shadow-sky-900/40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.25),_transparent_45%)]" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-sky-300">World Clock Hub</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl">
              A unified clock that speaks every timezone your team works in.
            </h1>
            <p className="mt-4 text-base text-slate-300">
              Manage distributed schedules, align meetings, and ship updates without guessing time differences. Export
              invites, share Slack-ready rundowns, and embed live tables wherever you collaborate.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 rounded-2xl bg-slate-950/70 p-6 text-sm text-slate-300">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span>Live sync: {primaryZone}</span>
            </div>
            <div className="rounded-xl border border-white/10 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Current local time</p>
              <p className="mt-2 text-3xl font-semibold text-white tabular-nums">
                {now.setZone(primaryZone).toFormat("HH:mm:ss")}
              </p>
              <p className="text-sm text-slate-400">
                {now.setZone(primaryZone).toFormat("ccc, MMM d yyyy")} ({getShortName(primaryZone, now.toJSDate())})
              </p>
            </div>
            <button
              type="button"
              onClick={copyPayload}
              className="rounded-lg bg-sky-500 px-4 py-2 font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-400"
            >
              {copyState === "copied" ? "Payload copied" : copyState === "error" ? "Copy failed" : "Copy JSON payload"}
            </button>
          </div>
        </div>
      </section>

      <TimezoneSearch onSelect={handleAddZone} selectedZones={zones} />

      <section className="grid gap-4 md:grid-cols-2">
        {(hydrated ? zones : defaultZones).map((zone) => (
          <ClockCard
            key={zone}
            zone={zone}
            referenceZone={primaryZone}
            now={now}
            onRemove={handleRemoveZone}
            onSetPrimary={handleSetPrimary}
            isPrimary={zone === primaryZone}
          />
        ))}
      </section>

      <MeetingPlanner zones={zones} primaryZone={primaryZone} />

      <IntegrationShowcase />

      <footer className="pb-10 pt-4 text-center text-xs text-slate-500">
        Built for async-first teams · {DateTime.now().toFormat("yyyy")} · Crafted with 🕒
      </footer>
    </main>
  );
}
