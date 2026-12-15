import Link from "next/link";
import { Card, PageHeader } from "@/shared/ui";

const STEPS = [
  { href: "/gym", title: "1. Build your gym", text: "Snap photos or add machines by hand so plans only use what you have." },
  { href: "/goals", title: "2. Set your goal", text: "Pick a rep range and goal; get a weight to load for every exercise." },
  { href: "/plan", title: "3. Train", text: "Follow today's session. Machine taken? Mark it and get a sourced alternative." },
  { href: "/library", title: "Learn the movements", text: "Photo and video tutorials with form cues." },
  { href: "/form-check", title: "Check your form", text: "Upload a clip and get notes on what to fix." },
];

export default function Home() {
  return (
    <>
      <PageHeader title="Gym Planner" subtitle="Plans built around the equipment you actually have — and what's free right now." />
      <div className="grid gap-3 sm:grid-cols-2">
        {STEPS.map((s) => (
          <Link key={s.href} href={s.href}>
            <Card className="h-full transition-colors hover:border-emerald-600">
              <h2 className="font-medium">{s.title}</h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{s.text}</p>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
