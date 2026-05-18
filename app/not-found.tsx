import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="h-display mt-4">We couldn't find that page.</h1>
      <p className="mt-4 text-hive-900/70">
        The link may be outdated or the page may have moved.
      </p>
      <Link href="/" className="btn-primary mt-8 inline-flex">
        Back to home
      </Link>
    </div>
  );
}
