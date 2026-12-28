/**
 * Suspense fallbacks for URL-specific regions. They mirror the final layout so the
 * streamed content replaces them without a layout shift.
 */

function Line({ className = "" }: { className?: string }) {
  return <div className={`h-4 rounded bg-faint ${className}`} />;
}

export function ArticleSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="mb-10">
        <Line className="mb-3 w-1/4" />
        <div className="h-9 w-3/4 rounded bg-faint sm:h-10" />
        <Line className="mt-5 w-1/3" />
      </div>
      <div className="flex flex-col gap-3">
        <Line />
        <Line className="w-11/12" />
        <Line className="w-5/6" />
        <Line className="w-2/3" />
      </div>
    </div>
  );
}

export function ListSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="mb-10">
        <div className="h-8 w-1/3 rounded bg-faint sm:h-9" />
        <Line className="mt-4 w-1/2" />
      </div>
      <div className="flex flex-col gap-5">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="flex flex-col gap-2 sm:flex-row sm:gap-6">
            <Line className="w-28 shrink-0" />
            <div className="flex w-full flex-col gap-2">
              <Line className="w-2/3" />
              <Line className="w-5/6" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
