"use client";

/**
 * MobileBottomBar.tsx — the Call / WhatsApp bar fixed to the bottom of the
 * screen on phones, so booking is always one tap away.
 * Phone and WhatsApp numbers come from src/lib/site.ts
 */

import { Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { mobileBookingMessage } from "@/lib/serviceBooking";
import { FaWhatsapp } from "react-icons/fa";
import { PHONE, whatsappLink } from "@/lib/site";

export default function MobileBottomBar() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Mobile quick booking"
      className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border-primary bg-white/95 backdrop-blur-md px-3 pt-2.5"
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-[1fr_1.4fr] gap-2.5">
        <a
          href={`tel:${PHONE.tel}`}
          className="flex items-center justify-center gap-2 rounded-full border border-border-primary bg-white py-3 text-[15px] font-semibold text-text-primary active:bg-slate-100"
        >
          <Phone size={17} className="text-accent-primary" />
          Call
        </a>
        <a
          href={whatsappLink(mobileBookingMessage(pathname))}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-whatsapp py-3 text-[15px] font-semibold text-white active:bg-whatsapp-strong"
        >
          <FaWhatsapp size={19} />
          Book on WhatsApp
        </a>
      </div>
    </nav>
  );
}
