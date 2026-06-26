"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

type PrefetchLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

export function PrefetchLink({
  href,
  className,
  children,
}: PrefetchLinkProps) {
  const router = useRouter();

  function prefetch() {
    router.prefetch(href);
  }

  return (
    <Link
      href={href}
      prefetch={false}
      onMouseEnter={prefetch}
      onFocus={prefetch}
      className={className}
    >
      {children}
    </Link>
  );
}
