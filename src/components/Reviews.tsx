import { MapPin, MessageSquareQuote, PenLine, Quote, Star } from "lucide-react";
import { site, testimonials } from "../config/site";
import { Reveal, SectionHeading } from "./ui";

function Stars({
  count = 5,
  size = "size-5",
}: {
  count?: number;
  size?: string;
}) {
  return (
    <div className="flex items-center gap-1" dir="ltr">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${size} ${
            i < count
              ? "fill-amber-400 text-amber-400"
              : "fill-slate-200 text-slate-200"
          }`}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [featured, ...rest] = testimonials;

  const restGridCols =
    rest.length === 1
      ? "max-w-3xl grid-cols-1"
      : rest.length === 2
      ? "max-w-4xl sm:grid-cols-2"
      : "max-w-5xl sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="reviews" className="relative overflow-hidden bg-slate-50 py-24">
      <div className="bg-grid-light absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="آراء العملاء"
          icon={MessageSquareQuote}
          title="ثقة عملائنا"
          highlight="وسام على صدرنا"
          subtitle="تقييمات حقيقية موثقة من عملاء المركز على خرائط جوجل."
        />

        {/* بطاقة التقييم الرئيسية */}
        {featured && (
          <Reveal>
            <figure className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-slate-100 bg-white p-8 shadow-[0_24px_70px_-24px_rgba(2,32,71,0.28)] sm:p-11">
              <span className="absolute -top-4 left-8 flex size-14 rotate-6 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-lg shadow-amber-500/30">
                <Quote className="size-7 fill-white" />
              </span>

              <div className="flex flex-wrap items-center gap-4">
                <span className="flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-700 text-2xl font-black text-white shadow-lg shadow-sky-500/25">
                  {featured.initial}
                </span>
                <div>
                  <figcaption className="text-base font-black text-slate-900">
                    {featured.author}
                  </figcaption>
                  <span className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-slate-500">
                    <MapPin className="size-3.5 text-sky-600" />
                    {featured.source}
                  </span>
                </div>
                <div className="mr-auto flex flex-col items-end gap-1.5">
                  <Stars count={featured.rating} />
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-black text-amber-700">
                    تقييم 5.0 من 5
                  </span>
                </div>
              </div>

              <blockquote className="mt-7 border-r-4 border-amber-400 pr-5 text-lg font-bold leading-[2.1] text-slate-700 sm:text-xl">
                «{featured.text}»
              </blockquote>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
                <span className="text-sm font-bold text-slate-500">
                  {site.shortName} — {site.district}
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={site.location.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl border-2 border-slate-200 px-4 py-2.5 text-sm font-black text-slate-700 transition hover:border-sky-500 hover:bg-sky-50 hover:text-sky-700"
                  >
                    <MapPin className="size-4" />
                    شاهد جميع التقييمات على خرائط جوجل
                  </a>
                  <a
                    href={site.location.writeReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-xl bg-amber-50 px-4 py-2.5 text-sm font-black text-amber-800 transition hover:bg-amber-400 hover:text-[#0B1120]"
                  >
                    <PenLine className="size-4" />
                    أضف تقييمك
                  </a>
                </div>
              </div>
            </figure>
          </Reveal>
        )}

        {/* تقييمات موثقة إضافية — تتسع تلقائياً عند إضافة تقييمات في src/config/site.ts */}
        {rest.length > 0 && (
          <div className={`mx-auto mt-7 grid gap-6 ${restGridCols}`}>
            {rest.map((t, i) => (
              <Reveal key={t.id} delay={i * 100}>
                <figure className="flex h-full flex-col justify-between rounded-3xl border border-slate-100 bg-white p-6 shadow-lg shadow-slate-900/5 sm:flex-row sm:items-center sm:gap-6">
                  <div className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-lg font-black text-[#0B1120]">
                      {t.initial}
                    </span>
                    <div>
                      <blockquote className="text-base font-bold leading-relaxed text-slate-700">
                        «{t.text}»
                      </blockquote>
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-slate-500">
                        <figcaption className="text-slate-800">
                          {t.author}
                        </figcaption>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3 text-sky-600" />
                          {t.source}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 shrink-0 sm:mt-0">
                    <Stars count={t.rating} size="size-4" />
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
