"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

import type { FaqChatProps } from "@/components/faq/FaqChat";
import { cssToken } from "@/lib/cssToken";

/** An empty card the size of the chat, shown until the chat code arrives. */
function Placeholder() {
  return (
    <div
      aria-hidden
      className="min-h-(--layout-faq-card-min) w-full rounded-(--layout-faq-card-radius) bg-(--layout-faq-card-bg)"
    />
  );
}

const FaqChat = dynamic(() => import("@/components/faq/FaqChat").then((m) => m.FaqChat), {
  ssr: false,
  loading: () => <Placeholder />,
});

/** Loads the chat only when the section is about a screen away, so none of its code is in the first load. */
export function FaqChatLoader(props: FaqChatProps) {
  const [near, setNear] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: cssToken("--layout-faq-load-margin") },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{near ? <FaqChat {...props} /> : <Placeholder />}</div>;
}
