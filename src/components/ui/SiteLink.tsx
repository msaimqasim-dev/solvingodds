"use client";

import { forwardRef, type AnchorHTMLAttributes } from "react";
import { BOOKING_URL } from "../../data/homepageContent";
import Link from "next/link";
import { scrollToAnchor, scrollToPageTop } from "../../utils/smoothScroll";

type SiteLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

// Keep real link URLs and native modified-click behavior while sharing smooth anchors.
export const SiteLink = forwardRef<HTMLAnchorElement, SiteLinkProps>(
  function SiteLink({ href, onClick, children, ...props }, ref) {
    if (href.startsWith("//") || (!href.startsWith("/") && !href.startsWith("#"))) {
      return (
        <a
          ref={ref}
          href={href}
          onClick={onClick}
          {...props}
          target={href === BOOKING_URL ? "_blank" : props.target}
          rel={href === BOOKING_URL ? "noopener noreferrer" : props.rel}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        ref={ref}
        href={href}
        scroll={false}
        {...props}
        onClick={(event) => {
          onClick?.(event);
          if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          )
            return;
          const destination = new URL(href, window.location.href);
          if (
            destination.pathname === window.location.pathname &&
            destination.search === window.location.search
          ) {
            if (destination.hash) scrollToAnchor(destination.hash, event);
            else {
              event.preventDefault();
              scrollToPageTop();
            }
          }
        }}
      >
        {children}
      </Link>
    );
  },
);
