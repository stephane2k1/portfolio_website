import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <p className="text-xs font-semibold tracking-wider uppercase text-accent mb-2">
          404
        </p>
        <h1 className="text-3xl font-bold tracking-tight mb-3">
          Page not found
        </h1>
        <p className="text-sm text-muted leading-relaxed mb-6">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-background hover:opacity-90 transition-opacity"
        >
          Go back home
        </Link>
      </div>
    </div>
  );
}
