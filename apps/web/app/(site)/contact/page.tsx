import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { getSettings } from "@/lib/data";
import { mailHref, oneTelHref, telHref, whatsappHref } from "@/lib/site";
import { ButtonLink, Container, PageHeader } from "@/components/ui";
import { SocialLinks } from "@/components/social-links";
import { QuoteButton } from "@/components/ui/quote-button";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez ZENITH TECH-SARL à Bamako par téléphone, WhatsApp ou email.",
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage() {
  const s = await getSettings();
  const tel = telHref(s);
  const wa = whatsappHref(s, "Bonjour, je souhaite un renseignement.");
  const mail = mailHref(s, "Demande de renseignement");
  const maps = s?.adresse
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.adresse}, ${s.ville ?? "Bamako"}`)}`
    : undefined;

  const hasSocials = Boolean(
    s?.facebook || s?.instagram || s?.linkedin || s?.youtube || s?.tiktok,
  );

  return (
    <>
      <PageHeader
        title="Contactez-nous"
        intro="Choisissez le canal qui vous convient : nous répondons rapidement."
        breadcrumb={[{ label: "Accueil", href: "/" }, { label: "Contact" }]}
      />
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel">
                Nos canaux
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
                Parlons de votre projet
              </h2>
            </div>

            <div className="grid gap-4">
              {wa && (
                <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
                  <div className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25D366]/10 text-[#128C7E]">
                      <MessageCircleIcon />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold text-ink">WhatsApp</h3>
                      <p className="mt-1 font-poppins text-sm leading-relaxed text-steel">
                        Le plus rapide pour envoyer une photo, un plan ou une
                        question simple.
                      </p>
                      <ButtonLink
                        href={wa}
                        external
                        className="mt-4 font-display !bg-[#25D366] !text-white hover:!bg-[#1ea855]"
                      >
                        Écrire sur WhatsApp
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              )}

              {tel && (
                <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
                  <div className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist text-ink">
                      <Phone className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold text-ink">Téléphone</h3>
                      {s?.horaires && (
                        <p className="mt-1 text-sm text-steel">{s.horaires}</p>
                      )}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {s?.telephone?.map((t) => (
                          <ButtonLink
                            key={t}
                            href={oneTelHref(t)}
                            variant="dark"
                            className="w-full sm:w-auto"
                          >
                            {t}
                          </ButtonLink>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {mail && (
                <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
                  <div className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist text-ink">
                      <Mail className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold text-ink">Email</h3>
                      <p className="mt-1 text-sm font-poppins leading-relaxed text-steel">
                        Idéal pour les appels d’offres et les demandes
                        détaillées.
                      </p>
                      <ButtonLink
                        href={mail}
                        variant="outline"
                        className="mt-4"
                      >
                        {s?.email}
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist text-ink">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel">
                    Localisation
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-ink">
                    Où nous trouver
                  </h2>
                  {s?.adresse && (
                    <p className="mt-3 text-base leading-relaxed text-ink">
                      {s.adresse}
                    </p>
                  )}
                  {s?.zoneCouverture && (
                    <p className="mt-2 font-popins text-sm text-steel">
                      Zone d’intervention : {s.zoneCouverture}
                    </p>
                  )}
                  {maps && (
                    <ButtonLink
                      href={maps}
                      external
                      variant="outline"
                      className="mt-5"
                    >
                      Ouvrir dans Google Maps
                    </ButtonLink>
                  )}
                </div>
              </div>
            </div>

            {hasSocials && (
              <div className="rounded-2xl border border-ink/10 bg-concrete/40 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel">
                  Réseaux sociaux
                </p>
                <h3 className="mt-2 text-xl font-bold text-ink">
                  Suivez ZENITH TECH-SARL
                </h3>
                <p className="mt-2 text-sm font-poppins leading-relaxed text-steel">
                  Retrouvez nos actualités, nos réalisations et nos conseils sur
                  nos réseaux sociaux.
                </p>
                <SocialLinks
                  facebook={s?.facebook}
                  instagram={s?.instagram}
                  linkedin={s?.linkedin}
                  youtube={s?.youtube}
                  tiktok={s?.tiktok}
                  className="mt-4"
                  tone="light"
                />
              </div>
            )}

            <div className="rounded-2xl border border-solar/40 bg-solar/10 p-6">
              <h3 className="text-lg font-bold text-ink">Demande de devis</h3>
              <p className="mt-2 font-poppins text-sm leading-relaxed text-steel">
                Pour un chiffrage précis, décrivez votre besoin dans notre
                formulaire et joignez une photo ou un plan si possible.
              </p>
              <div className="mt-4">
                <QuoteButton href="/devis">
                  Remplir une demande de devis
                </QuoteButton>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}

function MessageCircleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
      <path d="M12 3a9 9 0 0 0-7.8 13.4L3 21l4.8-1.2A9 9 0 1 0 12 3Zm0 2a7 7 0 0 1 5.9 10.8l-.3.5.7 2.7-2.8-.7-.5.3A7 7 0 1 1 12 5Z" />
    </svg>
  );
}
