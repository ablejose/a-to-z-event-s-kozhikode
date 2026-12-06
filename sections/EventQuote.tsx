"use client";

import { useState } from "react";
import Entertainment, { entertainmentOptions } from "./Entertainment";
import Menu from "./Menu";

export default function EventQuote() {
  const [selected, setSelected] = useState<string[]>([]);
  const performances = entertainmentOptions.filter(({ name }) => selected.includes(name)).map(({ name }) => name);

  function togglePerformance(name: string) {
    setSelected((previous) => previous.includes(name)
      ? previous.filter((item) => item !== name)
      : [...previous, name]);
  }

  return (
    <>
      <Entertainment selected={performances} onToggle={togglePerformance} />
      <Menu performances={performances} onRemovePerformance={togglePerformance} />
    </>
  );
}
