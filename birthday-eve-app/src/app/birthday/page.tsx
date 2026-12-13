import Link from "next/link";

export default function BirthdayPlaceholderPage() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center bg-cream px-6 text-center">
      <p className="font-script text-4xl text-burgundy">Coming soon ♡</p>
      <p className="mt-3 max-w-sm font-serif text-lg italic text-ink-soft">
        Her actual birthday page for 15th December will live here.
      </p>
      <Link href="/birthday-eve" className="btn-rose mt-8 max-w-xs">
        Go to Birthday Eve
      </Link>
    </main>
  );
}
