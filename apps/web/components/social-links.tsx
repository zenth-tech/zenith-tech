"use client";

import type { ReactNode } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type SocialLinksProps = {
  facebook?: string | null;
  instagram?: string | null;
  linkedin?: string | null;
  youtube?: string | null;
  tiktok?: string | null;
  className?: string;
  tone?: "dark" | "light";
};

type SocialItem = {
  key: keyof Pick<
    SocialLinksProps,
    "facebook" | "instagram" | "linkedin" | "youtube" | "tiktok"
  >;
  label: string;
  href?: string | null;
  icon: ReactNode;
};

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm4.25 4a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 1.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm4.88-2.44a1.13 1.13 0 1 1 0 2.25 1.13 1.13 0 0 1 0-2.25Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
      <path d="M6.94 8.5a1.56 1.56 0 1 1 0-3.12 1.56 1.56 0 0 1 0 3.12ZM5.6 9.9h2.68V19H5.6V9.9Zm4.36 0h2.57v1.24h.04c.36-.68 1.23-1.4 2.53-1.4 2.7 0 3.2 1.78 3.2 4.09V19h-2.68v-4.57c0-1.09-.02-2.49-1.52-2.49-1.52 0-1.75 1.19-1.75 2.41V19H9.96V9.9Z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.29 5 12 5 12 5s-6.29 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26.2 26.2 0 0 0 2 12c0 1.64.14 3.28.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.71 19 12 19 12 19s6.29 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77c.26-1.52.4-3.16.4-4.8 0-1.64-.14-3.28-.4-4.8ZM10.2 15.3V8.7l5.2 3.3-5.2 3.3Z" />
    </svg>
  );
}

function TiktokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
      <path d="M14.5 3h2.34c.2 1.3 1.02 2.46 2.16 3.13.7.42 1.52.66 2.38.7v2.42a7.2 7.2 0 0 1-4.16-1.32v6.57a5.75 5.75 0 1 1-5.75-5.75c.29 0 .58.02.86.07v2.5a3.2 3.2 0 1 0 2.17 3.03V3Z" />
    </svg>
  );
}

export function SocialLinks({
  facebook,
  instagram,
  linkedin,
  youtube,
  tiktok,
  className,
  tone = "light",
}: SocialLinksProps) {
  const items: SocialItem[] = [
    { key: "facebook", label: "Facebook", href: facebook, icon: <FacebookIcon /> },
    {
      key: "instagram",
      label: "Instagram",
      href: instagram,
      icon: <InstagramIcon />,
    },
    { key: "linkedin", label: "LinkedIn", href: linkedin, icon: <LinkedinIcon /> },
    { key: "youtube", label: "YouTube", href: youtube, icon: <YoutubeIcon /> },
    { key: "tiktok", label: "TikTok", href: tiktok, icon: <TiktokIcon /> },
  ];

  const visible = items.filter((item) => Boolean(item.href));
  if (visible.length === 0) return null;

  const linkClass =
    tone === "dark"
      ? "border-white/15 text-white/80 hover:border-solar hover:bg-solar hover:text-ink"
      : "border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-white";

  return (
    <TooltipProvider delay={150}>
      <ul className={cn("flex flex-wrap items-center gap-2", className)}>
        {visible.map((item) => (
          <li key={item.key}>
            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    href={item.href!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                  />
                }
                className={cn(
                  "grid size-10 place-items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-solar/60",
                  linkClass,
                )}
              >
                {item.icon}
              </TooltipTrigger>
              <TooltipContent side="top">{item.label}</TooltipContent>
            </Tooltip>
          </li>
        ))}
      </ul>
    </TooltipProvider>
  );
}
