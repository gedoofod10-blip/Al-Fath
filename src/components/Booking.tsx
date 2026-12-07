import { useEffect, useState, type FormEvent } from "react";
import {
  CalendarClock,
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  Eye,
  FileEdit,
  MapPin,
  Phone,
  ShieldCheck,
  Smartphone,
  Tag,
  User,
} from "lucide-react";
import {
  bookingAreaOptions,
  bookingServiceOptions,
  bookingTimeOptions,
  buildBookingMessage,
  getServiceByTitle,
  site,
  waLink,
} from "../config/site";
import { WhatsappIcon } from "./SocialIcons";
import { Reveal, SectionHeading } from "./ui";

const labelCls =
  "mb-1.5 flex items-center gap-1.5 text-sm font-black text-slate-700";
const iconCls = "size-4 text-sky-600";

function SelectWrap({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {children}
      <ChevronDown className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
    </div>
  );
}

export default function Booking({
  selectedService,
}: {
  selectedService: string;
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    brand: "",
    description: "",
    area: "",
    time: "",
  });
  const [phoneIndex, setPhoneIndex] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  // مزامنة نوع الخدمة تلقائياً عند اختيارها من قسم الخدمات
  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
      setSubmittedUrl(null);
    }
  }, [selectedService]);

  const set =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      if (submittedUrl) setSubmittedUrl(null);
    };

  const activeService = getServiceByTitle(form.service);
  const liveMessage = buildBookingMessage(form);
  const targetPhone = site.phones[phoneIndex] ?? site.phones[0];

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
    } catch {
      // تجاهل في حال عدم دعم الحافظة
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = waLink(liveMessage, phoneIndex);
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="booking" className="relative overflow-hidden bg-white py-24">
      <div className="bg-grid-light absolute inset-0 opacity-60" />
      <div className="absolute -right-40 top-0 size-[420px] rounded-full bg-amber-100/60 blur-[120px]" />
      <div className="absolute -left-40 bottom-0 size-[420px] rounded-full bg-sky-100/70 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="احجز موعدك"
          icon={CalendarClock}
          title="نموذج طلب الصيانة"
          highlight="والتجديد"
          subtitle="اختر نوع الخدمة واملأ البيانات — تُجهَّز رسالة واتساب مخصصة تلقائياً حسب جهازك وتُرسل مباشرةً للمركز."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* بطاقة معلومات الحجز */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col rounded-3xl bg-[#0B1120] p-7 shadow-2xl shadow-slate-900/20 sm:p-8">
              <h3 className="flex items-center gap-2.5 text-xl font-black text-white">
                <span className="flex size-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400">
                  <Clock className="size-5" />
                </span>
                مواعيد العمل
              </h3>
              <div className="mt-5 space-y-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-black text-amber-300">
                    {site.hours.days}
                  </p>
                  <p className="mt-1 text-2xl font-black text-white" dir="ltr">
                    9:00 AM – 9:00 PM
                  </p>
                  <p className="mt-1 text-xs font-bold text-slate-400">
                    {site.hours.time}
                  </p>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-red-400/20 bg-red-500/10 p-4">
                  <span className="text-sm font-black text-red-300">الجمعة</span>
                  <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-black text-red-300">
                    مغلق
                  </span>
                </div>
              </div>

              <h3 className="mt-8 flex items-center gap-2.5 text-xl font-black text-white">
                <span className="flex size-10 items-center justify-center rounded-xl bg-sky-400/15 text-sky-400">
                  <Phone className="size-5" />
                </span>
                أو اتصل بنا مباشرة
              </h3>
              <div className="mt-5 space-y-3">
                {site.phones.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/5 p-3.5 transition hover:border-amber-400/40 hover:bg-white/10"
                  >
                    <a href={p.tel} className="min-w-0 flex-1">
                      <span className="block text-[11px] font-bold text-slate-400">
                        {p.label} · {p.badge}
                      </span>
                      <span
                        className="mt-0.5 block text-lg font-black tracking-wide text-white"
                        dir="ltr"
                      >
                        {p.number}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText(p.id, p.number)}
                      aria-label={`نسخ الرقم ${p.number}`}
                      title="نسخ الرقم"
                      className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-amber-400/50 hover:text-amber-300"
                    >
                      {copiedId === p.id ? (
                        <Check className="size-4 text-emerald-400" />
                      ) : (
                        <Copy className="size-4" />
                      )}
                    </button>
                  </div>
                ))}
              </div>

              <a
                href={site.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-xs font-bold text-slate-300 transition hover:border-amber-400/40 hover:text-amber-300"
              >
                <span className="flex items-center gap-2">
                  <MapPin className="size-4 shrink-0 text-amber-400" />
                  <span>{site.address}</span>
                </span>
                <ExternalLink className="size-3.5 shrink-0 opacity-70" />
              </a>

              <div className="mt-auto pt-7">
                <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-emerald-400" />
                  <p className="text-sm font-bold leading-relaxed text-emerald-200">
                    بعد إرسال الطلب سيتواصل معك المركز في أقرب وقت لتأكيد الموعد
                    المناسب لك.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* نموذج الحجز */}
          <Reveal delay={120} className="lg:col-span-3">
            <form
              onSubmit={onSubmit}
              className="flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-[0_24px_70px_-20px_rgba(2,32,71,0.25)] sm:p-9"
            >
              {activeService && (
                <div className="mb-5 flex items-center gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-black text-emerald-800 sm:text-sm">
                  <activeService.icon className="size-5 shrink-0 text-emerald-600" />
                  <span>
                    تم تخصيص نموذج ورسالة الواتساب لـ:{" "}
                    <span className="text-emerald-950">
                      {activeService.shortTitle}
                    </span>
                  </span>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="bk-name" className={labelCls}>
                    <User className={iconCls} /> الاسم الكامل
                  </label>
                  <input
                    id="bk-name"
                    required
                    value={form.name}
                    onChange={set("name")}
                    placeholder="مثال: أحمد محمد"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="bk-phone" className={labelCls}>
                    <Smartphone className={iconCls} /> رقم الهاتف
                  </label>
                  <input
                    id="bk-phone"
                    required
                    dir="ltr"
                    inputMode="tel"
                    pattern="01[0-9]{9}"
                    title="أدخل رقم موبايل مصري صحيح مكون من 11 رقماً يبدأ بـ 01"
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder="01xxxxxxxxx"
                    className="field-input text-right"
                  />
                </div>

                <div>
                  <label htmlFor="bk-service" className={labelCls}>
                    <FileEdit className={iconCls} /> نوع الخدمة / الجهاز
                  </label>
                  <SelectWrap>
                    <select
                      id="bk-service"
                      required
                      value={form.service}
                      onChange={set("service")}
                      className="field-input"
                    >
                      <option value="" disabled>
                        اختر نوع الخدمة…
                      </option>
                      {bookingServiceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </SelectWrap>
                </div>

                <div>
                  <label htmlFor="bk-brand" className={labelCls}>
                    <Tag className={iconCls} /> الماركة
                  </label>
                  <input
                    id="bk-brand"
                    value={form.brand}
                    onChange={set("brand")}
                    placeholder="مثال: زانوسي، إل جي، سامسونج، توشيبا…"
                    className="field-input"
                  />
                </div>

                <div>
                  <label htmlFor="bk-area" className={labelCls}>
                    <MapPin className={iconCls} /> المنطقة بالإسكندرية
                  </label>
                  <SelectWrap>
                    <select
                      id="bk-area"
                      required
                      value={form.area}
                      onChange={set("area")}
                      className="field-input"
                    >
                      <option value="" disabled>
                        اختر منطقتك…
                      </option>
                      {bookingAreaOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </SelectWrap>
                </div>

                <div>
                  <label htmlFor="bk-time" className={labelCls}>
                    <CalendarClock className={iconCls} /> الموعد المناسب
                  </label>
                  <SelectWrap>
                    <select
                      id="bk-time"
                      required
                      value={form.time}
                      onChange={set("time")}
                      className="field-input"
                    >
                      <option value="" disabled>
                        السبت – الخميس | 9 ص – 9 م
                      </option>
                      {bookingTimeOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </SelectWrap>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="bk-desc" className={labelCls}>
                    <FileEdit className={iconCls} /> وصف العطل أو التجديد المطلوب
                  </label>
                  <textarea
                    id="bk-desc"
                    required
                    rows={4}
                    value={form.description}
                    onChange={set("description")}
                    placeholder={
                      activeService?.bookingPlaceholder ??
                      "اشرح لنا حالة الجهاز أو العطل ببساطة… مثال: الغسالة لا تعصر والموتور صوته عالي"
                    }
                    className="field-input resize-none"
                  />
                </div>
              </div>

              {/* اختيار رقم الواتساب + زر معاينة الرسالة المخصصة */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-black text-slate-600">
                    إرسال إلى واتساب:
                  </span>
                  {site.phones.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPhoneIndex(idx)}
                      className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-black transition ${
                        phoneIndex === idx
                          ? "bg-green-600 text-white shadow-sm"
                          : "border border-slate-200 bg-white text-slate-600 hover:border-green-400"
                      }`}
                    >
                      <span dir="ltr">{p.number}</span>
                      {idx === 0 ? " (أساسي)" : " (إضافي)"}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setShowPreview((v) => !v)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-black text-sky-700 transition hover:text-sky-900"
                >
                  <Eye className="size-3.5" />
                  {showPreview ? "إخفاء معاينة الرسالة" : "معاينة رسالة واتساب"}
                </button>
              </div>

              {showPreview && (
                <div className="mt-3 rounded-2xl border border-emerald-200 bg-[#e7ffdb]/60 p-4 text-xs font-semibold leading-relaxed text-slate-800 whitespace-pre-wrap">
                  {liveMessage}
                </div>
              )}

              <button
                type="submit"
                className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-green-600 py-4 text-lg font-black text-white shadow-xl shadow-green-600/25 transition duration-300 hover:-translate-y-0.5 hover:bg-green-500 hover:shadow-2xl hover:shadow-green-600/35"
              >
                <WhatsappIcon className="size-5.5" />
                إرسال الطلب عبر واتساب
              </button>

              {submittedUrl && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-xs font-bold text-green-900">
                  <span>
                    تم تجهيز رسالتك! إذا لم يفتح واتساب تلقائياً اضغط الزر:
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-1.5 font-black text-white hover:bg-green-500"
                    >
                      <ExternalLink className="size-3.5" />
                      فتح واتساب الآن
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText("wa-msg", liveMessage)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-green-300 bg-white px-3 py-1.5 font-black text-green-800 hover:bg-green-100"
                    >
                      {copiedId === "wa-msg" ? (
                        <>
                          <Check className="size-3.5" /> تم النسخ
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" /> نسخ النص
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <p className="mt-4 text-center text-xs font-semibold leading-relaxed text-slate-500">
                بالضغط على «إرسال الطلب» سيُفتح واتساب برسالة منظمة ومخصصة لنوع
                الخدمة على الرقم{" "}
                <span dir="ltr" className="font-black text-slate-700">
                  {targetPhone.number}
                </span>{" "}
                — وسيتواصل معك المركز لتأكيد الموعد.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
