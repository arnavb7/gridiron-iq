import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "./login-form";

export const metadata = {
  title: "Log in — Gridiron IQ",
};

function FormFallback() {
  return (
    <div className="h-48 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800" aria-hidden />
  );
}

export default function LoginPage() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-16">
      <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Welcome back</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Log in to save preferences later. Player pages work without an account.
      </p>
      <div className="mt-8 rounded-2xl border border-zinc-200/80 bg-white/90 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
        <Suspense fallback={<FormFallback />}>
          <LoginForm />
        </Suspense>
      </div>
      <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
        No account?{" "}
        <Link
          href="/register"
          className="font-medium text-[#0c3b2e] underline-offset-4 hover:underline dark:text-[#c9a227]"
        >
          Sign up
        </Link>
      </p>
      <p className="mt-4 text-center text-xs text-zinc-500">
        Demo: <code className="rounded bg-zinc-100 px-1 py-0.5 dark:bg-zinc-800">demo@gridironiq.app</code> /{" "}
        <code className="rounded bg-zinc-100 px-1 py-0.5 dark:bg-zinc-800">demo123456</code>
      </p>
    </div>
  );
}
