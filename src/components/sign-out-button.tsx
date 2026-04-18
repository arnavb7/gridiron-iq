"use client";

import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/" })}
      className="rounded-md px-2 py-1.5 text-xs text-zinc-500 underline-offset-4 hover:text-zinc-900 hover:underline dark:hover:text-zinc-200"
    >
      Sign out
    </button>
  );
}
