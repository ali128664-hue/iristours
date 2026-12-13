// Keep the service page and the mobile booking bar on the same draft.
export const SERVICE_BOOKING_MESSAGES = {
  "/services/wedding-cars": [
    "Hello Iris Tours! I would like a wedding car quotation.",
    "Wedding date:",
    "Event (Barat, Mehndi or Walima):",
    "Pickup location:",
    "Venue:",
    "Preferred vehicle:",
    "Number of cars:",
    "Rental duration:",
    "Decoration preference:",
    "Please confirm availability, total price and booking terms.",
  ].join("\n"),
  "/services/airport-transfer": [
    "Hello Iris Tours! I would like an airport transfer quote.",
    "Travel date and time:",
    "Flight number (if applicable):",
    "Pickup location or terminal:",
    "Drop-off address:",
    "Passengers and bags:",
    "Please confirm availability and total charges.",
  ].join("\n"),
  "/services/corporate-rentals": [
    "Hello Iris Tours! I would like a corporate car rental quote.",
    "Company:",
    "City and pickup location:",
    "Dates and schedule:",
    "Number of cars and passengers:",
    "Preferred vehicle type:",
    "Please send availability and a written quote.",
  ].join("\n"),
} as const;

export function mobileBookingMessage(path: string | null) {
  const key = path?.replace(/\/$/, "");
  if (key && Object.hasOwn(SERVICE_BOOKING_MESSAGES, key)) {
    return SERVICE_BOOKING_MESSAGES[key as keyof typeof SERVICE_BOOKING_MESSAGES];
  }
  return "Hi Iris Tours! I want to ask about car rental rates and availability.";
}
