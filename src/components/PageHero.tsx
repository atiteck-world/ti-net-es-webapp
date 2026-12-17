import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="rays pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-page relative py-14 sm:py-20">
        {eyebrow && <p className="eyebrow text-sun-500">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-3xl font-bold text-white sm:text-5xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-lg text-navy-100">{children}</div>}
      </div>
    </section>
  );
}
