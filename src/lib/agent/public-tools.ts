import { SITE_URL } from "@/lib/site";

const services = [
  { name: "Car rental fleet", url: `${SITE_URL}/fleet` },
  { name: "Airport transfers", url: `${SITE_URL}/services/airport-transfer` },
  { name: "Wedding cars", url: `${SITE_URL}/services/wedding-cars` },
  { name: "Corporate rentals", url: `${SITE_URL}/services/corporate-rentals` },
  { name: "Tours", url: `${SITE_URL}/tours` },
];

const inputSchema = { type: "object", properties: {}, additionalProperties: false } as const;
const annotations = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };
export const publicTools = [
  {
    name: "list_iris_tours_services",
    description: "Read public Iris Tours service and fleet links. Does not check availability or make a booking.",
    inputSchema, annotations,
  },
  {
    name: "get_iris_tours_contact_page",
    description: "Read the official contact page link. Does not send messages or make bookings.",
    inputSchema, annotations,
  },
] as const;

export function runPublicTool(name: string, input: unknown = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input) || Object.keys(input).length) {
    throw new Error("This tool takes no arguments.");
  }
  const data = name === publicTools[0].name
    ? { services, availability: "Confirm directly with Iris Tours." }
    : name === publicTools[1].name
      ? { url: `${SITE_URL}/contact`, note: "Contact Iris Tours for quotes and availability." }
      : null;
  if (!data) throw new Error("Unknown tool.");
  return { content: [{ type: "text" as const, text: JSON.stringify(data) }] };
}
