import type { ReactNode } from "react";
import { MediaFigure } from "@/components/embeds/media-figure";

const correct = "text-emerald-600 dark:text-emerald-400";
const annoying = "text-amber-600 dark:text-amber-400";
const dangerous = "text-red-600 dark:text-red-400";

const flame = (
  <path
    className="text-orange-500"
    transform="translate(56 48) scale(2)"
    strokeWidth="1"
    d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"
  />
);

const shower = (
  <>
    <path d="M54 93V56a8 8 0 0 1 8-8h4a8 8 0 0 1 8 8v2M64 66a10 8 0 0 1 20 0z" />
    <path className="text-sky-500" d="M67 72v4M74 72v4M81 72v4M67 82v4M74 82v4M81 82v4" />
    <path className="text-muted" d="M95 82q-4-5 0-10t0-10 0-10M105 82q-4-5 0-10t0-10 0-10" />
  </>
);

const plant = (
  <path d="M70 78h20l-3 14H73zM80 78V60M80 70q-12 0-12-12 12 0 12 12M80 64q12 0 12-12-12 0-12 12" />
);

const soundWaves = (
  <path d="M107.9 16.4a28 28 0 0 1-8.1 17.4M115.9 17.1a36 36 0 0 1-10.4 22.4M52.1 16.4a28 28 0 0 0 8.1 17.4M44.1 17.1a36 36 0 0 0 10.4 22.4" />
);

const deadBattery = (
  <path
    className={dangerous}
    d="M108 14h16a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-16a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM129 18v3M113 17l6 5M119 17l-6 5"
  />
);

const outcomes: {
  verdict: string;
  description: string;
  color: string;
  isCorrect: boolean;
  /** How bad the mistake is; only set for the two wrong outcomes. */
  cost?: { label: string; card: string; pill: string };
  scene: ReactNode;
}[] = [
  {
    verdict: "Correct",
    description: "Fire, and the alarm rings",
    color: correct,
    isCorrect: true,
    scene: (
      <>
        {soundWaves}
        {flame}
      </>
    ),
  },
  {
    verdict: "False positive",
    description: "No fire, but the alarm rings",
    color: annoying,
    isCorrect: false,
    cost: {
      label: "Annoying",
      card: "border-amber-500/40 bg-amber-500/5",
      pill: "bg-amber-500/15",
    },
    scene: (
      <>
        {soundWaves}
        {shower}
      </>
    ),
  },
  {
    verdict: "False negative",
    description: "Fire, but the alarm is silent",
    color: dangerous,
    isCorrect: false,
    cost: {
      label: "Dangerous",
      card: "border-red-500/50 bg-red-500/10",
      pill: "bg-red-500/15",
    },
    scene: (
      <>
        {deadBattery}
        {flame}
      </>
    ),
  },
  {
    verdict: "Correct",
    description: "No fire, and the alarm is silent",
    color: correct,
    isCorrect: true,
    scene: plant,
  },
];

/** The four outcomes of a smoke alarm: rings or stays silent, with or without a fire. */
export function SmokeAlarmDiagram() {
  return (
    <MediaFigure>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4">
        {outcomes.map(({ verdict, description, color, isCorrect, cost, scene }) => (
          <li
            key={description}
            className={`rounded-lg border p-3 sm:p-4 ${cost?.card ?? "border-border bg-faint"}`}
          >
            <svg
              className="w-full"
              viewBox="0 0 160 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path className="text-muted" d="M20 8h120M20 93h120" />
              <path d="M62 8v5a6 6 0 0 0 6 6h24a6 6 0 0 0 6-6V8" />
              {scene}
            </svg>
            <p className={`mt-3 flex items-center gap-1.5 text-sm font-semibold sm:text-base ${color}`}>
              <svg
                className="size-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={isCorrect ? "M20 6 9 17l-5-5" : "M18 6 6 18M6 6l12 12"} />
              </svg>
              {verdict}
            </p>
            <p className="mt-1 text-sm leading-snug text-muted">{description}</p>
            {cost ? (
              <p className={`mt-3 w-fit rounded-full px-2.5 py-0.5 text-xs font-medium ${cost.pill} ${color}`}>
                {cost.label}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </MediaFigure>
  );
}
