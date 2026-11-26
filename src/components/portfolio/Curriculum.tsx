import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Award } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface CurriculumItem {
  key: string;
  title: string;
  institution: string;
  period: string;
  inProgress?: boolean;
}

function List({
  icon: Icon,
  label,
  items,
  inProgressLabel,
}: {
  icon: typeof GraduationCap;
  label: string;
  items: CurriculumItem[];
  inProgressLabel: string;
}) {
  return (
    <div className="flex flex-col">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid size-8 shrink-0 place-items-center border border-white/10 bg-white/5">
          <Icon className="size-4 text-brand-pink" />
        </span>
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-neutral-300">
          {label}
        </span>
      </div>
      <ul className="space-y-6">
        {items.map((it, i) => (
          <motion.li
            key={it.key}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="border-l border-white/10 pl-5"
          >
            <h4 className="font-display text-base font-bold leading-snug text-neutral-100">
              {it.title}
            </h4>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-brand-pink">
              <span>{it.institution}</span>
              {it.inProgress ? (
                <span className="border border-brand-pink/30 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-brand-pink">
                  {inProgressLabel}
                </span>
              ) : null}
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
              {it.period}
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export function Curriculum() {
  const { t } = useI18n();

  const academic: CurriculumItem[] = [
    {
      key: "academic-0",
      title: t("cv.academic.0.title"),
      institution: t("cv.academic.0.institution"),
      period: t("cv.academic.0.period"),
      inProgress: true,
    },
  ];

  const experience: CurriculumItem[] = [
    {
      key: "experience-0",
      title: t("cv.experience.0.title"),
      institution: t("cv.experience.0.institution"),
      period: t("cv.experience.0.period"),
      inProgress: true,
    },
  ];

  const featuredCerts: CurriculumItem[] = [
    {
      key: "cert-0",
      title: t("cv.certs.0.title"),
      institution: t("cv.certs.0.institution"),
      period: t("cv.certs.0.period"),
    },
    {
      key: "cert-1",
      title: t("cv.certs.1.title"),
      institution: t("cv.certs.1.institution"),
      period: t("cv.certs.1.period"),
    },
    {
      key: "cert-2",
      title: t("cv.certs.2.title"),
      institution: t("cv.certs.2.institution"),
      period: t("cv.certs.2.period"),
    },
  ];

  return (
    <section id="curriculo" className="relative border-t border-white/5 bg-neutral-950/40 px-6 py-32">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-30" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl">
          <span className="mb-4 block font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-brand-pink">
            {t("cv.tag")}
          </span>
          <h2 className="font-display text-4xl font-black italic tracking-tight md:text-6xl">
            {t("cv.title")}
          </h2>
        </div>

        <div className="grid items-start gap-12 md:grid-cols-3">
          <List icon={GraduationCap} label={t("cv.section.academic")} items={academic} inProgressLabel={t("cv.inProgress")} />
          <List icon={Briefcase} label={t("cv.section.courses")} items={experience} inProgressLabel={t("cv.inProgress")} />
          <List icon={Award} label={t("cv.section.certs")} items={featuredCerts} inProgressLabel={t("cv.inProgress")} />
        </div>
      </div>
    </section>
  );
}