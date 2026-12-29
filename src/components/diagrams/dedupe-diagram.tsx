import type { ReactNode } from "react";
import { MediaFigure } from "@/components/embeds/media-figure";

const users: Record<number, { name: string; color: string }> = {
  1: { name: "Ravi", color: "border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-400" },
  2: {
    name: "Meera",
    color: "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
  },
  3: { name: "Asha", color: "border-sky-500/50 bg-sky-500/15 text-sky-700 dark:text-sky-400" },
};

const orders = [
  { id: 101, userId: 3 },
  { id: 102, userId: 1 },
  { id: 103, userId: 3 },
  { id: 104, userId: 2 },
  { id: 105, userId: 1 },
];

const uniqueIds = [...new Set(orders.map((order) => order.userId))];

function UserId({ id }: { id: number }) {
  return (
    <span
      className={`inline-flex size-7 shrink-0 items-center justify-center rounded-md border font-mono text-sm ${users[id].color}`}
    >
      {id}
    </span>
  );
}

function Step({
  title,
  result,
  listClassName = "flex-col",
  children,
}: {
  title: string;
  result: string;
  listClassName?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col rounded-lg border border-border bg-faint p-4">
      <p className="text-sm font-semibold">{title}</p>
      <ul className={`my-4 flex flex-1 gap-2 text-sm sm:justify-center ${listClassName}`}>{children}</ul>
      <p className="text-sm text-muted">{result}</p>
    </div>
  );
}

function Arrow({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center gap-1.5 text-xs text-muted sm:flex-col">
      {label}
      <svg
        className="size-5 sm:-rotate-90"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 4v16M6 14l6 6 6-6" />
      </svg>
    </div>
  );
}

/** Repeated user ids from a table, deduped before each one is looked up in a user service. */
export function DedupeDiagram() {
  return (
    <MediaFigure>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <Step title="Orders table" result={`${orders.length} rows`}>
          {orders.map((order) => (
            <li key={order.id} className="flex items-center justify-between gap-2">
              <span className="text-muted">Order {order.id}</span>
              <UserId id={order.userId} />
            </li>
          ))}
        </Step>
        <Arrow label="dedupe" />
        <Step
          title="Unique user ids"
          result={`${uniqueIds.length} ids`}
          listClassName="sm:flex-col sm:items-center"
        >
          {uniqueIds.map((id) => (
            <li key={id} className="flex">
              <UserId id={id} />
            </li>
          ))}
        </Step>
        <Arrow label="fetch" />
        <Step title="User service" result={`${uniqueIds.length} calls, not ${orders.length}`}>
          {uniqueIds.map((id) => (
            <li key={id} className="flex items-center gap-2">
              <UserId id={id} />
              <span className="text-muted" aria-hidden="true">
                →
              </span>
              {users[id].name}
            </li>
          ))}
        </Step>
      </div>
    </MediaFigure>
  );
}
