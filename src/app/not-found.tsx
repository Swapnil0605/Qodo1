import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center space-y-4 pt-24">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0B6EFD]">
        404 • Page Not Found
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A]">
        This page could not be found
      </h1>
      <p className="text-sm text-slate-600 max-w-md">
        Return to Qodo&apos;s homepage to explore our education management software for preschools, schools, and colleges.
      </p>
      <Link
        href="/"
        className="px-6 py-2.5 rounded-full bg-[#0B6EFD] text-white text-sm font-semibold hover:bg-[#0856CC] transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
