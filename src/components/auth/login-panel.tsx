/**
 * Login right panel: orbit pattern with social icons + quote.
 * Used on the auth login page.
 */

import { HugeiconsIcon } from "@hugeicons/react"
import {
  Facebook01Icon,
  InstagramIcon,
  Linkedin01Icon,
  NewTwitterIcon,
} from "@hugeicons/core-free-icons"

export function LoginPanel() {
  return (
    <div className="relative hidden lg:flex flex-col justify-end overflow-hidden bg-primary h-full w-full rounded-none">
      {/* Orbit pattern - full circles + social icons (Hugeicons) with rotation */}
      <div className="absolute left-[55%] top-[0%] h-[90%] w-[90%] opacity-90">
        <svg
          className="absolute inset-0 h-full w-full opacity-40"
          viewBox="0 0 400 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <circle cx="200" cy="200" r="180" stroke="#e2e8e6" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="140" stroke="#e2e8e6" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="100" stroke="#e2e8e6" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="60" stroke="#e2e8e6" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="25" stroke="#e2e8e6" strokeWidth="1.5" />
        </svg>
        {/* Social icons on orbits */}
        <span
          className="absolute text-white/90 animate-orbit-icon-spin"
          style={{ left: "56.25%", top: "50%" }}
        >
          <HugeiconsIcon icon={InstagramIcon} strokeWidth={2} className="size-6 -translate-x-1/2 -translate-y-1/2" />
        </span>
        <span
          className="absolute text-white/90 animate-orbit-icon-spin"
          style={{ left: "65%", top: "50%", animationDelay: "-5s" }}
        >
          <HugeiconsIcon icon={Facebook01Icon} strokeWidth={2} className="size-6 -translate-x-1/2 -translate-y-1/2" />
        </span>
        <span
          className="absolute text-white/90 animate-orbit-icon-spin"
          style={{ left: "50%", top: "65%", animationDelay: "-10s" }}
        >
          <HugeiconsIcon icon={Linkedin01Icon} strokeWidth={2} className="size-6 -translate-x-1/2 -translate-y-1/2" />
        </span>
        <span
          className="absolute text-white/90 animate-orbit-icon-spin"
          style={{ left: "35%", top: "50%", animationDelay: "-15s" }}
        >
          <HugeiconsIcon icon={NewTwitterIcon} strokeWidth={2} className="size-6 -translate-x-1/2 -translate-y-1/2" />
        </span>
        <span
          className="absolute text-white/90 animate-orbit-icon-spin"
          style={{ left: "50%", top: "35%", animationDelay: "-2.5s" }}
        >
          <HugeiconsIcon icon={InstagramIcon} strokeWidth={2} className="size-5 -translate-x-1/2 -translate-y-1/2" />
        </span>
      </div>
      {/* Quote at bottom */}
      <div className="relative z-10 px-10 pb-12 pt-8">
        <blockquote className="text-white/95 text-sm leading-relaxed">
          I used Acme because I knew they could deliver what I needed…someone
          who had a robust portfolio and someone who specialized in producing
          massive, open online education courses.
        </blockquote>
        <cite className="text-white/80 mt-3 block text-xs not-italic">
          Georgianna, PhD
        </cite>
      </div>
    </div>
  )
}
