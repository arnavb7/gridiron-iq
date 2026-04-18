import Link from "next/link";
import { RegisterForm } from "./register-form";

export const metadata = {
  title: "Sign up — Gridiron IQ",
};

export default function RegisterPage() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-16">
      <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Create your account</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Free accounts for the MVP — we&apos;ll add saved players and alerts later.
      </p>
      <div className="mt-8 rounded-2xl border border-zinc-200/80 bg-white/90 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
        <RegisterForm />
      </div>
      <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-[#0c3b2e] underline-offset-4 hover:underline dark:text-[#c9a227]">
          Log in
        </Link>
      </p>
    </div>
  );
}
