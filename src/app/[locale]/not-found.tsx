import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 className="font-display text-5xl font-semibold">404</h1>
      <p className="mt-4 text-ink-soft">This page does not exist.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-teal px-6 py-3 text-white">Home</Link>
    </section>
  );
}
