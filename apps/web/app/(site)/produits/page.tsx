import type { Metadata } from "next";
import Link from "next/link";
import { Boxes } from "lucide-react";
import { getCatalogueQuery, getSettings } from "@/lib/data";
import { Container, PageHeader } from "@/components/ui";
import { CtaBand } from "@/components/cta-band";
import { CategoryCatalog } from "@/components/category-catalog";
import { ScrollReveal } from "@/components/scroll-reveal";

export const metadata: Metadata = {
  title: "Catalogue des produits",
  description:
    "Caméras, contrôle d’accès, onduleurs, panneaux solaires : les produits que nous installons. Demandez votre devis.",
  alternates: {
    canonical: "/produits",
  },
};

export default async function CataloguePage() {
  const [catalogue, settings] = await Promise.all([
    getCatalogueQuery(),
    getSettings(),
  ]);

  const visiblePoles = catalogue.filter(
    (pole) =>
      pole.categories.length > 0 ||
      pole.sousPoles.some((sousPole) => sousPole.categories.length > 0),
  );

  return (
    <>
      <PageHeader
        title="Catalogue des produits"
        intro="Choisissez vos produits, ajoutez-les à votre demande et recevez un devis détaillé."
        breadcrumb={[{ label: "Accueil", href: "/" }, { label: "Catalogue" }]}
      />
      <ScrollReveal revealItems>
        <Container className="space-y-16 py-12 sm:py-16">
          {visiblePoles.length === 0 ? (
            <div
              data-scroll-reveal-item
              className="mx-auto flex max-w-2xl flex-col items-center rounded-2xl border border-dashed border-ink/20 bg-white px-6 py-14 text-center shadow-sm"
            >
              <span className="grid size-16 place-items-center rounded-full bg-mist text-steel">
                <Boxes aria-hidden="true" size={32} strokeWidth={1.5} />
              </span>
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-steel">
                Catalogue en cours de mise à jour
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink">
                Aucune catégorie disponible pour le moment
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-steel sm:text-base">
                Nos catégories de produits seront bientôt disponibles. En
                attendant, décrivez-nous votre besoin et nous vous orienterons
                vers la solution adaptée.
              </p>
              <Link
                href="/devis"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-solar px-6 font-semibold text-ink transition-colors hover:bg-[#f7b55c]"
              >
                Demander un devis
              </Link>
            </div>
          ) : (
            visiblePoles.map((pole) => {
            const hasDirectCategories = pole.categories.length > 0;
            const hasSousPoles = pole.sousPoles.length > 0;
            if (!hasDirectCategories && !hasSousPoles) return null;

            return (
              <section key={pole.slug ?? pole.title} className="scroll-mt-24">
                <div
                  data-scroll-reveal-item
                  className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-4"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel">
                      Pôle d’activité
                    </p>
                    <h2 className="mt-1 text-2xl font-bold text-ink sm:text-3xl">
                      {pole.slug ? (
                        <Link
                          href={`/produits/${pole.slug}`}
                          className="underline-offset-4 hover:underline"
                        >
                          {pole.title}
                        </Link>
                      ) : (
                        pole.title
                      )}
                    </h2>
                  </div>
                  {pole.accroche && (
                    <p className="max-w-2xl text-sm leading-relaxed text-steel sm:text-base">
                      {pole.accroche}
                    </p>
                  )}
                </div>

                <div className="mt-8 space-y-10">
                  {hasDirectCategories && pole.slug && (
                    <CategoryCatalog
                      metierSlug={pole.slug}
                      categories={pole.categories}
                      variant="overlay"
                    />
                  )}

                  {pole.sousPoles.map((sousPole) => {
                    if (!sousPole.slug || sousPole.categories.length === 0) {
                      return null;
                    }

                    return (
                      <div key={sousPole.slug} className="space-y-4">
                        <div
                          data-scroll-reveal-item
                          className="flex flex-wrap items-baseline gap-x-4 gap-y-1"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className="h-px w-8 bg-solar"
                            />
                            <h3 className="text-lg font-bold text-ink sm:text-xl">
                              <Link
                                href={`/produits/${sousPole.slug}`}
                                className="underline-offset-4 hover:underline"
                              >
                                {sousPole.title}
                              </Link>
                            </h3>
                          </div>
                          {sousPole.accroche && (
                            <p className="text-sm font-poppins text-steel">
                              {sousPole.accroche}
                            </p>
                          )}
                        </div>

                        <CategoryCatalog
                          metierSlug={sousPole.slug}
                          categories={sousPole.categories}
                          variant="overlay"
                          titileClassName="text-sm sm:text-xl"
                        />
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })
          )}
        </Container>
      </ScrollReveal>
      <CtaBand
        settings={settings}
        title="Vous ne trouvez pas un produit ?"
        text="Nous pouvons le fournir ou proposer une alternative. Décrivez-nous votre besoin."
      />
    </>
  );
}
