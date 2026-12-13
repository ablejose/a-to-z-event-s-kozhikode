import { ArrowDown, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { waLink } from "@/config/site";
import { asset } from "@/lib/copy";
import { cn } from "@/lib/utils";
import RequestField, { type useRequests } from "@/components/RequestField";

export const entertainmentOptions = [
  { name: "Chendamelam", description: "A traditional Kerala chenda ensemble" },
  { name: "Band Set", description: "Live brass and percussion for the entrance" },
  { name: "Kathakali", description: "Kerala’s classical dance-drama" },
  { name: "Oppana", description: "The music and dance of a Malabar wedding" },
  { name: "Nasik Dhol", description: "Live dhol drumming for the wedding procession" },
  { name: "Party Poppers", description: "A burst of confetti for the couple’s entrance" },
];

type Props = {
  requests: ReturnType<typeof useRequests>;
  onSave: () => void;
  selected: readonly string[];
  onToggle: (name: string) => void;
};

export default function Entertainment({ selected, onToggle, requests, onSave }: Props) {
  const rateRequest = [
    "Hi A to Z Events, I'd like to ask about entertainment for my event.",
    "",
    ...selected.map((name) => `• ${name}`),
    "",
    "Could you share your rates and availability?",
  ].join("\n");

  return (
    <section id="entertainment" aria-labelledby="entertainment-heading" className="bg-white py-16 md:py-24">
      <div className="mx-auto grid max-w-shell items-center gap-8 px-6 lg:grid-cols-2 lg:gap-x-14">
        <header className="lg:col-span-2">
          <h2 id="entertainment-heading" className="display text-4xl md:text-5xl">Entertainment</h2>
          <p className="body-copy mt-4 max-w-2xl">Choose live performances and special effects for your celebration. Ask for rates separately or include them in your catering quote.</p>
        </header>
        <figure className="lg:order-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("entertainment/performance-gallery.webp")}
            alt="Top row: Chendamelam, a woman playing a Nasik dhol, and a wedding brass band. Bottom row: Kathakali and Oppana."
            width={1258}
            height={816}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-[22px] border border-sand"
          />
          <figcaption className="mt-2.5 font-sans text-xs text-muted">
            Nasik Dhol, top center · <a href="https://commons.wikimedia.org/wiki/File:Nashik_Dhol.jpg" className="underline underline-offset-2">Photo by Joshi Aaditya</a>
          </figcaption>
        </figure>

        <div className="lg:order-1">
          <ul className="grid gap-2.5 sm:grid-cols-2" aria-label="Entertainment options">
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

          <RequestField kind="entertainment" requests={requests} />
          <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap">
            <Button href="#menu" variant={selected.length ? "primary" : "outline"}
              onClick={selected.length ? onSave : undefined} className="w-full sm:w-auto">
              {selected.length ? "Save & continue to menu" : "Continue to menu"}
              <ArrowDown size={16} aria-hidden />
            </Button>
            {selected.length > 0 && (
              <Button href={waLink(rateRequest)} external variant="ghost" className="text-sm">
                <WhatsAppIcon size={17} /> Ask for entertainment rates
              </Button>
            )}
          </div>
          <p className="mt-3 min-h-5 font-sans text-xs text-muted" role="status">
            {selected.length > 0 && `${selected.length} entertainment ${selected.length === 1 ? "option" : "options"} added to your event quote.`}
          </p>
        </div>
      </div>
    </section>
  );
}
