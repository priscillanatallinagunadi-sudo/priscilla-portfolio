"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { ChevronDown } from "lucide-react";

interface BlurTextProps {
  text: string;
  delay?: number;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  className?: string;
  style?: React.CSSProperties;
}

const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 50,
  animateBy = "words",
  direction = "top",
  className = "",
  style,
}) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const segments = useMemo(() => {
    return animateBy === "words" ? text.split(" ") : text.split("");
  }, [text, animateBy]);

  return (
    <p ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {segments.map((segment, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            filter: inView ? "blur(0px)" : "blur(10px)",
            opacity: inView ? 1 : 0,
            transform: inView
              ? "translateY(0)"
              : `translateY(${direction === "top" ? "-20px" : "20px"})`,
            transition: `all 0.5s ease-out ${i * delay}ms`,
          }}
        >
          {segment}
          {animateBy === "words" && i < segments.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
};

interface Award {
  title: string;
  issuer: string;
  date: string;
  school?: string;
  essayTitle?: string;
  description?: string;
}

interface Project {
  role: string;
  organization: string;
  type: string;
  period: string;
  location: string;
  title?: string;
  description: string;
  highlights?: string[];
}

const projects: Project[] = [
  {
    role: "Mentee",
    organization: "Lumiere Research Scholar Program",
    type: "Part-time",
    period: "Jul 2026 - Dec 2026 · 6 mos",
    location: "Remote",
    title: "Mapping the Gaps in Indonesia's Mangrove Soil Carbon",
    description:
      "A literature-based study of how Indonesian mangroves store carbon. It compares carbon-stock data across 12 mangrove sites from 25+ peer-reviewed studies and identifies where soil-carbon measurements are missing, so future research and conservation planning can focus on those aspects.",
    highlights: [
      "Researching how Indonesian mangroves store carbon.",
      "Reviewed 25+ peer-reviewed studies and compared carbon-stock data across 12 mangrove sites, identifying gaps in soil-carbon coverage.",
      "Drafting a research paper and presenting findings.",
    ],
  },
  {
    role: "Lead Developer & Designer",
    organization: "PETA AIR",
    type: "Self-employed",
    period: "Jun 2026 - Dec 2026 · 7 mos",
    location: "Remote",
    title: "PETA AIR",
    description:
      'PETA AIR ("water map" in Indonesian) is an AI-driven mapping app that gives vulnerable communities real-time water safety and flood information. It integrates rainfall and river-level data into flood-risk alerts, so residents can see where water is unsafe or rising before it reaches them.',
    highlights: [
      "Built an AI-driven mapping app giving vulnerable communities real-time water safety and flood data.",
      "Integrated rainfall and river-level data into flood-risk alerts.",
    ],
  },
  {
    role: "Mentee",
    organization: "FXB Climate Advocates",
    type: "Apprenticeship",
    period: "2026 – 2026",
    location: "Hybrid",
    description:
      "Collaborate with 5+ environmental justice professionals on an ongoing climate project, contributing research and drafting for its community-facing report.",
  },
];

const awards: Award[] = [
  {
    title: "Gold",
    issuer: "American Mathematics Olympiad",
    date: "Nov 2026",
    school: "Sinarmas World Academy",
  },
  {
    title: "OSN Science Province Level",
    issuer: "Pusat Prestasi Nasional (Puspresnas)",
    date: "Jun 2026",
    school: "IPEKA BSD Christian School",
  },
  {
    title: "Best Pre-Conference Video",
    issuer: "PSTDMUN",
    date: "2026",
    school: "Sinarmas World Academy",
  },
  {
    title: "Gold",
    issuer: "Philippines Int'l Math & Science Olympiad",
    date: "2026",
    school: "IPEKA BSD Christian School",
  },
  {
    title: "Gold",
    issuer: "Singapore Maths Challenge",
    date: "2026",
    school: "Sinarmas World Academy",
  },
  {
    title: "Gold",
    issuer: "Int'l Science Olympiad Challenge",
    date: "2026",
    school: "IPEKA BSD Christian School",
  },
  {
    title: "High Honors",
    issuer: "Lumiere Essay Contest",
    date: "2026",
    school: "IPEKA BSD Christian School",
    essayTitle: "Why Medicine Must Move Beyond Animal Testing",
    description:
      "An essay arguing that animal testing has become a liability to human health. It traces the 1937 Elixir Sulfanilamide tragedy that led to the 1938 mandate for animal data, then shows through cases like TGN1412 and Vioxx why animal results fail to predict human outcomes. It argues for organoids, organ-on-a-chip systems, and AI modeling as replacements, citing the 2022 FDA Modernization Act 2.0 as proof the shift is already underway.",
  },
  {
    title: "Honorable Mention",
    issuer: "Immerse Education Essay",
    date: "2026",
    school: "IPEKA BSD Christian School",
    essayTitle:
      "Did shifting continents drive the evolution of human intelligence?",
    description:
      "An essay arguing that geological upheaval in East Africa created an unstable climate that favored cognitive flexibility over fixed instincts. The evidence includes the near-tripling of brain size over three million years, the brain's high energy cost, early Oldowan tools, and the extinction of the specialist Paranthropus while the adaptable Homo survived.",
  },
  {
    title: "Honorable Mention",
    issuer: "Horizon Academic Essay Prize",
    date: "2026",
    school: "IPEKA BSD Christian School",
    essayTitle:
      "A Biological Bill of Rights: Regulating the Age of Bio-Hacking",
    description:
      "An essay on the ethics of bio-hacking, analyzed through four lenses: Utilitarianism, Deontology, Foucault's Panopticon, and Conflict Theory. It uses cases from Jesse Gelsinger to He Jiankui's gene-edited twins, and from backyard CRISPR to Neuralink, to argue that bio-hacking threatens safety, mental privacy, and equality. It proposes an \"Asilomar 2.0\" built on three rules: ban germline editing, adopt neuro-rights, and make proven enhancements publicly funded.",
  },
  {
    title: "Perfect Scorer",
    issuer: "Hong Kong Int'l Science Olympiad",
    date: "2026",
    school: "IPEKA BSD Christian School",
  },
  {
    title: "Silver",
    issuer: "Copernicus Physics & Astronomy",
    date: "2026",
    school: "IPEKA BSD Christian School",
  },
  {
    title: "Silver",
    issuer: "Asian Science & Mathematics Olympiad, Science",
    date: "2026",
    school: "IPEKA BSD Christian School",
  },
  {
    title: "Silver",
    issuer: "Copernicus Natural Science",
    date: "2026",
    school: "IPEKA BSD Christian School",
  },
  {
    title: "OSN Science City Level",
    issuer: "Puspresnas",
    date: "Jun 2025",
    school: "IPEKA BSD Christian School",
  },
  {
    title: "Distinction",
    issuer: "John Locke Global Essay",
    date: "2025",
    school: "IPEKA BSD Christian School",
    essayTitle:
      "Growing Up, Growing Old: Boredom and Contentment Across a Lifetime",
    description:
      "Shortlisted, Distinction, John Locke Global Essay Prize (2025). An essay on how boredom changes across a lifetime. It draws on anthropology, psychology, and linguistics, including Yasmine Musharbash's study of the Warlpiri community, Carstensen's Socioemotional Selectivity Theory, and how \"boredom\" differs in Indonesian, French, and German. It argues that boredom does grow with age, but at seventy it blends with contentment, so growing old and growing up are not the same thing.",
  },
  {
    title: "High Distinction",
    issuer: "ICAS Science Paper E",
    date: "2025",
    school: "IPEKA BSD Christian School",
  },
  {
    title: "Diamond Award",
    issuer: "INFP Piano",
    date: "2024",
  },
  {
    title: "1st Place",
    issuer: "IGMF Piano, International",
    date: "2021",
  },
];

interface OrganizationRole {
  role: string;
  period: string;
  description?: string;
}

interface Organization {
  name: string;
  category: string;
  totalDuration?: string;
  roles: OrganizationRole[];
}

const organizations: Organization[] = [
  {
    name: "INKLUSIO Indonesia",
    category: "Civil Rights and Social Action",
    roles: [
      {
        role: "Head of Events",
        period: "Aug 2026 - Present · 5 mos",
        description:
          "Bridges hearing and Deaf Indonesian communities through events and BISINDO (Indonesian Sign Language) outreach. Led BISINDO guide distribution in Jakarta malls and a week-long International Week of the Deaf campaign (~15,000 reached), ran 2+ BISINDO workshops, and organized visits to deaf panti asuhan. Organization-wide: 1.3M reached, 400+ members, 3.7K followers.",
      },
    ],
  },
  {
    name: "Youth in STEM Indonesia",
    category: "Education",
    roles: [
      {
        role: "Event Coordinator",
        period: "Aug 2026 - Present · 5 mos",
        description:
          "Planned FULL STEAM AHEAD event for 4 months, connecting high school students or undergraduates with a professional in a chosen field.",
      },
    ],
  },
  {
    name: "LookAtLove Indonesia",
    category: "Children",
    roles: [
      {
        role: "Event Coordinator",
        period: "Aug 2026 - Present · 5 mos",
        description:
          "A youth-led nonprofit. Coordinated panti asuhan visits, teaching math, literacy, and hands-on skills.",
      },
    ],
  },
  {
    name: "ADVOCARES",
    category: "Poverty Alleviation",
    roles: [
      {
        role: "Event Coordinator",
        period: "Aug 2026 - Present · 5 mos",
      },
    ],
  },
  {
    name: "Teengaze",
    category: "Arts and Culture",
    roles: [
      {
        role: "Event Coordinator",
        period: "Sep 2026 - Present · 4 mos",
      },
    ],
  },
  {
    name: "JH Student Council IPEKA BSD",
    category: "Part-time · Hybrid",
    totalDuration: "1 yr 2 mos",
    roles: [
      {
        role: "Treasurer",
        period: "Feb 2026 - Jun 2026 · 5 mos",
        description:
          "Managed budgets for 5+ major school events, maintained communication among the executive committee.",
      },
      {
        role: "Member of Math, Research, Digital Literacy Committee",
        period: "May 2025 - Jan 2026 · 9 mos",
        description:
          "Attended weekly meetings, discussing matters of research, literacy, and related events.",
      },
    ],
  },
];

export default function HeroSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLUListElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  const accentColor = "#001F54"; // Navy Blue

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "hsl(0 0% 98%)",
        color: "hsl(0 0% 10%)",
      }}
    >
      {/* Header */}
      <header
        className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-3 shadow-sm"
        style={{
          backgroundColor: "hsl(0 0% 98%)",
          color: "hsl(0 0% 10%)",
        }}
      >
        <div className="flex items-center justify-between max-w-screen-2xl mx-auto">
          {/* navbar-start: Mobile Menu + Signature */}
          <div className="flex items-center gap-2">
            {/* Mobile Dropdown */}
            <div className="relative lg:hidden">
              <button
                ref={buttonRef}
                type="button"
                aria-label="Menu"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-md hover:opacity-70 transition-opacity"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </button>

              {isMenuOpen && (
                <ul
                  ref={menuRef}
                  className="absolute top-full left-0 mt-2 w-52 p-2 rounded-lg shadow-2xl z-50 flex flex-col gap-1 border border-neutral-200 bg-white"
                >
                  <li>
                    <a
                      href="#projects"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-4 py-2 rounded-md text-sm font-medium text-neutral-900 transition-colors"
                      onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "hsl(0 0% 10%)")}
                    >
                      Projects
                    </a>
                  </li>
                  <li>
                    <a
                      href="#awards"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-4 py-2 rounded-md text-sm font-medium text-neutral-900 transition-colors"
                      onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "hsl(0 0% 10%)")}
                    >
                      Awards
                    </a>
                  </li>
                  <li>
                    <a
                      href="#organizations"
                      onClick={() => setIsMenuOpen(false)}
                      className="block px-4 py-2 rounded-md text-sm font-medium text-neutral-900 transition-colors"
                      onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "hsl(0 0% 10%)")}
                    >
                      Organizations
                    </a>
                  </li>
                </ul>
              )}
            </div>

            {/* Signature / Brand */}
            <a
              href="#"
              className="text-3xl px-2 hover:opacity-80 transition-opacity"
              style={{
                color: "hsl(0 0% 10%)",
                fontFamily: "'Brush Script MT', 'Lucida Handwriting', cursive",
              }}
            >
              P
            </a>
          </div>

          {/* navbar-center: Desktop Horizontal Menu */}
          <div className="hidden lg:flex">
            <ul className="flex items-center gap-8 text-sm font-semibold tracking-wide uppercase">
              <li>
                <a
                  href="#projects"
                  className="transition-colors duration-200"
                  style={{ color: "hsl(0 0% 10%)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "hsl(0 0% 10%)")}
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#awards"
                  className="transition-colors duration-200"
                  style={{ color: "hsl(0 0% 10%)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "hsl(0 0% 10%)")}
                >
                  Awards
                </a>
              </li>
              <li>
                <a
                  href="#organizations"
                  className="transition-colors duration-200"
                  style={{ color: "hsl(0 0% 10%)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = accentColor)}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "hsl(0 0% 10%)")}
                >
                  Organizations
                </a>
              </li>
            </ul>
          </div>

          {/* navbar-end spacer so center links stay centered */}
          <div className="w-10" />
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative min-h-screen flex flex-col items-center justify-center px-4">
        <div className="relative text-center">
          <div>
            <BlurText
              text="PRISCILLA"
              delay={100}
              animateBy="letters"
              direction="top"
              className="font-bold text-[52px] sm:text-[85px] md:text-[120px] lg:text-[145px] leading-[0.8] tracking-tighter uppercase justify-center whitespace-nowrap"
              style={{
                color: accentColor,
                fontFamily: "var(--font-fira-code), monospace",
              }}
            />
          </div>
          <div>
            <BlurText
              text="NATALLINA"
              delay={100}
              animateBy="letters"
              direction="top"
              className="font-bold text-[52px] sm:text-[85px] md:text-[120px] lg:text-[145px] leading-[0.8] tracking-tighter uppercase justify-center whitespace-nowrap"
              style={{
                color: accentColor,
                fontFamily: "var(--font-fira-code), monospace",
              }}
            />
          </div>
          <div>
            <BlurText
              text="GUNADI"
              delay={100}
              animateBy="letters"
              direction="top"
              className="font-bold text-[52px] sm:text-[85px] md:text-[120px] lg:text-[145px] leading-[0.8] tracking-tighter uppercase justify-center whitespace-nowrap"
              style={{
                color: accentColor,
                fontFamily: "var(--font-fira-code), monospace",
              }}
            />
          </div>

          {/* Profile Picture */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-[65px] h-[110px] sm:w-[90px] sm:h-[152px] md:w-[110px] md:h-[185px] lg:w-[129px] lg:h-[218px] rounded-full overflow-hidden shadow-2xl transition-transform duration-300 hover:scale-110 cursor-pointer">
              <img
                src="/profile.jpg"
                alt="Priscilla Natallina Gunadi"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Tagline - Right below the name */}
        <div className="mt-8 md:mt-10 px-6 flex justify-center">
          <BlurText
            text="A student researcher and engineer with her feet in diplomacy and her heart in the arts."
            delay={100}
            animateBy="words"
            direction="top"
            className="text-[15px] sm:text-[18px] md:text-[20px] lg:text-[22px] max-w-2xl text-center transition-colors duration-300 text-neutral-500 hover:text-black"
            style={{ fontFamily: "var(--font-antic), sans-serif" }}
          />
        </div>

        {/* Scroll Indicator */}
        <button
          type="button"
          onClick={() => {
            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 transition-colors duration-300"
          aria-label="Scroll down"
        >
          <ChevronDown className="w-5 h-5 md:w-8 md:h-8 text-neutral-500 hover:text-black transition-colors duration-300" />
        </button>
      </main>

      {/* Sections: Projects, Awards, Organizations */}
      <div className="max-w-5xl mx-auto px-6 py-20 space-y-24">
{/* Projects */}
        <section id="projects" className="scroll-mt-24">
          <h2
            className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-8"
            style={{
              color: accentColor,
              fontFamily: "var(--font-fira-code), monospace",
            }}
          >
            Projects
          </h2>
          <div className="space-y-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-neutral-200 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">
                      {project.title || project.organization}
                    </h3>
                    <p
                      className="text-sm font-semibold mt-0.5"
                      style={{ color: accentColor }}
                    >
                      {project.role} · {project.organization} ({project.type})
                    </p>
                  </div>
                  <div className="text-xs text-neutral-500 sm:text-right whitespace-nowrap">
                    <p className="font-medium text-neutral-700">
                      {project.period}
                    </p>
                    <p>{project.location}</p>
                  </div>
                </div>

                <p
                  className="text-sm leading-relaxed text-neutral-600"
                  style={{ fontFamily: "var(--font-antic), sans-serif" }}
                >
                  {project.description}
                </p>

                {project.highlights && (
                  <ul className="mt-3 space-y-1.5 list-disc list-inside text-sm text-neutral-600">
                    {project.highlights.map((item, i) => (
                      <li
                        key={i}
                        style={{ fontFamily: "var(--font-antic), sans-serif" }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Awards */}
        <section id="awards" className="scroll-mt-24">
          <h2
            className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-8"
            style={{
              color: accentColor,
              fontFamily: "var(--font-fira-code), monospace",
            }}
          >
            Awards
          </h2>
          <div className="space-y-4">
            {awards.map((award, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-neutral-200 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900">
                      {award.title}
                    </h3>
                    <p
                      className="text-sm text-neutral-600 mt-0.5"
                      style={{ fontFamily: "var(--font-antic), sans-serif" }}
                    >
                      Issued by {award.issuer}
                    </p>
                    {award.school && (
                      <p className="text-xs text-neutral-500 mt-1">
                        Associated with {award.school}
                      </p>
                    )}
                  </div>
                  <span
                    className="text-sm font-semibold whitespace-nowrap"
                    style={{ color: accentColor }}
                  >
                    {award.date}
                  </span>
                </div>

                {award.essayTitle && (
                  <div className="mt-4 pt-4 border-t border-neutral-100">
                    <h4
                      className="text-sm font-bold mb-1"
                      style={{ color: accentColor }}
                    >
                      {award.essayTitle}
                    </h4>
                    <p
                      className="text-sm leading-relaxed text-neutral-600"
                      style={{ fontFamily: "var(--font-antic), sans-serif" }}
                    >
                      {award.description}
                    </p>
                    <a
                      href="https://docs.google.com/document/d/1SD_mpSguSOryxkRg5YZUj2tPNymRoOo6uXciev-i0OI/edit?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center mt-3 px-4 py-2 rounded-md text-xs font-semibold text-white transition-opacity hover:opacity-90"
                      style={{ backgroundColor: accentColor }}
                    >
                      Read Essay →
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Organizations */}
        <section id="organizations" className="scroll-mt-24">
          <h2
            className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-8"
            style={{
              color: accentColor,
              fontFamily: "var(--font-fira-code), monospace",
            }}
          >
            Organizations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {organizations.map((org, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-neutral-200 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900">
                      {org.name}
                    </h3>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      {org.category}
                    </p>
                  </div>
                  {org.totalDuration && (
                    <span
                      className="text-xs font-semibold whitespace-nowrap"
                      style={{ color: accentColor }}
                    >
                      {org.totalDuration}
                    </span>
                  )}
                </div>

                <div className="space-y-4">
                  {org.roles.map((r, rIndex) => (
                    <div
                      key={rIndex}
                      className={
                        rIndex > 0 ? "pt-3 border-t border-neutral-100" : ""
                      }
                    >
                      <p
                        className="text-sm font-bold"
                        style={{ color: accentColor }}
                      >
                        {r.role}
                      </p>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        {r.period}
                      </p>
                      {r.description && (
                        <p
                          className="text-sm leading-relaxed text-neutral-600 mt-2"
                          style={{ fontFamily: "var(--font-antic), sans-serif" }}
                        >
                          {r.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer
        className="w-full py-6 px-4 text-center border-t border-neutral-200 mt-12"
        style={{ backgroundColor: "hsl(0 0% 96%)" }}
      >
        <aside>
          <p
            className="text-sm text-neutral-600"
            style={{ fontFamily: "var(--font-antic), sans-serif" }}
          >
            Copyright © {new Date().getFullYear()} - All rights reserved by{" "}
            <span className="font-semibold" style={{ color: accentColor }}>
              Priscilla Natallina Gunadi
            </span>
          </p>
        </aside>
      </footer>
    </div>
  );
}