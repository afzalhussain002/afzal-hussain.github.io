import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Award, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import portrait from "@/assets/afzal-hussain-portrait.jpg.asset.json";
import { Molecule } from "@/components/cv/Molecule";
import { Reveal } from "@/components/cv/Reveal";
import {
  certifications,
  education,
  interests,
  professional,
  profile,
  research,
  techniques,
  type Entry,
} from "@/lib/cv-data";
import { cn } from "@/lib/utils";

const title = "Afzal Hussain — Analytical Chemist & PhD Researcher";
const description =
  "Curriculum vitae of Afzal Hussain: PhD researcher in Environmental Chemistry and Public Health at the University of Bath, with experience in analytical chemistry and quality control.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sections = [
  { id: "education", label: "Education" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "expertise", label: "Expertise" },
  { id: "contact", label: "Contact" },
];

function useScrollState() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      let current = "";
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = section.id;
        }
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return { progress, active };
}

function Header() {
  const { progress, active } = useScrollState();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <a href="#top" className="font-display text-xl tracking-tight text-foreground">
          Afzal Hussain
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={active === section.id ? "true" : undefined}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                active === section.id
                  ? "bg-secondary text-secondary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {section.label}
            </a>
          ))}
        </nav>
        <a
          href={`mailto:${profile.email}`}
          className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 md:hidden"
        >
          Email
        </a>
      </div>
      <div
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-clay"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div className="pointer-events-none absolute -right-24 top-10 w-[30rem] text-primary/8 sm:w-[38rem] sm:text-primary/12 lg:right-0">
        <div className="animate-drift">
          <Molecule className="h-auto w-full" />
        </div>
      </div>
      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-28 lg:pb-28">
        <div className="grid gap-10 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-x-12">
          <div>
            <h1
              className="animate-rise font-display text-5xl leading-[1.05] tracking-tight text-foreground sm:text-7xl"
              style={{ animationDelay: "100ms" }}
            >
              {profile.name}
            </h1>
            <p
              className="animate-rise mt-5 font-display text-2xl italic text-primary sm:text-3xl"
              style={{ animationDelay: "220ms" }}
            >
              {profile.role}
            </p>
          </div>
          <div
            className="animate-rise w-40 justify-self-end sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:w-52 lg:w-72"
            style={{ animationDelay: "300ms" }}
          >
            <div className="relative mb-3 mr-3">
              <div className="absolute -bottom-3 -right-3 size-full rounded-[2rem] border border-primary/30" />
              <img
                src={portrait.url}
                alt={`Portrait of ${profile.name}`}
                width={1024}
                height={1024}
                fetchPriority="high"
                className="relative aspect-square w-full rounded-[2rem] border border-border object-cover shadow-soft"
              />
            </div>
          </div>
          <div>
            <p
              className="animate-rise max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
              style={{ animationDelay: "400ms" }}
            >
              {profile.summary}
            </p>
            <div
              className="animate-rise mt-10 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "520ms" }}
            >
              <a
                href="#contact"
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
              >
                Get in touch
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-300 hover:bg-secondary"
              >
                <Linkedin className="size-4" aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <dl
          className="animate-rise mt-16 grid max-w-3xl grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-3"
          style={{ animationDelay: "700ms" }}
        >
          {[
            ["Current position", "PhD Researcher"],
            ["Institution", profile.affiliation],
            ["Based in", profile.location],
          ].map(([term, value]) => (
            <div key={term}>
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {term}
              </dt>
              <dd className="mt-2 font-display text-xl text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
        <a
          href="#education"
          aria-label="Scroll to education"
          className="animate-rise mt-14 inline-flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
          style={{ animationDelay: "820ms" }}
        >
          <ArrowDown className="size-4 animate-drift" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Section({
  id,
  index,
  heading,
  children,
  tinted,
}: {
  id: string;
  index: string;
  heading: string;
  children: ReactNode;
  tinted?: boolean;
}) {
  return (
    <section id={id} className={cn("py-20 sm:py-28", tinted && "bg-muted")}>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-clay">{index}</p>
          <h2 className="mt-3 font-display text-4xl tracking-tight text-foreground sm:text-5xl">
            {heading}
          </h2>
          <div className="mt-6 h-px w-16 bg-primary/40" />
        </Reveal>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className="relative space-y-8 border-l border-border pl-8">
      {entries.map((entry, i) => (
        <li key={`${entry.title}-${entry.organisation}`} className="relative">
          <span className="absolute -left-[2.3rem] top-8 size-2.5 rounded-full bg-primary ring-4 ring-background" />
          <Reveal delay={i * 80}>
            <article className="group rounded-2xl border border-border bg-card p-6 shadow-soft transition-transform duration-500 hover:-translate-y-1 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">
                {entry.period}
              </p>
              <h3 className="mt-3 font-display text-2xl leading-snug text-foreground sm:text-[1.7rem]">
                {entry.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-primary">
                {entry.organisation}
                {entry.place ? ` · ${entry.place}` : ""}
              </p>
              {entry.note ? (
                <p className="mt-4 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  {entry.note}
                </p>
              ) : null}
              {entry.points.length > 0 ? (
                <ul className="mt-5 space-y-2.5">
                  {entry.points.map((point) => (
                    <li
                      key={point}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-[0.95rem] leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-[0.7em] h-px w-4 bg-primary/50" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

function Expertise() {
  return (
    <div className="space-y-12">
      <Reveal>
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Analytical techniques
        </h3>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {techniques.map((item) => (
            <li
              key={item}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary/50 hover:bg-secondary"
            >
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal>
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Research interests
        </h3>
        <ul className="mt-5 grid gap-x-10 sm:grid-cols-2">
          {interests.map((item, i) => (
            <li
              key={item}
              className="flex items-baseline gap-4 border-b border-border py-4 font-display text-2xl text-foreground"
            >
              <span className="font-sans text-xs font-semibold text-clay">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal>
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Certifications
        </h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {certifications.map((item) => (
            <li
              key={item.title}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border border-border bg-card p-6"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                <Award className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-xl leading-snug text-foreground">{item.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.issuer}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}

function Contact() {
  const items = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Telephone", value: profile.phone, href: `tel:${profile.phoneHref}` },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/m-afzal-hussain",
      href: profile.linkedin,
    },
  ];
  return (
    <section id="contact" className="bg-ink py-20 text-ink-foreground sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-ink-foreground/60">
            05 — Contact
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight tracking-tight sm:text-6xl">
            I welcome enquiries regarding research and collaboration.
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.label}>
              <Reveal delay={i * 100}>
                <a
                  href={item.href}
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="block rounded-2xl border border-ink-foreground/15 p-6 transition-colors duration-300 hover:bg-ink-foreground/10"
                >
                  <item.icon className="size-5 text-ink-foreground/70" aria-hidden="true" />
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-ink-foreground/60">
                    {item.label}
                  </p>
                  <p className="mt-2 break-words font-display text-xl">{item.value}</p>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-ink-foreground/15 pt-8 text-sm text-ink-foreground/60">
          <p className="inline-flex items-center gap-2">
            <MapPin className="size-4" aria-hidden="true" />
            {profile.location}
          </p>
          <p>© {profile.name}</p>
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Section id="education" index="01" heading="Education and Qualifications" tinted>
          <Timeline entries={education} />
        </Section>
        <Section id="research" index="02" heading="Research Experience">
          <Timeline entries={research} />
        </Section>
        <Section id="experience" index="03" heading="Professional Experience" tinted>
          <Timeline entries={professional} />
        </Section>
        <Section id="expertise" index="04" heading="Expertise and Interests">
          <Expertise />
        </Section>
      </main>
      <Contact />
    </div>
  );
}
