import { CalendarClock, CheckCircle2, Settings } from "lucide-react";
import { services, waLink } from "../config/site";
import { WhatsappIcon } from "./SocialIcons";
import { Reveal, SectionHeading } from "./ui";

export default function Services({
  onSelectService,
}: {
  onSelectService: (serviceTitle: string) => void;
}) {
  return (
    <section id="services" className="relative bg-slate-50 py-24">
      <div className="bg-grid-light absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="خدماتنا الفعلية"
          icon={Settings}
          title="خدمات صيانة وتجديد"
          highlight="بمعايير هندسية"
          subtitle="خمس خدمات رئيسية ننفذها باحترافية كاملة — كل زر واتساب يفتح رسالة جاهزة ومخصصة تلقائياً لنوع الخدمة المطلوبة."
        />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal
              key={service.id}
              delay={(i % 3) * 100}
              className={
                i === services.length - 1 && services.length % 3 !== 0
                  ? "md:col-span-2 lg:col-span-1"
                  : ""
              }
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_10px_40px_-14px_rgba(2,32,71,0.14)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_60px_-16px_rgba(2,32,71,0.25)]">
                {/* صورة الخدمة */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/75 via-[#0B1120]/10 to-transparent" />
                  <span className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-xl bg-white/95 text-sky-600 shadow-lg backdrop-blur">
                    <service.icon className="size-6" />
                  </span>
                  {service.featured && (
                    <span className="absolute left-4 top-4 rounded-full bg-gradient-to-l from-amber-500 to-amber-600 px-3.5 py-1.5 text-[11px] font-black text-[#0B1120] shadow-lg">
                      الأكثر طلباً
                    </span>
                  )}
                  <span className="absolute bottom-4 right-4 h-1 w-14 rounded-full bg-gradient-to-l from-amber-400 to-amber-600" />
                </div>

                {/* محتوى البطاقة */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-black leading-snug text-slate-900">
                    {service.title}
                  </h3>
                  <ul className="mt-4 flex-1 space-y-2.5">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-500" />
                        <span className="text-sm font-semibold leading-relaxed text-slate-600">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* أزرار الطلب المخصصة لكل خدمة */}
                  <div className="mt-6 space-y-2.5">
                    <a
                      href={waLink(service.whatsappMessage, 0)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`إرسال رسالة واتساب مخصصة: ${service.waHint}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 text-sm font-black text-white shadow-md shadow-green-600/20 transition duration-300 hover:bg-green-500 hover:shadow-lg hover:shadow-green-600/30"
                    >
                      <WhatsappIcon className="size-4.5" />
                      اطلب هذه الخدمة عبر واتساب
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-black text-slate-700 transition hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700"
                    >
                      <CalendarClock className="size-3.5 text-sky-600" />
                      أو احجز موعداً مفصّلاً بالنموذج
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
