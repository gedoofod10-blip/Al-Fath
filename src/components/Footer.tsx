import { useState } from "react";
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  PhoneCall,
  Share2,
  Wrench,
} from "lucide-react";
import {
  activeSocialMedia,
  genericWaMessage,
  navLinks,
  site,
  waLink,
} from "../config/site";
import {
  PlatformIcon,
  WhatsappIcon,
  YoutubeIcon,
  platformStyles,
} from "./SocialIcons";
import { Reveal, SectionHeading } from "./ui";

export default function Footer() {
  const year = new Date().getFullYear();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2200);
    } catch {
      // تجاهل في حال عدم دعم الحافظة
    }
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#0B1120] pt-24">
      <div className="bg-grid-dark absolute inset-0" />
      <div className="absolute -top-32 right-1/4 size-[400px] rounded-full bg-sky-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          label="تواصل معنا"
          icon={PhoneCall}
          title="نسعد بخدمتك"
          highlight="في أي وقت"
          subtitle="زرنا في مقر المركز بالعجمي البيطاش، أو تواصل معنا هاتفياً وعبر واتساب وقنواتنا الرسمية — وسنصلك من الباب إلى الباب."
        />

        {/* بطاقات المعلومات الثلاث */}
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition hover:border-amber-400/40">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-400">
                <MapPin className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-black text-white">عنوان المركز</h3>
              <p className="mt-2 flex-1 text-sm font-semibold leading-loose text-slate-300">
                {site.address}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href={site.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-400/10 py-3 text-xs font-black text-amber-300 transition hover:bg-amber-400 hover:text-[#0B1120] sm:text-sm"
                >
                  <MapPin className="size-4" />
                  خرائط جوجل
                </a>
                <a
                  href={site.location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 py-3 text-xs font-black text-[#0B1120] transition hover:bg-amber-400 sm:text-sm"
                >
                  <Navigation className="size-4" />
                  الاتجاهات
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition hover:border-sky-400/40">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-sky-400/15 text-sky-400">
                <Clock className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-black text-white">مواعيد العمل</h3>
              <div className="mt-2 flex-1 space-y-2.5">
                <p className="text-sm font-bold text-slate-200">
                  {site.hours.days}
                  <span className="mx-2 text-slate-600">|</span>
                  {site.hours.time}
                </p>
                <p className="inline-flex rounded-full bg-red-500/15 px-3 py-1 text-xs font-black text-red-300">
                  {site.hours.friday}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-bold leading-relaxed text-slate-300">
                <MapPin className="size-4 shrink-0 text-sky-400" />
                نخدم: {site.areas.join("، ")} {site.areasNote}
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition hover:border-red-400/40">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-red-500/15 text-red-400">
                <YoutubeIcon className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-black text-white">
                قناة المركز الرسمية
              </h3>
              <p className="mt-2 flex-1 text-sm font-semibold leading-loose text-slate-300">
                تابع أعمال الصيانة والتجديد الفعلية على قناة «
                {site.links.youtubeChannelName}» الرسمية على يوتيوب.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href={site.links.youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-red-600 py-3 text-xs font-black text-white transition hover:bg-red-500 sm:text-sm"
                >
                  <YoutubeIcon className="size-4" />
                  زيارة القناة
                </a>
                <a
                  href={site.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-red-400/30 bg-red-500/10 py-3 text-xs font-black text-red-300 transition hover:bg-red-500 hover:text-white sm:text-sm"
                >
                  <ExternalLink className="size-3.5" />
                  شاهد الفيديو
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* أزرار الاتصال والواتساب للرقمين مع زر النسخ */}
        <Reveal delay={120}>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {site.phones.map((p, i) => (
              <div
                key={p.id}
                className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur sm:flex-row sm:items-center"
              >
                <div className="flex items-center justify-between gap-3 sm:w-48 sm:shrink-0">
                  <div>
                    <span className="block text-xs font-bold text-slate-400">
                      {p.label}
                    </span>
                    <a
                      href={p.tel}
                      className="text-xl font-black tracking-wide text-white transition hover:text-amber-300"
                      dir="ltr"
                    >
                      {p.number}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(`ft-${p.id}`, p.number)}
                    aria-label={`نسخ الرقم ${p.number}`}
                    title="نسخ الرقم"
                    className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-amber-400/50 hover:text-amber-300"
                  >
                    {copiedId === `ft-${p.id}` ? (
                      <Check className="size-4 text-emerald-400" />
                    ) : (
                      <Copy className="size-4" />
                    )}
                  </button>
                </div>
                <div className="grid flex-1 grid-cols-2 gap-3">
                  <a
                    href={p.tel}
                    className={`flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-black transition hover:-translate-y-0.5 ${
                      i === 0
                        ? "bg-gradient-to-l from-amber-500 to-amber-600 text-[#0B1120] shadow-lg shadow-amber-500/20"
                        : "border border-amber-400/30 bg-amber-400/10 text-amber-300 hover:bg-amber-400 hover:text-[#0B1120]"
                    }`}
                  >
                    <Phone className="size-4" />
                    اتصال مباشر
                  </a>
                  <a
                    href={waLink(genericWaMessage, i)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-black transition hover:-translate-y-0.5 ${
                      i === 0
                        ? "bg-green-600 text-white shadow-lg shadow-green-600/20 hover:bg-green-500"
                        : "border border-green-500/30 bg-green-500/10 text-green-400 hover:bg-green-600 hover:text-white"
                    }`}
                  >
                    <WhatsappIcon className="size-4" />
                    واتساب
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* خريطة جوجل التفاعلية الحقيقية لموقع المركز */}
        <Reveal delay={160}>
          <div
            id="map-location"
            className="mt-8 scroll-mt-24 overflow-hidden rounded-3xl border border-white/10 bg-[#0F172A] shadow-2xl shadow-black/40"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <h3 className="text-sm font-black text-white sm:text-base">
                    موقع {site.shortName} على خرائط جوجل
                  </h3>
                  <p className="text-xs font-semibold text-slate-400">
                    {site.address}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyText("address", site.address)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-black text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
                >
                  {copiedId === "address" ? (
                    <>
                      <Check className="size-3.5 text-emerald-400" /> تم نسخ
                      العنوان
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" /> نسخ العنوان
                    </>
                  )}
                </button>
                <a
                  href={site.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2 text-xs font-black text-amber-300 transition hover:bg-amber-400 hover:text-[#0B1120]"
                >
                  <ExternalLink className="size-3.5" />
                  ملف المركز على جوجل
                </a>
                <a
                  href={site.location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-l from-amber-500 to-amber-600 px-4 py-2 text-xs font-black text-[#0B1120] transition hover:from-amber-400 hover:to-amber-500"
                >
                  <Navigation className="size-3.5" />
                  بدء الاتجاهات (GPS)
                </a>
              </div>
            </div>

            <div className="relative h-[300px] w-full bg-slate-900 sm:h-[360px]">
              <iframe
                title={`خريطة موقع ${site.name} — العجمي البيطاش بالإسكندرية`}
                src={site.location.embedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>

        {/* شريط روابط السوشال ميديا ومنصات التواصل المخصصة للنشاط */}
        <Reveal delay={200}>
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                  <Share2 className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-base font-black text-white">
                    حسابات التواصل والروابط الرسمية للنشاط
                  </h3>
                  <p className="text-xs font-semibold text-slate-400">
                    جميع الروابط أدناه موثّقة وتعمل مباشرةً لحسابات {site.shortName}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {activeSocialMedia.map((item) => {
                const st = platformStyles[item.platform];
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-slate-200 transition duration-300 hover:-translate-y-0.5 ${st.hover}`}
                  >
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl transition group-hover:scale-105 ${st.badge}`}
                    >
                      <PlatformIcon platform={item.platform} className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1 leading-tight">
                      <span className="block truncate text-xs font-black text-white">
                        {item.name}
                      </span>
                      <span
                        className="mt-0.5 block truncate text-[11px] font-semibold text-slate-400"
                        dir={
                          item.subtitle.startsWith("@") ||
                          /^[0-9+\s]+$/.test(item.subtitle)
                            ? "ltr"
                            : "rtl"
                        }
                      >
                        {item.subtitle}
                      </span>
                    </span>
                    <ExternalLink className="size-3.5 shrink-0 opacity-40 transition group-hover:opacity-100" />
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      {/* التذييل السفلي */}
      <div className="relative mt-16 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 pb-28 pt-10 sm:px-6 lg:px-8 lg:pb-10">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-[#0B1120]">
                <Wrench className="size-6" strokeWidth={2.5} />
              </span>
              <div>
                <p className="text-lg font-black text-white">{site.shortName}</p>
                <p className="text-xs font-bold text-slate-500">
                  {site.tagline}
                </p>
              </div>
            </div>

            <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-bold text-slate-400 transition hover:text-amber-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {activeSocialMedia.map((item) => {
                const st = platformStyles[item.platform];
                return (
                  <a
                    key={`icon-${item.id}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    title={`${item.name} (${item.subtitle})`}
                    className={`flex size-10 items-center justify-center rounded-xl border border-white/10 text-slate-300 transition ${st.hover}`}
                  >
                    <PlatformIcon platform={item.platform} className="size-4.5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-10 border-t border-white/5 pt-6 text-center">
            <p className="text-sm font-bold text-slate-400">
              {site.name} — بقيادة {site.founder}
            </p>
            <p className="mt-2 text-xs font-semibold text-slate-600">
              جميع الحقوق محفوظة © {year} | {site.district} — محافظة الإسكندرية
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
