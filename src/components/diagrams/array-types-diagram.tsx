import { MediaFigure } from "@/components/embeds/media-figure";

const sky = "border-sky-500/50 bg-sky-500/15 text-sky-700 dark:text-sky-400";
const amber = "border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-400";
const emerald = "border-emerald-500/50 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400";

interface Item {
  value: string;
  type: string;
  color: string;
}

function Group({ title, summary, items }: { title: string; summary: string; items: Item[] }) {
  return (
    <div className="rounded-lg border border-border bg-faint p-4">
      <p className="text-sm font-semibold">{title}</p>
      <ul className="my-5 grid grid-cols-3 gap-2">
        {items.map(({ value, type, color }, index) => (
          <li key={index} className="text-center">
            <div className={`flex h-14 items-center justify-center rounded-md border font-mono ${color}`}>
              {value}
            </div>
            <p className="mt-1.5 text-xs text-muted">{type}</p>
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted">{summary}</p>
    </div>
  );
}

const number = (value: string): Item => ({ value, type: "number", color: sky });

/** An array of one type next to an array of mixed types. */
export function ArrayTypesDiagram() {
  return (
    <MediaFigure>
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        <Group
          title="Homogeneous array"
          summary="Every item is the same type"
          items={[number("1"), number("2"), number("3")]}
        />
        <Group
          title="Heterogeneous array"
          summary="The items are different types"
          items={[
            number("1"),
            { value: '"a"', type: "string", color: amber },
            { value: "true", type: "boolean", color: emerald },
          ]}
        />
      </div>
    </MediaFigure>
  );
}
