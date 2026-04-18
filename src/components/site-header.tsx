import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { SignOutButton } from "@/components/sign-out-button";

export async function SiteHeader() {
  const session = await getServerSession(authOptions);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-[#f6f3ee]/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0c3b2e] text-sm font-bold text-[#f4e8c8]">
            G
          </span>
          <span>Gridiron IQ</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <Link
            href="/players"
            className="rounded-md px-2 py-1.5 transition hover:bg-zinc-200/80 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            Players
          </Link>
          <Link
            href="/coverage"
            className="rounded-md px-2 py-1.5 transition hover:bg-zinc-200/80 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            Coverages
          </Link>
          <Link
            href="/learn"
            className="rounded-md px-2 py-1.5 transition hover:bg-zinc-200/80 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            Learn
          </Link>
          {session?.user ? (
            <span className="ml-2 flex items-center gap-2">
              <span className="hidden text-xs text-zinc-500 sm:inline">{session.user.email}</span>
              <SignOutButton />
            </span>
          ) : (
            <>
              <Link
                href="/login"
                className="ml-2 rounded-md px-2 py-1.5 transition hover:bg-zinc-200/80 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-[#0c3b2e] px-3 py-1.5 text-[#f4e8c8] transition hover:bg-[#154a3a]"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
