import { fromBusiness, type BusinessInput } from "@/events/from-business";
import { templateServices } from "@/config/template";
import active from "@/events/active.json";
export const event = fromBusiness(active as unknown as BusinessInput);
event.location.serviceAreas = ["All of Kerala"];
event.media.brandDir = "brand";
event.media.ogImage = "brand/share.jpg";
event.seo = {
  ...event.seo,
  description: "Based in Thiruthiyad, Kozhikode, A TO Z Events offers wedding catering, stage décor, bridal bouquets and live entertainment across Kerala.",
};
event.overrides = {
  ...event.overrides,
  aboutBody: "From our base in {area}, {city}, we plan weddings, receptions, housewarmings and inaugurations across Kerala. Our team coordinates the stage, flowers and live performances, then serves your guests fresh food from the buffet and live counters.",
  services: [
    ...templateServices,
    {
      id: "entertainment",
      title: "Entertainment",
      blurb: "Welcome your guests with a live band or a traditional Kerala performance.",
      bullets: ["Band Set, Chendamelam & Nasik Dhol", "Kathakali, Oppana & Party Poppers"],
      image: "entertainment/wedding-brass-band.webp",
    },
    {
      id: "wedding-flowers",
      title: "Wedding Bouquets & Flowers",
      blurb: "Choose flowers to match your wedding colours, from the bridal bouquet to the reception tables.",
      bullets: ["Hand-tied bridal bouquets", "Stage & table flowers"],
      image: "bridal-bouquet.webp",
    },
  ],
};
export default event;
