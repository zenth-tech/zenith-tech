import { CategoryCatalogSkeleton } from "@/components/category-catalog-skeleton";
import { Container } from "@/components/ui";

function PoleSectionSkeleton({
  directCount = 4,
  sousPoles = 1,
}: {
  directCount?: number;
  sousPoles?: number;
}) {
  return (
    <section className="animate-pulse">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/15 pb-4">
        <div className="space-y-2">
          <div className="h-3 w-28 rounded bg-ink/10" />
          <div className="h-8 w-56 max-w-full rounded bg-ink/10 sm:h-9" />
        </div>
        <div className="h-4 w-72 max-w-full rounded bg-ink/5" />
      </div>

      <div className="mt-8 space-y-10">
        {directCount > 0 && (
          <CategoryCatalogSkeleton variant="overlay" count={directCount} />
        )}

        {Array.from({ length: sousPoles }).map((_, index) => (
          <div key={index} className="space-y-4">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <div className="flex items-center gap-3">
                <div className="h-px w-8 bg-solar/40" />
                <div className="h-6 w-40 rounded bg-ink/10" />
              </div>
              <div className="h-4 w-52 max-w-full rounded bg-ink/5" />
            </div>
            <CategoryCatalogSkeleton variant="overlay" count={4} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Loading() {
  return (
    <>
      {/* Skeleton du PageHeader (catalogue) */}
      <header className="border-b border-ink/10 bg-white">
        <Container className="py-10 sm:py-14">
          <div className="animate-pulse space-y-5">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2">
              <div className="h-3 w-16 rounded bg-ink/10" />
              <div className="h-3 w-3 rounded bg-ink/10" />
              <div className="h-3 w-20 rounded bg-ink/10" />
            </div>
            {/* Titre */}
            <div className="h-10 w-2/3 max-w-xl rounded bg-ink/10 sm:h-12" />
            {/* Intro */}
            <div className="space-y-2">
              <div className="h-4 w-full max-w-2xl rounded bg-ink/5" />
              <div className="h-4 w-4/5 max-w-xl rounded bg-ink/5" />
            </div>
          </div>
        </Container>
      </header>

      {/* Skeletons des sections par pôle / métier */}
      <Container className="space-y-16 py-12 sm:py-16">
        <PoleSectionSkeleton directCount={4} sousPoles={1} />
        <PoleSectionSkeleton directCount={0} sousPoles={2} />
      </Container>
    </>
  );
}
