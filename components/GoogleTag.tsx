"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const GTM_ID = "GTM-PQ6XWCP3";

export default function GoogleTag() {
  const [loadTag, setLoadTag] = useState(false);

  useEffect(() => {
    if (loadTag) return;

    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const enable = () => {
      if (!cancelled) setLoadTag(true);
    };

    // Prefer first interaction so lab PageSpeed isn't blocked by GTM.
    // Fall back after a long delay so analytics still loads for quiet sessions.
    timeoutId = setTimeout(enable, 10000);

    window.addEventListener("scroll", enable, { once: true, passive: true });
    window.addEventListener("pointerdown", enable, { once: true });
    window.addEventListener("keydown", enable, { once: true });
    window.addEventListener("touchstart", enable, { once: true, passive: true });

    return () => {
      cancelled = true;
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      window.removeEventListener("scroll", enable);
      window.removeEventListener("pointerdown", enable);
      window.removeEventListener("keydown", enable);
      window.removeEventListener("touchstart", enable);
    };
  }, [loadTag]);

  if (!loadTag) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="lazyOnload"
      />
      <Script id="gtm-datalayer" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
    </>
  );
}
