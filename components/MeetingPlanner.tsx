"use client";

import { useMemo, useState, type ReactNode } from "react";
import { DateTime } from "luxon";
import { generateICS } from "@/lib/ics";
import { getShortName } from "@/lib/timezones";

type MeetingPlannerProps = {
  zones: string[];
  primaryZone: string;
};

export function MeetingPlanner({ zones, primaryZone }: MeetingPlannerProps) {
  const [title, setTitle] = useState("Cross-team Sync");
  const [date, setDate] = useState(() => DateTime.now().toISODate());
  const [time, setTime] = useState("09:00");
  const [duration, setDuration] = useState(60);
  const [notes, setNotes] = useState("Agenda: Updates, blockers, next steps.");

  const baseDateTime = useMemo(() => {
    if (!date || !time) return null;
    return DateTime.fromISO(`${date}T${time}`, { zone: primaryZone });
  }, [date, time, primaryZone]);

  const schedule = useMemo(() => {
    if (!baseDateTime) return [];
    return zones.map((zone) => {
      const slot = baseDateTime.setZone(zone);
      return {
        zone,
        label: zone.split("/").slice(-1)[0]?.replace(/_/g, " ") ?? zone,
        shortName: getShortName(zone, slot.toJSDate()),
        time: slot.toFormat("HH:mm"),
        day: slot.toFormat("ccc, MMM d"),
      };
    });
  }, [baseDateTime, zones]);

  const copySchedule = async () => {
    if (!baseDateTime || schedule.length === 0) return;
    const message = [
      `📅 ${title}`,
      `🕘 ${baseDateTime.toFormat("ccc, MMM d, HH:mm")} (${getShortName(primaryZone, baseDateTime.toJSDate())})`,
      `⏱ Duration: ${duration} min`,
      "",
      "Timezone breakdown:",
      ...schedule.map((slot) => `• ${slot.label} (${slot.shortName}) – ${slot.day} at ${slot.time}`),
      "",
      notes,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(message);
      return true;
    } catch (error) {
      console.warn("Failed to copy schedule", error);
      return false;
    }
  };

  const downloadIcs = () => {
    if (!baseDateTime) return;
    const ics = generateICS({
      title,
      description: notes,
      start: baseDateTime,
      durationMinutes: duration,
      timeZone: primaryZone,
    });

    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${title.replace(/\s+/g, "-").toLowerCase()}-${date}.ics`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-sky-500/10">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Meeting planner</h2>
          <p className="text-sm text-slate-400">
            Draft a timezone-friendly invite and export it for calendars, Slack, or email.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={downloadIcs}
            className="rounded-lg bg-slate-800/70 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-700/70"
          >
            Download ICS
          </button>
          <button
            type="button"
            onClick={copySchedule}
            className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-500/40 transition hover:bg-sky-400"
          >
            Copy breakdown
          </button>
        </div>
      </header>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Field label="Title">
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="w-full rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/40"
          />
        </Field>
        <Field label="Date">
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="w-full rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/40"
          />
        </Field>
        <Field label={`Start time (${primaryZone})`}>
          <input
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
            className="w-full rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/40"
            step={300}
          />
        </Field>
        <Field label="Duration (minutes)">
          <input
            type="number"
            min={15}
            step={15}
            value={duration}
            onChange={(event) => setDuration(Number(event.target.value) || 60)}
            className="w-full rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/40"
          />
        </Field>
      </div>

      <Field label="Notes" className="mt-4">
        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          rows={3}
          className="w-full rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/40"
        />
      </Field>

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
        <table className="min-w-full divide-y divide-white/10">
          <thead className="bg-slate-900/80 text-left text-xs uppercase tracking-[0.2em] text-slate-400">
            <tr>
              <th className="px-4 py-3">Timezone</th>
              <th className="px-4 py-3">Local day</th>
              <th className="px-4 py-3">Local time</th>
              <th className="px-4 py-3">Abbrev.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 bg-slate-950/70 text-sm text-slate-200">
            {schedule.map((slot) => (
              <tr key={slot.zone}>
                <td className="px-4 py-3 font-medium text-white">{slot.label}</td>
                <td className="px-4 py-3 text-slate-300">{slot.day}</td>
                <td className="px-4 py-3 text-white tabular-nums">{slot.time}</td>
                <td className="px-4 py-3 text-slate-300">{slot.shortName}</td>
              </tr>
            ))}
            {schedule.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                  Select a date and time to preview the timezone breakdown.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

function Field({ label, children, className }: FieldProps) {
  return (
    <label className={`flex flex-col gap-2 text-sm text-slate-300 ${className ?? ""}`}>
      <span className="font-semibold text-slate-200">{label}</span>
      {children}
    </label>
  );
}
