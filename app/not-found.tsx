import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 text-center">
      <div className="absolute inset-0 -z-10 bg-aurora" />
      <div>
        <div className="mx-auto flex h-20 w-20 animate-float items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-sky-500 text-white shadow-glow">
          <Compass size={32} />
        </div>
        <h1 className="mt-6 font-display text-6xl font-extrabold text-ink dark:text-white">404</h1>
        <p className="mt-3 text-lg font-medium text-ink dark:text-white">This room isn't in our records.</p>
        <p className="mt-1 text-sm text-ink-dim dark:text-slate-400">The page you're looking for doesn't exist or has moved.</p>
        <Link href="/"><Button className="mt-6">Back to Home</Button></Link>
      </div>
    </main>
  );
}
