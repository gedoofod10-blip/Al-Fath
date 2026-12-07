import { useEffect, useState } from "react";
import { Clock, MapPin, Menu, Phone, Wrench, X } from "lucide-react";
import { navLinks, site, waLink, genericWaMessage } from "../config/site";
import { WhatsappIcon } from "./SocialIcons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // منع تمرير الصفحة عند فتح قائمة الجوال
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-[#0B1120]/92 shadow-lg shadow-black/30 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[72px] items-center justify-between">
            {/* الشعار */}
            <a href="#home" className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-[#0B1120] shadow-lg shadow-amber-500/25">
                <Wrench className="size-6" strokeWidth={2.5} />
              </span>
              <span className="leading-tight">
                <span className="block text-lg font-black text-white">
                  {site.shortName}
                </span>
                <span className="block text-[11px] font-semibold text-slate-400">
                  صيانة وتجديد الأجهزة المنزلية
                </span>
              </span>
            </a>

            {/* روابط سطح المكتب */}
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-bold text-slate-300 transition hover:bg-white/5 hover:text-amber-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* أزرار الإجراء */}
            <div className="hidden items-center gap-3 lg:flex">
              <a
                href={site.phones[0].tel}
                className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-bold text-white transition hover:border-amber-400/50 hover:text-amber-300"
              >
                <Phone className="size-4" />
                <span dir="ltr">{site.phones[0].number}</span>
              </a>
              <a
                href="#booking"
                className="rounded-full bg-gradient-to-l from-amber-500 to-amber-600 px-5 py-2.5 text-sm font-black text-[#0B1120] shadow-lg shadow-amber-500/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-amber-500/30"
              >
                اطلب صيانة الآن
              </a>
            </div>

            {/* زر قائمة الجوال */}
            <button
              onClick={() => setOpen(true)}
              aria-label="فتح القائمة"
              className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 text-white transition hover:bg-white/10 lg:hidden"
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>
      </header>

      {/* قائمة الجوال المنزلقة */}
      <div
        className={`fixed inset-0 z-[70] lg:hidden ${
          open ? "" : "pointer-events-none"
        }`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-400 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          className={`absolute right-0 top-0 flex h-full w-[320px] max-w-[86vw] flex-col border-l border-white/10 bg-[#0F172A] shadow-2xl transition-transform duration-500 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-[#0B1120]">
                <Wrench className="size-5" strokeWidth={2.5} />
              </span>
              <span className="text-lg font-black text-white">
                {site.shortName}
              </span>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="إغلاق القائمة"
              className="flex size-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 text-slate-300 transition hover:bg-white/10"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-1 overflow-y-auto p-4">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-bold text-slate-200 transition hover:bg-white/5 hover:text-amber-300"
              >
                {link.label}
                <span className="text-xs font-bold text-slate-600">
                  0{i + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-auto space-y-2.5 border-t border-white/10 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <Clock className="size-4 text-amber-400" />
              {site.hours.days} | {site.hours.time}
            </div>
            <a
              href={site.phones[0].tel}
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-amber-500 to-amber-600 py-3.5 text-sm font-black text-[#0B1120]"
            >
              <Phone className="size-4" />
              اتصال: <span dir="ltr">{site.phones[0].number}</span>
            </a>
            <a
              href={site.phones[1].tel}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-3 text-xs font-black text-slate-200"
            >
              <Phone className="size-3.5 text-sky-400" />
              رقم إضافي: <span dir="ltr">{site.phones[1].number}</span>
            </a>
            <a
              href={waLink(genericWaMessage, 0)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 text-sm font-black text-white"
            >
              <WhatsappIcon className="size-4.5" />
              تواصل عبر واتساب
            </a>
            <a
              href={site.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-amber-400/25 py-2.5 text-xs font-bold text-amber-300"
            >
              <MapPin className="size-3.5" />
              موقع المركز على خرائط جوجل
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
