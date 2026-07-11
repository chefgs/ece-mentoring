"use client";

import { PageShell } from "@/components/page-shell";
import { useLocalStorageState } from "@/components/local-storage-state";
import { careerTracks } from "@/lib/data";

export default function SelectCareerTrack() {
  const [selectedTrack, setSelectedTrack] = useLocalStorageState<string>("selected-track", careerTracks[0].id);
  const selected = careerTracks.find((track) => track.id === selectedTrack) ?? careerTracks[0];

  return (
    <PageShell title="Select Career Track" description="Choose your target role and get a customized preparation plan.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {careerTracks.map((track) => (
          <button
            key={track.id}
            type="button"
            className={`rounded-xl border p-4 text-left ${track.id === selectedTrack ? "border-blue-500 bg-blue-50 dark:bg-blue-950/40" : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800"}`}
            onClick={() => setSelectedTrack(track.id)}
          >
            <h2 className="font-semibold">{track.name}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{track.description}</p>
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <h3 className="font-semibold">Customized Plan: {selected.name}</h3>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
          {selected.prepPlan.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
