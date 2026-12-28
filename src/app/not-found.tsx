import Link from "next/link";
import { PageHeader } from "@/components/page-header";

export default function NotFound() {
  return (
    <div>
      <PageHeader title="Page not found" description="There's nothing at this address." />
      <Link
        href="/"
        className="text-sm underline decoration-muted/50 underline-offset-4 transition-colors hover:decoration-fg"
      >
        ← Back home
      </Link>
    </div>
  );
}
