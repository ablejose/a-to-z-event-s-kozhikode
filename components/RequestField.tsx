"use client";

import { useRef, useState } from "react";
import { Music2, Plus, UtensilsCrossed, X } from "lucide-react";

export function useRequests() {
  const [saved, setSaved] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const value = draft.trim();
  const duplicate = saved.some((item) => item.toLowerCase() === value.toLowerCase());
  const canAdd = !!value && !duplicate;
  // Keep the last request in the quote even if the visitor skips the Add button.
  const items = canAdd ? [...saved, value] : saved;

  function remove(item: string) {
    if (value.toLowerCase() === item.toLowerCase()) setDraft("");
    setSaved((previous) => previous.filter((entry) => entry !== item));
  }

  function add() {
    if (!canAdd) return;
    setSaved(items);
    setDraft("");
  }

  function clear() {
    setSaved([]);
    setDraft("");
  }

  return { saved, items, draft, setDraft, canAdd, duplicate, add, remove, clear, restore: setSaved };
}

type Props = {
  kind: "food" | "entertainment";
  requests: ReturnType<typeof useRequests>;
};

export default function RequestField({ kind, requests }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const food = kind === "food";
  const Icon = food ? UtensilsCrossed : Music2;
  const id = `${kind}-request`;

  return (
    <form
      className="mt-6 rounded-2xl border border-sand bg-gradient-to-br from-cream to-white p-4 sm:p-5"
      onSubmit={(e) => {
        e.preventDefault();
        requests.add();
        input.current?.focus();
      }}
    >
      <label htmlFor={id} className="flex items-center gap-2.5 font-display text-lg leading-snug text-espresso">
        <Icon aria-hidden size={18} className="shrink-0 text-saffron-2" />
        {food ? "Add a dish or preference" : "Request a programme or setup"}
      </label>
      <div className="mt-3 flex items-center gap-1 rounded-2xl border border-sand bg-white p-1.5 pl-3.5 shadow-sm transition focus-within:border-saffron focus-within:ring-2 focus-within:ring-[var(--saffron-soft)]">
        <input
          id={id}
          ref={input}
          value={requests.draft}
          onChange={(e) => requests.setDraft(e.target.value)}
          placeholder={food ? "e.g. Prawn biryani, mild spice" : "e.g. A live violinist"}
          maxLength={160}
          enterKeyHint="done"
          className="min-w-0 flex-1 bg-transparent py-2 font-sans text-base text-espresso outline-none placeholder:text-sm placeholder:text-muted"
        />
        <button
          type="submit"
          disabled={!requests.canAdd}
          aria-label={food ? "Add to menu" : "Add to event"}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-1 rounded-xl bg-espresso px-3 font-sans text-sm font-semibold text-white transition hover:bg-ink disabled:bg-cream disabled:text-muted"
        >
          <Plus size={17} aria-hidden /> Add
        </button>
      </div>
      <div aria-live="polite" className="flex flex-wrap gap-2 empty:hidden [&:not(:empty)]:mt-3">
        {requests.duplicate && <span className="text-sm text-muted">Already added</span>}
        {requests.saved.map((item) => (
          <button
            key={item}
            type="button"
            aria-label={`Remove request: ${item}`}
            onClick={() => requests.remove(item)}
            className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-sand bg-[var(--saffron-soft)] px-3 py-2 text-left text-sm text-espresso hover:border-saffron"
          >
            <span className="[overflow-wrap:anywhere]">{item}</span><X size={15} aria-hidden className="shrink-0" />
          </button>
        ))}
      </div>
    </form>
  );
}
