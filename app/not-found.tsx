import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 pt-24">
      <h1 className="font-bricolage text-4xl sm:text-5xl font-bold text-white tracking-tight">
        Page not found<span className="text-amber-500">.</span>
      </h1>
      <p className="mt-3 text-sm text-gray-400">The page you were looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" className="mt-6 px-5 py-2 rounded-full border border-white/20 bg-[#181818] text-sm font-medium text-white hover:border-white/40">
        Back to home
      </Link>
    </div>
  );
}
