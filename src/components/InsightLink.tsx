"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

const COVER_MS = 450; // matches the loader's slide-in transition so the page never flashes through

/** Link that brings the Ashish Lalwani loader back before navigating. The article page's Preloader hides it again. */
export default function InsightLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const router = useRouter();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    document.documentElement.removeAttribute("data-ready");
    setTimeout(() => router.push(href), COVER_MS);
  };

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
