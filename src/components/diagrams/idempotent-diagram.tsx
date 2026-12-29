import type { ReactNode } from "react";
import { MediaFigure } from "@/components/embeds/media-figure";

const neutral = "border-border text-muted";
const emerald = "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400";
const amber = "border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-400";
const sky = "border-sky-500/50 bg-sky-500/15 text-sky-700 dark:text-sky-400";

const runs = [1, 2, 3, 4, 5];

interface Row {
  label: string;
  value: string;
  color: string;
}

/** Two cards whose rows stay level, even when the text in one card wraps onto more lines. */
function Comparison({ children }: { children: ReactNode }) {
  return (
    <MediaFigure>
      <div className="grid grid-cols-2 gap-x-3 sm:gap-x-4">{children}</div>
    </MediaFigure>
  );
}

function Card({
  title,
  subtitle,
  rows,
  summary,
}: {
  title: string;
  subtitle: string;
  rows: Row[];
  summary: string;
}) {
  return (
    <div className="row-span-3 grid grid-rows-subgrid gap-y-4 rounded-lg border border-border bg-faint p-3 sm:p-4">
      <div className="text-sm">
        <p className="font-semibold">{title}</p>
        <p className="mt-0.5 text-muted">{subtitle}</p>
      </div>
      <ol className="space-y-2">
        {rows.map(({ label, value, color }) => (
          <li key={label} className="flex items-center justify-between gap-2 text-sm">
            <span className="shrink-0 text-muted">{label}</span>
            <span className={`w-20 rounded-md border py-1 text-center font-mono text-xs sm:w-28 sm:text-sm ${color}`}>
              {value}
            </span>
          </li>
        ))}
      </ol>
      <p className="text-sm text-muted">{summary}</p>
    </div>
  );
}

/** The value left behind by an idempotent and a non-idempotent query, each run five times. */
export function IdempotentDiagram() {
  return (
    <Comparison>
      <Card
        title="Idempotent"
        subtitle="Set status to active"
        rows={[
          { label: "Start", value: "inactive", color: neutral },
          ...runs.map((run) => ({ label: `Run ${run}`, value: "active", color: emerald })),
        ]}
        summary="Same result after every run"
      />
      <Card
        title="Not idempotent"
        subtitle="Take 1 from stock"
        rows={[
          { label: "Start", value: "10", color: neutral },
          ...runs.map((run) => ({ label: `Run ${run}`, value: String(10 - run), color: amber })),
        ]}
        summary="New result after every run"
      />
    </Comparison>
  );
}

/** Repeated `DELETE /users/5` calls, seen by the response and by the state on the server. */
export function DeleteDiagram() {
  return (
    <Comparison>
      <Card
        title="The response"
        subtitle="What you get back"
        rows={[
          { label: "Start", value: "none", color: neutral },
          { label: "Call 1", value: "200", color: sky },
          { label: "Call 2", value: "404", color: amber },
          { label: "Call 3", value: "404", color: amber },
        ]}
        summary="Changes after the first call"
      />
      <Card
        title="The server"
        subtitle="Is user 5 there?"
        rows={[
          { label: "Start", value: "exists", color: neutral },
          { label: "Call 1", value: "gone", color: emerald },
          { label: "Call 2", value: "gone", color: emerald },
          { label: "Call 3", value: "gone", color: emerald },
        ]}
        summary="Same state after every call"
      />
    </Comparison>
  );
}
