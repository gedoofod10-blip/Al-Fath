import { Award, MapPin, Phone, Star, Truck, Wrench } from "lucide-react";
import { heroStats, site, waLink, genericWaMessage } from "../config/site";
import { WhatsappIcon } from "./SocialIcons";
import { Reveal } from "./ui";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#0B1120]">
      {/* خلفية الشبكة والتوهجات */}
      <div className="bg-grid-dark absolute inset-0" />
      <div className="absolute -top-40 left-1/4 size-[480px] rounded-full bg-sky-500/15 blur-[130px]" />
      <div className="absolute bottom-0 right-0 size-[420px] rounded-full bg-amber-500/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 pt-28 sm:px-6 lg:px-8 lg:pt-36">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* المحتوى النصي */}
          <div className="text-center lg:text-right">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-[13px] font-bold text-amber-300 sm:text-sm">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                40 عاماً من الخبرة في الإسكندرية | صيانة وتجديد شامل | من الباب
                إلى الباب
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="mt-6 text-4xl font-black leading-[1.25] text-white sm:text-5xl lg:text-[3.4rem]">
                {site.shortName}
                <br />
                <span className="text-gold-gradient">
                  لصيانة وتجديد الأجهزة المنزلية
                </span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mx-auto mt-6 max-w-xl text-base leading-loose text-slate-300 sm:text-lg lg:mx-0">
                بقيادة {site.founder} — {site.experienceYears} عاماً من الخبرة
                الهندسية في صيانة وتجديد الغسالات والثلاجات والتكييفات وكافة
                الأجهزة المنزلية، بخدمة راقية من الباب إلى الباب في العجمي
                والبيطاش وكافة أحياء الإسكندرية.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
                <a
                  href="#booking"
                  className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-l from-amber-500 to-amber-600 px-8 py-4 text-base font-black text-[#0B1120] shadow-xl shadow-amber-500/25 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/40 sm:w-auto"
                >
                  <Wrench className="size-5 transition group-hover:rotate-12" />
                  اطلب خدمة صيانة الآن
                </a>
                <a
                  href={waLink(genericWaMessage, 0)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-green-600 px-8 py-4 text-base font-black text-white shadow-xl shadow-green-600/25 transition duration-300 hover:-translate-y-1 hover:bg-green-500 hover:shadow-2xl hover:shadow-green-600/40 sm:w-auto"
                >
                  <WhatsappIcon className="size-5" />
                  تواصل عبر واتساب
                </a>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                {site.phones.map((p) => (
                  <a
                    key={p.id}
                    href={p.tel}
                    title={`اتصال مباشر: ${p.number}`}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-slate-200 backdrop-blur transition hover:border-sky-400/50 hover:bg-sky-500/10 hover:text-sky-300"
                  >
                    <Phone className="size-4 text-sky-400" />
                    <span dir="ltr" className="tracking-wide">
                      {p.number}
                    </span>
                  </a>
                ))}
                <a
                  href="#map-location"
                  title="شاهد الموقع على خرائط جوجل"
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-slate-200 backdrop-blur transition hover:border-amber-400/50 hover:bg-amber-400/10 hover:text-amber-300"
                >
                  <MapPin className="size-4 text-amber-400" />
                  {site.district}
                </a>
              </div>
            </Reveal>
          </div>

          {/* الصورة الحقيقية للمهندس أشرف محروس (تُعرض في الواجهة الرئيسية فقط) */}
          <Reveal delay={200} className="relative">
            <div className="relative mx-auto w-fit">
              {/* توهج خلف الصورة */}
              <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-sky-500/25 via-transparent to-amber-500/25 blur-3xl" />
              {/* إطار زخرفي دوّار */}
              <div className="animate-spin-slow absolute -inset-3 rounded-t-[999px] rounded-b-[3rem] border-2 border-dashed border-amber-400/25" />

              <div className="relative w-[280px] overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] border-[3px] border-amber-400/80 bg-[#0F172A] shadow-2xl shadow-black/60 ring-1 ring-white/10 sm:w-[340px] lg:w-[380px]">
                <img
                  src={site.engineerPhoto}
                  alt={`الصورة الحقيقية لـ ${site.founder} — ${site.founderRole} في ${site.shortName}`}
                  className="aspect-[4/5] w-full object-cover object-top"
                  loading="eager"
                />
                {/* تدرج خفيف لاندماج فخم مع الخلفية الكحلية والشارة السفلية */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120]/85 via-transparent to-[#0B1120]/15" />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-amber-300/20" />
              </div>

              {/* شارة الخبرة */}
              <div className="absolute -bottom-5 left-1/2 w-max max-w-[92vw] -translate-x-1/2">
                <div className="flex items-center gap-3 rounded-2xl border border-white/40 bg-white/95 px-4 py-3 shadow-2xl shadow-black/35 backdrop-blur sm:px-5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-[#0B1120]">
                    <Award className="size-6" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-xs font-black text-slate-900 sm:text-sm">
                      {site.founderShort} — {site.experienceYears} عاماً من
                      الخبرة
                    </span>
                    <span className="block text-[11px] font-bold text-slate-500 sm:text-xs">
                      {site.founderRole}
                    </span>
                  </span>
                </div>
              </div>

              {/* شارة عائمة */}
              <div className="animate-floaty absolute -left-2 top-14 hidden sm:block lg:-left-8">
                <div className="flex items-center gap-2 rounded-full bg-sky-500 px-4 py-2.5 text-[13px] font-black text-white shadow-xl shadow-sky-500/30">
                  <Truck className="size-4" />
                  خدمة من الباب إلى الباب
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* شريط الإحصائيات */}
        <Reveal delay={150}>
          <div className="mt-20 grid grid-cols-2 gap-3 rounded-3xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur sm:p-6 lg:grid-cols-4 lg:gap-6">
            {heroStats.map((stat) => (
              <div
                key={stat.value}
                className="flex flex-col items-center gap-2 rounded-2xl px-3 py-4 text-center transition hover:bg-white/5"
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                  <stat.icon className="size-5" />
                </span>
                <span className="text-base font-black text-white sm:text-lg">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold text-slate-400 sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* شريط مناطق التغطية المتحرك */}
      <div
        className="relative mt-16 border-y border-amber-400/20 bg-gradient-to-l from-amber-500/10 via-amber-400/5 to-amber-500/10 py-4"
        dir="ltr"
      >
        <div className="flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {[...site.areas, site.areasNote].map((area) => (
                  <span
                    key={`${copy}-${area}`}
                    dir="rtl"
                    className="mx-6 flex items-center gap-2 whitespace-nowrap text-sm font-black text-amber-200/90 sm:text-base"
                  >
                    <MapPin className="size-4 text-amber-400" />
                    {area}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
