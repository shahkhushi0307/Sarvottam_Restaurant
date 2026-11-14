"use client";

import data from "@/lib/data";
import { useLang } from "./LanguageProvider";
import { MapPin, Phone, WhatsApp } from "./Icons";

const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${data.business.name}, ${data.location.full}`
)}`;

export default function MobileBar() {
  const { t } = useLang();

  return (
    <nav className="mobile-bar" aria-label={t.bottomBar.label}>
      <a className="mobile-bar__btn" href={`tel:${data.contact.phone.e164}`}>
        <Phone size={19} />
        <span>{t.bottomBar.call}</span>
      </a>
      <a
        className="mobile-bar__btn mobile-bar__btn--wa"
        href={`https://wa.me/${data.contact.whatsapp.number}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsApp size={19} />
        <span>{t.bottomBar.whatsapp}</span>
      </a>
      <a
        className="mobile-bar__btn"
        href={directionsHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MapPin size={19} />
        <span>{t.bottomBar.directions}</span>
      </a>
    </nav>
  );
}
