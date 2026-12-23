"use client";

import { useEffect, useState } from "react";

export default function MobileCta() {
  const [contactsVisible, setContactsVisible] = useState(false);

  useEffect(() => {
    const contacts = document.getElementById("contacts");
    if (!contacts) return;

    const observer = new IntersectionObserver(([entry]) => {
      setContactsVisible(entry.isIntersecting);
    });
    observer.observe(contacts);
    return () => observer.disconnect();
  }, []);

  return (
    <a className={`mobileCta${contactsVisible ? " mobileCtaHidden" : ""}`}
      href="#contact-methods" aria-hidden={contactsVisible} tabIndex={contactsVisible ? -1 : undefined}>
      Написать мастеру <span aria-hidden="true">↗</span>
    </a>
  );
}
