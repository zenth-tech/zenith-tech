"use client";

import Link from "next/link";
import { useState } from "react";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { MenuQueryResult } from "@/lib/sanity/types";

export type MenuPole = NonNullable<MenuQueryResult>[number];

const isActiveHref = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

/* ------------------------------------------------------------------ Services */
/** Contenu du menu « Services » : chaque pôle, avec ses sous-pôles en liens en dessous. */
export function ServicesMenuContent({
  menu,
  pathname,
}: {
  menu?: MenuPole[];
  pathname: string;
}) {
  return (
    <ul className="grid w-250 grid-cols-3 gap-x-6 gap-y-4 p-3">
      {menu?.map((pole) => {
        const href = `/services/${pole.slug}`;
        const active = isActiveHref(pathname, href);
        return (
          <li key={pole.slug} className="min-w-0">
            <NavigationMenuLink
              render={
                <Link href={href} aria-current={active ? "page" : undefined} />
              }
              className={cn(
                "block rounded-md px-2 py-1.5 font-display text-sm font-semibold leading-snug text-ink transition-colors hover:bg-mist",
                active && "bg-mist",
              )}
            >
              {pole.title}
            </NavigationMenuLink>

            {pole.sousPoles.length > 0 && (
              <ul className="mt-1 space-y-0.5 border-l border-ink/10 pl-2">
                {pole.sousPoles.map((s, i) => {
                  const sHref = `/services/${s.slug}`;
                  const sActive = isActiveHref(pathname, sHref);
                  return (
                    <li key={`${s.slug ?? i}`}>
                      <NavigationMenuLink
                        render={
                          <Link
                            href={sHref}
                            aria-current={sActive ? "page" : undefined}
                          />
                        }
                        className={cn(
                          "block hover:rounded-lg px-2 py-0.5 font-poppins text-[13px] leading-snug text-steel duration-200 transition-colors hover:bg-mist hover:text-ink",
                          sActive && "bg-mist text-ink",
                        )}
                      >
                        {s.title}
                      </NavigationMenuLink>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/* ----------------------------------------------------------------- Catalogue */
/** Pôles qui ont un catalogue, avec uniquement les sous-pôles et catégories à afficher. */
export function cataloguePoles(menu?: MenuPole[]) {
  return (menu ?? [])
    .map((p) => ({
      ...p,
      categories: p.aCatalogue ? p.categories : [],
      sousPoles: p.sousPoles.filter(
        (s) => s.aCatalogue && s.categories.length > 0,
      ),
    }))
    .filter((p) => p.sousPoles.length > 0 || p.categories.length > 0);
}

/** Contenu du menu « Catalogue » : les pôles à gauche, les sous-pôles et catégories du pôle survolé à droite. */
export function CatalogueMenuContent({
  menu,
  pathname,
}: {
  menu?: MenuPole[];
  pathname: string;
}) {
  const poles = cataloguePoles(menu);
  const [active, setActive] = useState(0);
  const current = poles[active] ?? poles[0];
  if (!current) return null;

  const catLink = cn(
    "block rounded px-2 py-1 text-[13px] leading-snug text-steel transition-colors hover:bg-mist hover:text-ink",
  );

  return (
    <div className="grid w-250 grid-cols-[13rem_1fr] gap-0">
      <div className="border-r border-ink/10 p-2">
        <ul className="space-y-0.5">
          {poles.map((p, i) => {
            const href = `/produits/${p.slug}`;
            const activePole = i === active;
            return (
              <li key={p.slug}>
                <NavigationMenuLink
                  render={
                    <Link
                      href={href}
                      aria-current={
                        isActiveHref(pathname, href) ? "page" : undefined
                      }
                    />
                  }
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={cn(
                    "block rounded-md px-2.5 py-2 text-sm font-semibold leading-snug text-ink transition-colors hover:bg-mist",
                    activePole && "bg-mist",
                  )}
                >
                  {p.title}
                </NavigationMenuLink>
              </li>
            );
          })}
        </ul>
        <div className="mt-2 border-t border-ink/10 pt-2">
          <NavigationMenuLink
            render={<Link href="/produits" />}
            className="block rounded-md px-2.5 py-2 text-[13px] font-semibold text-ink underline-offset-4 transition-colors hover:bg-mist hover:underline"
          >
            Voir tout le catalogue
          </NavigationMenuLink>
        </div>
      </div>

      <div className="min-h-48 p-3">
        {current.sousPoles.length > 0 ? (
          <div className="grid grid-cols-3 gap-x-5 gap-y-4">
            {current.sousPoles.map((s) => (
              <div key={s.slug} className="min-w-0">
                <NavigationMenuLink
                  render={<Link href={`/produits/${s.slug}`} />}
                  className="block rounded px-2 py-1 font-display text-sm font-bold leading-snug text-ink transition-colors hover:bg-mist"
                >
                  {s.title}
                </NavigationMenuLink>
                <ul className="mt-0.5 space-y-0.5">
                  {s.categories.map((c) => (
                    <li key={c.slug}>
                      <NavigationMenuLink
                        render={<Link href={`/produits/${s.slug}/${c.slug}`} />}
                        className={catLink}
                      >
                        {c.title}
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <ul className="grid grid-cols-3 gap-x-5 gap-y-0.5">
            {current.categories.map((c) => (
              <li key={c.slug}>
                <NavigationMenuLink
                  render={<Link href={`/produits/${current.slug}/${c.slug}`} />}
                  className={catLink}
                >
                  {c.title}
                </NavigationMenuLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
