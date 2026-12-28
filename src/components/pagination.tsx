import Link from "next/link";

export function Pagination({
  basePath,
  page,
  totalPages,
}: {
  basePath: string;
  page: number;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;

  const hrefFor = (number: number) => (number === 1 ? basePath : `${basePath}/pages/${number}`);

  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-between border-t border-border pt-5 text-sm">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} rel="prev" className="text-muted transition-colors hover:text-fg">
          ← Newer
        </Link>
      ) : (
        <span />
      )}
      <span className="text-muted">
        Page {page} of {totalPages}
      </span>
      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} rel="next" className="text-muted transition-colors hover:text-fg">
          Older →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
