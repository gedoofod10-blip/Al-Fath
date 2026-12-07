import { BadgeCheck } from "lucide-react";
import { whyUs, workSteps } from "../config/site";
import { Reveal, SectionHeading } from "./ui";

export default function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden bg-[#0B1120] py-24">
      <div className="bg-grid-dark absolute inset-0" />
      <div className="absolute -left-32 top-1/3 size-[400px] rounded-full bg-sky-500/10 blur-[120px]" />
      <div className="absolute -right-32 bottom-0 size-[400px] rounded-full bg-amber-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          label="لماذا نحن؟"
          icon={BadgeCheck}
          title="لماذا يثق أهالي الإسكندرية"
          highlight="بمركز الفتح؟"
          subtitle="أربعة عقود من العمل الهندسي الصادق صنعت سمعة يشهد بها كل من تعامل معنا."
        />

        {/* بطاقات الثقة */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div className="group h-full rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-7 backdrop-blur transition duration-500 hover:-translate-y-2 hover:border-amber-400/40">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-[#0B1120] shadow-lg shadow-amber-500/25 transition duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <item.icon className="size-7" />
                </span>
                <h3 className="mt-5 text-lg font-black leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-medium leading-relaxed text-slate-400">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* خطوات العمل */}
        <div className="mt-24">
          <Reveal>
            <h3 className="text-center text-2xl font-black text-white sm:text-3xl">
              خطوات العمل <span className="text-gold-gradient">ببساطة</span>
            </h3>
          </Reveal>

          <div className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {/* الخط الواصل */}
            <div className="absolute right-[12%] left-[12%] top-8 hidden border-t-2 border-dashed border-sky-400/25 lg:block" />

            {workSteps.map((step, i) => (
              <Reveal key={step.title} delay={i * 120}>
                <div className="relative text-center">
                  <div className="relative mx-auto w-fit">
                    <span className="relative z-10 flex size-16 items-center justify-center rounded-2xl border-2 border-sky-400/40 bg-[#0F172A] text-sky-400 shadow-lg shadow-sky-500/10">
                      <step.icon className="size-7" />
                    </span>
                    <span className="absolute -left-2.5 -top-2.5 z-20 flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-xs font-black text-[#0B1120] shadow-lg">
                      {i + 1}
                    </span>
                  </div>
                  <h4 className="mt-5 text-base font-black text-white sm:text-lg">
                    {step.title}
                  </h4>
                  <p className="mx-auto mt-2 max-w-[240px] text-sm font-medium leading-relaxed text-slate-400">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
