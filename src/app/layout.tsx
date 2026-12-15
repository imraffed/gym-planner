import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Gym Planner",
  description: "Workout plans built around the equipment your gym actually has — and what's free right now.",
};

// OWNED BY THE ORCHESTRATOR. Lanes own only their route folder under src/app/.
const NAV = [
  { href: "/plan", label: "Workout" },
  { href: "/gym", label: "My gym" },
  { href: "/goals", label: "Goals" },
  { href: "/library", label: "Exercise library" },
  { href: "/form-check", label: "Form check" },
  { href: "/sources", label: "Sources" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <header className="border-b border-zinc-200 dark:border-zinc-800">
          <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-1 px-4 py-3 text-sm">
            <Link href="/" className="mr-2 font-semibold tracking-tight">
              Gym Planner
            </Link>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50">
                {n.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
