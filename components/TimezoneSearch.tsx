"use client";

import { useMemo, useState } from "react";
import { getAvailableTimezones } from "@/lib/timezones";

type Props = {
  onSelect: (zone: string) => void;
  selectedZones: string[];
};

export function TimezoneSearch({ onSelect, selectedZones }: Props) {
  const [query, setQuery] = useState("");
  const options = useMemo(() => getAvailableTimezones(), []);

  const filtered = options.filter((zone) => {
    if (selectedZones.includes(zone)) return false;
    if (!query) return true;
    return zone.toLowerCase().includes(query.toLowerCase());
  });

  return (
    <div className="rounded-xl bg-slate-900/60 p-4 ring-1 ring-white/10">
      <label className="block text-sm font-semibold text-slate-300">
        Add another timezone
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by city or GMT offset"
          className="flex-1 rounded-lg border border-slate-800 bg-slate-950/70 px-4 py-3 text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/60"
          list="timezone-options"
        />
        <button
          type="button"
          onClick={() => {
            if (!query) return;
            const match = options.find((option) => option.toLowerCase() === query.toLowerCase());
            if (match && !selectedZones.includes(match)) {
              onSelect(match);
              setQuery("");
            }
          }}
          className="inline-flex items-center justify-center rounded-lg bg-sky-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-400 hover:shadow-sky-400/40"
        >
          Add
        </button>
      </div>
      <datalist id="timezone-options">
        {filtered.slice(0, 50).map((zone) => (
          <option key={zone} value={zone} />
        ))}
      </datalist>
      {query && filtered.length === 0 ? (
        <p className="mt-2 text-sm text-slate-400">
          {"No matches found. Try searching for a region like \"Europe/Paris\"."}
        </p>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-400">
        {selectedZones.map((zone) => (
          <span key={zone} className="rounded-full bg-slate-800/60 px-3 py-1">
            {zone}
          </span>
        ))}
      </div>
    </div>
  );
}
