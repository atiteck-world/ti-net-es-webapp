import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-3xl font-bold">We couldn&apos;t find that page</h1>
      <p className="mt-3">But we can probably fix whatever else you need.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="btn-navy">Go home</Link>
        <Link href="/services" className="btn-primary">Browse services</Link>
      </div>
    </div>
  );
}
