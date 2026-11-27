import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="wrap hero">
      <h1>Page not found</h1>
      <Link className="hero-resume" href="/">
        Back to home
      </Link>
    </main>
  );
}
