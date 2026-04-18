"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState, useTransition } from "react";

export function PlayerSearch({ initial }: { initial: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const [value, setValue] = useState(initial);
  const [pending, startTransition] = useTransition();

  const push = useCallback(
    (q: string) => {
      const next = new URLSearchParams(params.toString());
      if (q) next.set("q", q);
      else next.delete("q");
      startTransition(() => {
        router.push(`/players${next.toString() ? `?${next}` : ""}`);
      });
    },
    [params, router],
  );

  return (
    <form
      className="flex flex-col gap-2 sm:flex-row sm:items-end"
      onSubmit={(e) => {
        e.preventDefault();
        push(value.trim());
      }}
    >
      <label className="flex flex-1 flex-col gap-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-200">
        Search
        <input
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g. Allen, BUF, Chiefs…"
          className="rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-zinc-900 outline-none ring-[#0c3b2e]/30 focus:ring-2 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50"
        />
      </label>
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-[#0c3b2e] px-5 py-2.5 text-sm font-semibold text-[#f4e8c8] transition hover:bg-[#154a3a] disabled:opacity-60"
        >
          {pending ? "Searching…" : "Search"}
        </button>
        {initial ? (
          <button
            type="button"
            onClick={() => {
              setValue("");
              push("");
            }}
            className="rounded-full border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Clear
          </button>
        ) : null}
      </div>
    </form>
  );
}
