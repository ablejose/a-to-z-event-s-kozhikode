"use client";

import { useEffect, useState } from "react";
import Entertainment, { entertainmentOptions } from "./Entertainment";
import Menu from "./Menu";
import { useRequests } from "@/components/RequestField";

const storageKey = "atoz:entertainment:v1";

export default function EventQuote() {
  const [selected, setSelected] = useState<string[]>([]);
  const requests = useRequests();
  const [saved, setSaved] = useState(false);
  const restore = requests.restore;
  useEffect(() => {
    try {
      const data = JSON.parse(sessionStorage.getItem(storageKey) || "null");
      if (!Array.isArray(data?.options) || !Array.isArray(data?.requests)) return;
      setSelected(entertainmentOptions.map((option) => option.name).filter((name) => data.options.includes(name)));
      restore(data.requests.filter((item: unknown) => typeof item === "string" && item.length <= 160));
      setSaved(true);
    } catch {
      // Private browsers may restrict storage. The quote still works in memory.
    }
  }, [restore]);

  const snapshot = JSON.stringify({ options: selected, requests: requests.items });
  useEffect(() => {
    if (!saved) return;
    try {
      sessionStorage.setItem(storageKey, snapshot);
    } catch {
      // Current selections are also held in React state.
    }
  }, [saved, snapshot]);
  const performances = [
    ...entertainmentOptions.filter(({ name }) => selected.includes(name)).map(({ name }) => name),
    ...requests.items.map((item) => `Request: ${item}`),
  ];

  function togglePerformance(name: string) {
    if (name.startsWith("Request: ")) {
      requests.remove(name.slice("Request: ".length));
      return;
    }
    setSelected((previous) => previous.includes(name)
      ? previous.filter((item) => item !== name)
      : [...previous, name]);
  }

  return (
    <>
      <Entertainment selected={performances} onToggle={togglePerformance} requests={requests}
        onSave={() => { requests.add(); setSaved(true); }} />
      <Menu performances={performances} entertainmentSaved={saved} onRemovePerformance={togglePerformance} />
    </>
  );
}
