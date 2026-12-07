import { Phone } from "lucide-react";
import { site, waLink, genericWaMessage } from "../config/site";
import { WhatsappIcon } from "./SocialIcons";

// ---------------------------------------------------------------------------
// الشريط السفلي الثابت للجوال + زر واتساب العائم لسطح المكتب
// ---------------------------------------------------------------------------
export default function FloatingActions() {
  return (
    <>
      {/* الشريط السفلي للهواتف */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0B1120]/95 px-4 pb-[max(0.8rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-10px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <a
            href={site.phones[0].tel}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-amber-500 to-amber-600 py-3.5 text-sm font-black text-[#0B1120] shadow-lg shadow-amber-500/25 transition active:scale-95"
          >
            <Phone className="size-4.5" />
            اتصال مباشر
          </a>
          <a
            href={waLink(genericWaMessage, 0)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 text-sm font-black text-white shadow-lg shadow-green-600/25 transition active:scale-95"
          >
            <WhatsappIcon className="size-4.5" />
            طلب صيانة واتساب
          </a>
        </div>
      </div>

      {/* زر واتساب العائم لسطح المكتب */}
      <a
        href={waLink(genericWaMessage, 0)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب"
        title={`تواصل عبر واتساب: ${site.phones[0].number}`}
        className="group fixed bottom-8 left-8 z-40 hidden items-center gap-3 lg:flex"
      >
        <span className="relative flex size-15 items-center justify-center">
          <span className="animate-ping-soft absolute inline-flex size-full rounded-full bg-green-500" />
          <span className="relative flex size-15 items-center justify-center rounded-full bg-green-600 text-white shadow-2xl shadow-green-600/40 transition duration-300 group-hover:scale-110 group-hover:bg-green-500">
            <WhatsappIcon className="size-7" />
          </span>
        </span>
      </a>
    </>
  );
}
