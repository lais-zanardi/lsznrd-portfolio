import { motion } from "framer-motion";
import { Award, ChevronDown, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useI18n, type Lang } from "@/lib/i18n";

interface CertificationItem {
  id: string;
  name: Record<Lang, string>;
  type: "micro" | "intermediate";
  institution: string;
  competencies: Record<Lang, string[]>;
}

const typeLabels: Record<CertificationItem["type"], Record<Lang, string>> = {
  micro: {
    pt: "Microcertificação",
    en: "Micro-certification",
  },
  intermediate: {
    pt: "Certificação intermediária",
    en: "Intermediate certification",
  },
};

const certificationsData: CertificationItem[] = [
  {
    id: "fe-basico",
    name: {
      pt: "Frontend Básico",
      en: "Basic Frontend",
    },
    type: "micro",
    institution: "Fatec São José dos Campos",
    competencies: {
      pt: [
        "Especificar os requisitos, projetar e documentar soluções de software baseadas no conhecimento apropriado de teorias, modelos e técnicas, observando as necessidades dos projetos.",
        "Modelar e implantar processos de negócio, propor soluções de TI a fim de aumentar a competitividade das organizações.",
        "Desenvolver soluções de software empregando conceitos e técnicas de Design Digital e Visual.",
        "Empregar as melhores práticas da Arquitetura da Informação no desenvolvimento de softwares para Dispositivos Móveis, Web e Desktop.",
        "Analisar e corrigir scripts maliciosos, Cross-Site-Scripting buscando um padrão de segurança recomendado no desenvolvimento das aplicações.",
        "Construir páginas web utilizando linguagem de marcação de acordo com a necessidade do segmento ou projeto buscando recursos que sejam adaptados aos mais diversos dispositivos.",
      ],
      en: [
        "Specify requirements, design, and document software solutions grounded in appropriate theories, models, and techniques, observing project needs.",
        "Model and implement business processes and propose IT solutions to increase organizational competitiveness.",
        "Develop software solutions applying Digital and Visual Design concepts and techniques.",
        "Apply Information Architecture best practices in software development for Mobile, Web, and Desktop devices.",
        "Analyze and fix malicious scripts and Cross-Site Scripting (XSS), following recommended security standards in application development.",
        "Build web pages using markup languages tailored to project needs with responsive resources across different devices.",
      ],
    },
  },
  {
    id: "dev-frontend",
    name: {
      pt: "Desenvolvedor Frontend",
      en: "Frontend Developer",
    },
    type: "intermediate",
    institution: "Fatec São José dos Campos",
    competencies: {
      pt: [
        "Desenvolver projetos de Banco de Dados utilizando diferentes abordagens de modelagem e implementação a fim de garantir a qualidade dos dados.",
        "Utilizar adequadamente as técnicas de armazenamento e tratamento de dados estruturados, visando qualidade, manutenção e segurança.",
        "Utilizar adequadamente os princípios de armazenamento e tratamento de dados a fim de suportar a recuperação de dados utilizados em aplicações.",
        "Distinguir e empregar as diversas metodologias e conceitos de desenvolvimento de software nos projetos para atender as necessidades e resolver problemas, aplicando conceitos de lógica de programação.",
        "Especificar os requisitos, projetar e documentar soluções de software baseadas no conhecimento apropriado de teorias, modelos e técnicas, observando as necessidades dos projetos.",
        "Modelar e implantar processos de negócio, propor soluções de TI a fim de aumentar a competitividade das organizações.",
        "Aplicar linguagens de programação backend e raciocínio lógico adequados para resolução de situações problema e ou desenvolvimento de projetos diversos.",
        "Desenvolver softwares baseados em metodologias e técnicas de programação que visam a segurança das aplicações e do usuário.",
        "Dimensionar e estruturar os recursos necessários para implantação de um site/e-commerce entre outros projetos.",
      ],
      en: [
        "Design database projects using different modeling and implementation approaches to ensure data quality.",
        "Properly apply structured data storage and processing techniques focusing on quality, maintainability, and security.",
        "Apply data storage and handling principles to support reliable data retrieval in applications.",
        "Distinguish and apply software development methodologies and programming logic to meet project needs and solve problems.",
        "Specify requirements, design, and document software solutions grounded in appropriate theories, models, and techniques.",
        "Model and implement business processes and propose IT solutions to increase organizational competitiveness.",
        "Apply backend programming languages and logical reasoning to solve problems and build diverse projects.",
        "Develop software using methodologies and programming techniques focused on application and user security.",
        "Plan and structure the resources required to deploy websites, e-commerce platforms, and other web projects.",
      ],
    },
  },
  {
    id: "dp-basico",
    name: {
      pt: "Design Patterns Básico",
      en: "Basic Design Patterns",
    },
    type: "micro",
    institution: "Fatec São José dos Campos",
    competencies: {
      pt: [
        "Utilizar linguagens de programação orientada a objetos e raciocínio lógico adequados para resolução de situações problema e ou desenvolvimento de projetos diversos.",
        "Empregar linguagens de Programação Orientada a Objetos e utilizar Padrões de Projetos no desenvolvimento de aplicações.",
        "Empregar estruturas de dados adequadas para o desenvolvimento de software para atender a diversidade de projetos e plataformas.",
      ],
      en: [
        "Use object-oriented programming languages and logical reasoning to solve problems and develop diverse projects.",
        "Apply Object-Oriented Programming languages and Design Patterns in application development.",
        "Use appropriate data structures in software development to address diverse projects and platforms.",
      ],
    },
  },
  {
    id: "dev-backend",
    name: {
      pt: "Desenvolvedor Backend",
      en: "Backend Developer",
    },
    type: "intermediate",
    institution: "Fatec São José dos Campos",
    competencies: {
      pt: [
        "Desenvolver projetos de Banco de Dados utilizando diferentes abordagens de modelagem e implementação a fim de garantir a qualidade dos dados.",
        "Utilizar adequadamente as técnicas de armazenamento e tratamento de dados não-estruturados, visando qualidade, manutenção e segurança.",
        "Utilizar adequadamente os princípios de armazenamento e tratamento de dados a fim de suportar a recuperação de dados utilizados em aplicações.",
        "Aplicar linguagens de programação backend e raciocínio lógico adequados para resolução de situações problema e ou desenvolvimento de projetos diversos.",
        "Aplicar técnicas de Search Engine Optimization, conjunto de estratégias e métodos para melhorar o posicionamento de páginas da Internet nos mecanismos de buscas.",
        "Implantar sistemas nas diversas infraestruturas de Redes de Computadores, buscando a melhor performance.",
        "Gerenciar projetos de sistemas de informação quanto aos objetivos, custos, recursos, escopo, riscos e prazos.",
        "Empreender, exercer a liderança, identificar oportunidades de mudanças e projetar soluções inovadoras baseadas em tecnologias da informação nas organizações.",
        "Empregar fundamentos de Sistemas Operacionais no desenvolvimento de software.",
        "Planejar a melhor estratégia para documentação e versionamento dos softwares, aplicando as melhores práticas do mercado para garantir a integração e entrega contínuas de software.",
      ],
      en: [
        "Design database projects using different modeling and implementation approaches to ensure data quality.",
        "Properly apply unstructured data storage and processing techniques focusing on quality, maintainability, and security.",
        "Apply data storage and handling principles to support reliable data retrieval in applications.",
        "Apply backend programming languages and logical reasoning to solve problems and build diverse projects.",
        "Apply Search Engine Optimization (SEO) strategies and methods to improve web page rankings in search engines.",
        "Deploy systems across computer network infrastructures aiming for optimal performance.",
        "Manage information systems projects regarding goals, costs, resources, scope, risks, and schedules.",
        "Exercise leadership and entrepreneurship to identify change opportunities and design innovative IT-based solutions.",
        "Apply Operating Systems fundamentals in software development.",
        "Plan software documentation and versioning strategies using industry best practices for continuous integration and delivery (CI/CD).",
      ],
    },
  },
  {
    id: "ux-basico",
    name: {
      pt: "UX Básico",
      en: "Basic UX",
    },
    type: "micro",
    institution: "Fatec São José dos Campos",
    competencies: {
      pt: [
        "Aplicar métricas de usabilidade, elaborar avaliações Heurísticas e Inspeção Semiótica.",
        "Implementar sistemas interativos utilizando os métodos e técnicas da Interação Humano Computador para Desktop, Web, Tablet, Smartphone e para Internet das Coisas (IoT).",
        "Empregar conceitos de Experiência do Usuário (UX) e Experiência do Consumidor (CX) para elaboração de perfil do usuário/consumidor, personas, jornada do usuário/consumidor e pontos de contato.",
      ],
      en: [
        "Apply usability metrics and conduct Heuristic Evaluations and Semiotic Inspections.",
        "Implement interactive systems using Human-Computer Interaction methods and techniques for Desktop, Web, Tablet, Smartphone, and IoT.",
        "Apply User Experience (UX) and Customer Experience (CX) concepts to build user profiles, personas, user journeys, and touchpoints.",
      ],
    },
  },
];

const VISIBLE_BULLETS = 3;

export function Certifications() {
  const { t, lang } = useI18n();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="certificados"
      className="relative border-t border-white/5 bg-neutral-950/40 px-6 py-32"
    >
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-30" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 max-w-3xl">
          <span className="mb-4 block font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-brand-pink">
            {t("certs.tag")}
          </span>
          <h2 className="font-display text-4xl font-black italic tracking-tight md:text-6xl">
            {t("certs.title")}
          </h2>
        </div>

        <div className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificationsData.map((c, i) => {
            const isExpanded = !!expandedIds[c.id];
            const isIntermediate = c.type === "intermediate";
            const competencies = c.competencies[lang];
            const hasMore = competencies.length > VISIBLE_BULLETS;

            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group relative flex min-h-[460px] flex-col justify-between overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-6 transition-all hover:border-brand-pink/40"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-brand-red/10 blur-2xl transition-opacity group-hover:opacity-100" />

                <div>
                  <div className="relative flex items-center justify-between gap-4">
                    <span className="grid size-10 shrink-0 place-items-center border border-brand-pink/40 bg-black/40 text-brand-pink">
                      <Award className="size-5" />
                    </span>
                    <span
                      className={`border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] ${
                        isIntermediate
                          ? "border-brand-red/40 bg-brand-red/10 text-brand-red"
                          : "border-brand-pink/30 bg-brand-pink/10 text-brand-pink"
                      }`}
                    >
                      {typeLabels[c.type][lang]}
                    </span>
                  </div>

                  <h3 className="relative mt-5 font-display text-xl font-bold leading-snug text-neutral-100">
                    {c.name[lang]}
                  </h3>
                  <div className="relative mt-1 font-mono text-xs text-neutral-400">
                    {c.institution}
                  </div>

                  <div className="relative mt-5 border-t border-white/5 pt-4">
                    <div className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                      {t("certs.competencies")} ({competencies.length})
                    </div>

                    <ul className="space-y-2.5">
                      {(isExpanded ? competencies : competencies.slice(0, VISIBLE_BULLETS)).map(
                        (comp, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs leading-relaxed text-neutral-300"
                          >
                            <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-brand-pink" />
                            <span>{comp}</span>
                          </li>
                        ),
                      )}
                    </ul>
                  </div>
                </div>

                {hasMore ? (
                  <button
                    type="button"
                    onClick={() => toggleExpand(c.id)}
                    className="relative mt-5 flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-brand-pink transition-colors hover:text-brand-red"
                  >
                    <span>
                      {isExpanded
                        ? t("certs.seeLess")
                        : `${t("certs.seeMore")} (+${competencies.length - VISIBLE_BULLETS})`}
                    </span>
                    <ChevronDown
                      className={`size-3.5 transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <div className="mt-5 h-4" aria-hidden="true" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}