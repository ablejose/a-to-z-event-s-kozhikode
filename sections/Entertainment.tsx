import { ArrowDown, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { waLink } from "@/config/site";
import { asset } from "@/lib/copy";
import { cn } from "@/lib/utils";

export const entertainmentOptions = [
  { name: "Chendamelam", description: "A traditional Kerala chenda ensemble" },
  { name: "Band Set", description: "Live brass and percussion for the entrance" },
  { name: "Kathakali", description: "Kerala’s classical dance-drama" },
  { name: "Oppana", description: "The music and dance of a Malabar wedding" },
];

type Props = {
  selected: readonly string[];
  onToggle: (name: string) => void;
};

export default function Entertainment({ selected, onToggle }: Props) {
  const rateRequest = [
    "Hi A to Z Events, I'd like to ask about entertainment for my event.",
    "",
    ...selected.map((name) => `• ${name}`),
    "",
    "Could you share your rates and availability?",
  ].join("\n");

  return (
    <section id="entertainment" aria-labelledby="entertainment-heading" className="bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-shell items-center gap-8 px-6 lg:grid-cols-2 lg:gap-14">
        <figure className="lg:order-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("entertainment/performances.webp")}
            alt="Four panels depicting Chendamelam drummers, a wedding band set, Kathakali and Oppana"
            width={1448}
            height={1086}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-[22px] border border-sand"
          />
          <figcaption className="mt-2.5 font-sans text-xs text-muted">Illustrations of the performances</figcaption>
        </figure>

        <div className="lg:order-1">
          <h2 id="entertainment-heading" className="display text-4xl md:text-5xl">Entertainment</h2>
          <p className="body-copy mt-4">Choose performances for your celebration. Ask for entertainment rates or include them with your catering quote.</p>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2" aria-label="Entertainment options">
            {entertainmentOptions.map(({ name, description }) => {
              const active = selected.includes(name);
              return (
                <li key={name} className="flex">
                  <button
                    type="button"
                    aria-pressed={active}
                    aria-label={name}
                    onClick={() => onToggle(name)}
                    className={cn(
                      "flex w-full items-start justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors",
                      active ? "border-saffron bg-[var(--saffron-soft)]" : "border-sand bg-cream hover:border-saffron"
                    )}
                  >
                    <span>
                      <span className="block font-display text-lg leading-snug text-espresso">{name}</span>
                      <span className="mt-1 block font-sans text-xs leading-relaxed text-muted">{description}</span>
                    </span>
                    <span aria-hidden className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full", active ? "bg-saffron text-espresso" : "bg-white text-saffron-2")}>
                      {active ? <Check size={15} /> : <Plus size={15} />}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {selected.length > 0 && (
              <Button href={waLink(rateRequest)} external variant="gold">
                <WhatsAppIcon size={17} /> Ask for entertainment rates
              </Button>
            )}
            <Button href="#menu" variant="outline">Continue to menu <ArrowDown size={15} aria-hidden /></Button>
          </div>
          <p className="mt-3 min-h-5 font-sans text-xs text-muted" role="status">
            {selected.length > 0 && `${selected.length} ${selected.length === 1 ? "performance" : "performances"} added to your event quote.`}
          </p>
        </div>
      </div>
    </section>
  );
}
