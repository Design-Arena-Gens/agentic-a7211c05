"use client";

import { DateTime } from "luxon";
import { getShortName } from "@/lib/timezones";

const formatter = new Intl.DateTimeFormat("en", {
  weekday: "long",
  month: "short",
  day: "numeric",
});

type Props = {
  zone: string;
  referenceZone: string;
  now: DateTime;
  onRemove: (zone: string) => void;
  onSetPrimary: (zone: string) => void;
  isPrimary: boolean;
};

export function ClockCard({
  zone,
  referenceZone,
  now,
  onRemove,
  onSetPrimary,
  isPrimary,
}: Props) {
  const zoned = now.setZone(zone);
  const reference = now.setZone(referenceZone);
  const shortName = getShortName(zone, zoned.toJSDate());
  const timeString = zoned.toFormat("HH:mm:ss");
  const dayString = formatter.format(zoned.toJSDate());
  const offsetHours = (zoned.offset - reference.offset) / 60;
  const offsetLabel = offsetHours === 0 ? "Same time" : formatOffset(offsetHours);
  const dayDelta = zoned.startOf("day").diff(reference.startOf("day"), "days").days;
  const dayIndicator = dayDelta === 0 ? "Today" : dayDelta > 0 ? `+${dayDelta} day` : `${dayDelta} day`;

  return (
    <article
      className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-midnight-900 p-6 shadow-xl shadow-black/40 transition hover:-translate-y-1 hover:border-sky-400/60 hover:shadow-sky-500/30"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-widest text-slate-400">{shortName}</p>
          <h3 className="text-2xl font-semibold text-white">{zone}</h3>
          <p className="text-sm text-slate-400">{dayString}</p>
        </div>
        <div className="text-right">
          <p className="text-4xl font-bold text-white tabular-nums">{timeString}</p>
          <p className="text-sm text-slate-400">{dayIndicator}</p>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 text-sm text-slate-300">
        <span className="rounded-full bg-slate-800/60 px-3 py-1 text-xs font-medium uppercase tracking-wide">
          {offsetLabel}
        </span>
        <div className="flex items-center gap-2">
          {!isPrimary ? (
            <button
              type="button"
              onClick={() => onSetPrimary(zone)}
              className="rounded-full bg-slate-800/60 px-3 py-1 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20"
            >
              Set primary
            </button>
          ) : (
            <span className="rounded-full bg-sky-500/20 px-3 py-1 text-xs font-semibold text-sky-200">
              Primary zone
            </span>
          )}
          {isPrimary ? null : (
            <button
              type="button"
              onClick={() => onRemove(zone)}
              className="rounded-full bg-transparent px-2 py-1 text-xs font-semibold text-slate-400 transition hover:text-rose-300"
            >
              Remove
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function formatOffset(hours: number) {
  const sign = hours > 0 ? "+" : "";
  const abs = Math.abs(hours);
  const whole = Math.trunc(abs);
  const minutes = Math.round((abs - whole) * 60);
  const formattedMinutes = minutes.toString().padStart(2, "0");
  return `${sign}${whole}:${formattedMinutes} vs primary`;
}
