import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  children,
}: {
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="mb-10">
      <h1 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">{title}</h1>
      {description ? <p className="mt-3 leading-relaxed text-muted">{description}</p> : null}
      {children}
    </header>
  );
}
