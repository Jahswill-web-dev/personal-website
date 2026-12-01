"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUp,
  Award,
  Briefcase,
  Code,
  Download,
  ExternalLink,
  FolderOpen,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import Image from "next/image";
import mypfp from "../../public/images/about.png";

const resumePath = "/Jahswill_Onuegbu_Software_Engineer.pdf";

const navItems = [
  { id: "about", label: "About", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "skills", label: "Skills", icon: Code },
  { id: "education", label: "Education", icon: GraduationCap },
];

const skillGroups = [
  {
    title: "Frontend",
    skills: ["JavaScript", "TypeScript", "React", "Next.js", "Redux", "Tailwind CSS", "Lexical", "Responsive UI", "Accessibility", "Component Systems"],
  },
  {
    title: "Backend & Data",
    skills: ["Python", "Node.js", "Express", "FastAPI", "PHP", "Laravel", "REST APIs", "GraphQL", "PostgreSQL", "MongoDB", "Redis", "SQLAlchemy"],
  },
  {
    title: "AI & Cloud",
    skills: ["LLMs", "AI Agents", "Gemini", "Vertex AI", "OpenAI", "OpenRouter", "Docker", "Kubernetes", "AWS", "Azure", "GCP"],
  },
  {
    title: "Delivery & Quality",
    skills: ["GitHub Actions", "CI/CD", "Celery", "BullMQ", "OAuth", "JWT", "Pytest", "Unit Testing", "Integration Testing", "E2E Testing", "Logging", "Monitoring"],
  },
];

const experienceRoles = [
  {
    "title": "AI Engineer",
    "period": "2024 - 2025",
    "context": "Key project: AurifyAI - AI-powered learning platform",
    "highlights": [
      "Developed multi-stage AI and agent workflows for AurifyAI, using Gemini and Vertex AI to generate study content, quizzes, guided learning and audio.",
      "Collaborated within a 10-person team on product planning, engineering delivery, orchestration and scalable inference.",
      "Built Python and FastAPI services with Celery, Redis, JWT authentication and AWS S3 for secure, asynchronous workflows.",
      "Implemented text-to-speech and AI audio generation with validation, retries and error handling to improve reliability.",
      "Connected AI services to Next.js and TypeScript interfaces, translating product requirements into accessible user journeys.",
      "Managed containerised delivery with Docker, Kubernetes and GitHub Actions CI/CD; supported testing, logging, monitoring and production reliability."
    ]
  },
  {
    "title": "Full Stack Engineer",
    "period": "2022 - 2023",
    "highlights": [
      "Developed a custom business application and CRM covering projects, clients, employees, lead capture, sales follow-up and operational reporting.",
      "Integrated REST APIs, analytics, automated notifications, visit and event records, and advertising-performance tracking into daily business workflows.",
      "Expanded ownership across frontend, backend and data handling, centralising client and employee processes and supporting production systems.",
      "Built reusable React interfaces and connected forms, dashboards and business processes to backend services with validation and error handling.",
      "Contributed to initial AurifyAI platform development in 2023, building accessible Next.js and TypeScript workflows before moving into a dedicated AI engineering role."
    ]
  },
  {
    "title": "Junior Developer",
    "period": "2020 - 2021",
    "highlights": [
      "Built responsive interfaces with React, jQuery and Styled Components for construction projects, client records, lead generation and internal operations.",
      "Translated business requirements into reusable UI components and workflows for lead capture, project information and employee-facing processes.",
      "Supported interface maintenance, debugging and incremental improvements while developing practical frontend engineering skills."
    ]
  }
];

const education = [
  {
    title: "OTHM Level 4 Diploma in Information Technology (EQF/MQF Level 5)",
    institution: "European College of Innovation (ECI)",
    location: "Malta",
    status: "Completed",
  },
  {
    title: "International Diploma in Information Technology (MQF Level 4)",
    institution: "Domain Academy",
    location: "Malta",
    status: "Completed",
  },
  {
    title: "CS50: Introduction to Computer Science",
    institution: "Harvard University",
    location: "Online",
    status: "Completed",
  },
];

const certifications = [
  { title: "Frontend Developer (React) Certificate", issuer: "HackerRank" },
  { title: "Software Engineer Certificate", issuer: "HackerRank" },
  { title: "Complete Full-Stack Web Development Bootcamp", issuer: "Udemy" },
];

const projects = [
  {
    "title": "Inkwell | AI Voice Interview Platform",
    "period": "2026",
    "eyebrow": "Featured personal project",
    "url": "https://useinkwell.vercel.app/",
    "featured": true,
    "tags": [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "WebRTC",
      "OpenAI Realtime",
      "ElevenLabs"
    ],
    "highlights": [
      "Built a full-stack voice interview platform that turns article context into guided, one-question-at-a-time guest interviews, with secure invitation links.",
      "Implemented WebRTC voice sessions with OpenAI Realtime and ElevenLabs support, live transcript capture and durable storage.",
      "Added automatic reconnection and context-aware session resumption so interviews can continue after interruptions without losing the conversation.",
      "Developed asynchronous APIs for invitations, voice sessions, transcripts and source-linked AI insights, helping users trace generated findings to interview evidence.",
      "Protected workflows with input validation, workspace authorisation, failure isolation and automated tests."
    ]
  },
  {
    "title": "HackrPost | AI-Powered SaaS Platform",
    "period": "2025",
    "eyebrow": "Personal project",
    "url": "http://hackrpost.com/",
    "tags": [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "OpenAI",
      "OAuth",
      "BullMQ",
      "Redis",
      "Docker",
      "Azure",
      "GCP"
    ],
    "highlights": [
      "Led a seven-person team across product priorities, architecture and engineering delivery for AI content generation, analytics, scheduling and publishing.",
      "Built the platform with Next.js, TypeScript, Node.js, Express and MongoDB; integrated OpenAI and fine-tuned models with prepared and validated training data.",
      "Implemented X API scheduling and AI auto-posting using OAuth, BullMQ, Redis and multiple worker services.",
      "Delivered releases on Azure and GCP using Docker, CI/CD, and unit, integration and end-to-end testing."
    ]
  },
  {
    "title": "Ceemore Smart Luxury Estates",
    "period": "2026",
    "eyebrow": "Freelance project | Full Stack .NET Developer",
    "url": "https://ceemoresmartluxuryestates.com/",
    "tags": [
      "Next.js",
      "TypeScript",
      "Node.js",
      "C#",
      ".NET",
      "ASP.NET Core",
      "Entity Framework Core",
      "PostgreSQL",
      "Hangfire",
      "SignalR",
      "Azure",
      "GitHub Actions"
    ],
    "highlights": [
      "Delivered a Next.js, TypeScript, Node.js and PostgreSQL platform with secure authentication and a role-based staff portal.",
      "Built property, unit, tenancy and maintenance management using C#, .NET, ASP.NET Core, Entity Framework Core and PostgreSQL.",
      "Implemented company, manager and resident permissions; maintenance triage, assignment, completion, verification and audit history.",
      "Added secure document uploads, Hangfire background jobs and SignalR notifications, plus listings, inquiries, follow-ups, analytics and self-service content tools.",
      "Deployed to Microsoft Azure through GitHub Actions CI/CD."
    ]
  },
  {
    "title": "PLPFactory | Design Marketplace",
    "period": "2022",
    "eyebrow": "Freelance project | Senior Frontend Developer",
    "tags": [
      "React",
      "Redux",
      "UI testing"
    ],
    "highlights": [
      "Led React and Redux frontend delivery for a marketplace serving 10,000 visitors, supporting browsing, buying, selling and managing design assets.",
      "Built reusable components, forms, loading states and error recovery; added UI tests and supported code review, release validation and backend coordination."
    ]
  },
  {
    "title": "DVSONGRL | Oil Services Website",
    "period": "2026",
    "eyebrow": "Freelance project | Frontend Developer",
    "tags": [
      "Next.js",
      "TypeScript",
      "Tailwind CSS"
    ],
    "highlights": [
      "Built a responsive Next.js, TypeScript and Tailwind CSS website from client requirements; handled frontend quality, deployment preparation and cloud delivery."
    ]
  },
  {
    "title": "Gold Dust AI | Website & Integrations",
    "period": "2023",
    "eyebrow": "Project | Full Stack Developer",
    "tags": [
      "Next.js",
      "React",
      "REST APIs",
      "Webhooks",
      "CRM",
      "Analytics"
    ],
    "highlights": [
      "Built a responsive Next.js and React website with forms, CRM, analytics, REST APIs and webhooks; improved validation, logging, monitoring, SEO, accessibility and error handling."
    ]
  }
];

const contactItems = [
  { icon: Mail, label: "Email", value: "onuegbujahswill@gmail.com", href: "mailto:onuegbujahswill@gmail.com" },
  { icon: Phone, label: "Phone", value: "+356 9998 9225", href: "tel:+35699989225" },
  { icon: MapPin, label: "Location", value: "Malta" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/Jahswill-web-dev", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jahswillc/", icon: FaLinkedin },
  { label: "X", href: "https://x.com/Jahswille1", icon: BsTwitterX },
];

function SectionHeading({ label, title, description, light = false }) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <p className="text-sm font-semibold uppercase text-accent">{label}</p>
        <h2 className={`mt-2 text-4xl font-semibold ${light ? "text-canvas" : "text-ink dark:text-canvas"}`}>{title}</h2>
      </div>
      <p className={`max-w-xl text-base leading-7 ${light ? "text-canvas/70" : "text-ink/70 dark:text-canvas/70"}`}>
        {description}
      </p>
    </div>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("about");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const currentSection = navItems.findLast(({ id }) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= 120;
      });
      if (currentSection) setActiveSection(currentSection.id);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <div className={isDarkMode ? "dark" : ""}>
      <div className="min-h-screen bg-canvas text-ink transition-colors duration-300 dark:bg-ink dark:text-canvas">
        <nav className={`fixed top-0 z-50 w-full border-b transition-all duration-300 ${
          isScrolled
            ? "border-ink/10 bg-canvas/95 shadow-sm backdrop-blur dark:border-canvas/10 dark:bg-ink/95"
            : "border-transparent bg-canvas/80 backdrop-blur dark:bg-ink/80"
        }`}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between py-4">
              <button onClick={() => scrollToSection("about")} className="text-left text-lg font-semibold" aria-label="Scroll to about">
                Jahswill Onuegbu
              </button>

              <div className="hidden items-center gap-1 lg:flex">
                {navItems.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => scrollToSection(id)}
                    className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      activeSection === id
                        ? "bg-accent text-canvas"
                        : "text-ink/65 hover:bg-ink/5 hover:text-ink dark:text-canvas/70 dark:hover:bg-canvas/10 dark:hover:text-canvas"
                    }`}
                  >
                    <Icon size={16} />
                    {label}
                  </button>
                ))}
              </div>

              <div className="hidden items-center gap-2 lg:flex">
                <button
                  onClick={() => setIsDarkMode((current) => !current)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-ink/15 transition-colors hover:border-accent hover:text-accent dark:border-canvas/20"
                  aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
                >
                  {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
                </button>
                <a href={resumePath} download className="inline-flex items-center gap-2 rounded-md border border-ink/15 px-4 py-2 text-sm font-semibold transition-colors hover:border-accent hover:text-accent dark:border-canvas/20">
                  <Download size={16} />
                  Resume
                </a>
              </div>

              <div className="flex items-center gap-2 lg:hidden">
                <button onClick={() => setIsDarkMode((current) => !current)} className="rounded-md border border-ink/15 p-2 dark:border-canvas/20" aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}>
                  {isDarkMode ? <Sun size={22} /> : <Moon size={22} />}
                </button>
                <button onClick={() => setIsMenuOpen((current) => !current)} className="rounded-md border border-ink/15 p-2 dark:border-canvas/20" aria-label="Toggle menu">
                  {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
              </div>
            </div>

            {isMenuOpen && (
              <div className="mb-4 grid gap-2 rounded-md border border-ink/10 bg-canvas p-3 shadow-sm dark:border-canvas/10 dark:bg-ink lg:hidden">
                {navItems.map(({ id, label, icon: Icon }) => (
                  <button key={id} onClick={() => scrollToSection(id)} className={`flex items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium ${
                    activeSection === id ? "bg-accent text-canvas" : "text-ink/70 hover:bg-ink/5 dark:text-canvas/70 dark:hover:bg-canvas/10"
                  }`}>
                    <Icon size={16} />
                    {label}
                  </button>
                ))}
                <a href={resumePath} download className="flex items-center gap-2 rounded-md border border-ink/15 px-3 py-2 text-sm font-semibold dark:border-canvas/20">
                  <Download size={16} />
                  Download Resume
                </a>
              </div>
            )}
          </div>
        </nav>

        <main>
          <section id="about" className="px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-24 lg:pt-36">
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-md border border-accent/20 px-3 py-2 text-sm font-semibold text-accent shadow-sm">
                  <Sparkles size={16} />
                  AI &amp; Full-Stack Software Engineer
                </div>
                <h1 className="max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
                  I engineer intelligent products that are built to scale.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70 dark:text-canvas/70">
                  I&apos;m Jahswill Onuegbu, an AI and full-stack software engineer with 5+ years of experience progressing
                  from frontend development into end-to-end product, backend, AI, and cloud engineering. I build responsive
                  interfaces, secure APIs, AI-powered workflows, asynchronous services, and production deployments.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="mailto:onuegbujahswill@gmail.com" className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-accent/90">
                    <Mail size={18} />
                    Get in touch
                  </a>
                  <a href={resumePath} download className="inline-flex items-center justify-center gap-2 rounded-md border border-ink/15 px-5 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent dark:border-canvas/20">
                    <Download size={18} />
                    Download Resume
                  </a>
                </div>
                <div className="mt-8 grid gap-3 text-sm sm:grid-cols-3">
                  {contactItems.map(({ icon: Icon, label, value, href }) => {
                    const content = (
                      <span className="flex min-w-0 items-center gap-2 rounded-md border border-ink/10 px-3 py-3 shadow-sm dark:border-canvas/10">
                        <Icon size={16} className="shrink-0 text-accent" />
                        <span className="min-w-0">
                          <span className="block text-xs font-semibold uppercase text-ink/45 dark:text-canvas/45">{label}</span>
                          <span className="block truncate text-ink/75 dark:text-canvas/75">{value}</span>
                        </span>
                      </span>
                    );
                    return href ? <a key={label} href={href}>{content}</a> : <div key={label}>{content}</div>;
                  })}
                </div>
              </div>

              <div className="lg:justify-self-end">
                <div className="overflow-hidden rounded-md border border-ink/10 p-3 shadow-sm dark:border-canvas/10">
                  <div className="grid gap-5 sm:grid-cols-[180px_1fr] lg:grid-cols-1">
                    <div className="relative aspect-square overflow-hidden rounded-md bg-ink/5 dark:bg-canvas/10">
                      <Image src={mypfp} alt="Jahswill Onuegbu" fill sizes="(max-width: 640px) 100vw, 360px" className="object-cover" priority />
                    </div>
                    <div className="p-2">
                      <p className="text-sm font-semibold uppercase text-ink/45 dark:text-canvas/45">Currently based in</p>
                      <p className="mt-1 text-2xl font-semibold">Malta</p>
                      <p className="mt-3 text-sm leading-6 text-ink/70 dark:text-canvas/70">
                        Building production software across SaaS, EdTech, marketplaces, and business systems.
                      </p>
                      <div className="mt-5 flex gap-3">
                        {socialLinks.map(({ label, href, icon: Icon }) => (
                          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-ink/10 text-ink/75 transition-colors hover:border-accent hover:text-accent dark:border-canvas/10 dark:text-canvas/75">
                            <Icon size={19} />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[["5+", "Years"], ["10,000", "Marketplace visitors"], ["3", "Cloud platforms"]].map(([value, label]) => (
                    <div key={label} className="rounded-md border border-ink/10 p-4 shadow-sm dark:border-canvas/10">
                      <p className="text-2xl font-semibold">{value}</p>
                      <p className="mt-1 text-xs font-medium uppercase text-ink/55 dark:text-canvas/55">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="experience" className="border-y border-ink/10 px-4 py-16 dark:border-canvas/10 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                label="Work experience"
                title="From product architecture to production."
                description="Career progression at JJWILLMIN, from junior development to full stack engineering and AI-powered learning systems."
              />
              <div className="rounded-md border border-ink/10 p-5 dark:border-canvas/10 sm:p-8">
                <div className="grid gap-3 border-b border-ink/10 pb-6 dark:border-canvas/10 md:grid-cols-[10rem_1fr]">
                  <p className="text-sm font-medium text-ink/60 dark:text-canvas/60">2020 - 2025</p>
                  <div>
                    <h3 className="text-2xl font-semibold">JJWILLMIN</h3>
                    <p className="mt-1 text-sm text-accent">Construction &amp; Business Systems</p>
                    <p className="mt-3 text-base leading-7 text-ink/70 dark:text-canvas/70">
                      Full Stack Engineer and AI Engineer combining business application development with AI integration, cloud delivery and production support.
                    </p>
                  </div>
                </div>
                <div className="mt-8 grid gap-10">
                  {experienceRoles.map((role) => (
                    <article key={role.title} className="grid gap-3 md:grid-cols-[10rem_1fr]">
                      <p className="text-sm font-medium text-ink/60 dark:text-canvas/60 md:pt-1">{role.period}</p>
                      <div className="border-l-2 border-accent/30 pl-5">
                        <h4 className="text-xl font-semibold">{role.title}</h4>
                        <p className="mt-2 text-sm text-ink/60 dark:text-canvas/60">JJWILLMIN{role.context && ` | ${role.context}`}</p>
                        <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-7 text-ink/75 marker:text-accent dark:text-canvas/75">
                          {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="projects" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                label="Projects"
                title="Personal products and client projects."
                description="AI voice interviews, SaaS products, business platforms, and websites built through personal and freelance projects."
              />
              <div className="grid gap-6 lg:grid-cols-2">
                {projects.map((project) => (
                  <article key={project.title} className={`${project.featured ? "lg:col-span-2" : ""} flex min-h-[270px] flex-col justify-between rounded-md border border-ink/10 p-5 transition-colors hover:border-accent dark:border-canvas/10`}>
                    <div>
                      <p className="text-sm font-semibold text-accent">{project.period} · {project.eyebrow}</p>
                      <h3 className="mt-2 text-xl font-semibold">{project.title}</h3>
                      <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-7 text-ink/70 marker:text-accent dark:text-canvas/70">
                        {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                      </ul>
                    </div>
                    <div className="mt-6">
                      <div className="mb-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="rounded-md border border-ink/10 px-2 py-1 text-xs font-medium text-ink/65 dark:border-canvas/10 dark:text-canvas/65">{tag}</span>
                        ))}
                      </div>
                      {project.url ? (
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80">
                          View project
                          <ExternalLink size={16} />
                        </a>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="skills" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr]">
              <div>
                <p className="text-sm font-semibold uppercase text-accent">Technical range</p>
                <h2 className="mt-2 text-4xl font-semibold">Systems thinking across the stack.</h2>
                <p className="mt-4 text-base leading-7 text-ink/70 dark:text-canvas/70">
                  Product engineering across responsive interfaces, secure backend systems, AI workflows, cloud delivery,
                  and automated quality practices.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {skillGroups.map((group) => (
                  <article key={group.title} className="rounded-md border border-ink/10 p-5 shadow-sm dark:border-canvas/10">
                    <div className="flex items-center gap-2">
                      <Code size={17} className="text-accent" />
                      <h3 className="font-semibold">{group.title}</h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span key={skill} className="rounded-md border border-ink/10 px-2.5 py-1.5 text-xs font-medium text-ink/70 dark:border-canvas/10 dark:text-canvas/70">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="education" className="border-y border-ink/10 bg-ink px-4 py-16 text-canvas dark:border-canvas/10 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
              <SectionHeading
                label="Education & certifications"
                title="A foundation that keeps expanding."
                description="Formal information technology training, computer science coursework, and independently validated software engineering skills."
                light
              />
              <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase text-canvas/55">
                    <GraduationCap size={18} className="text-accent" />
                    Education
                  </div>
                  <div className="grid gap-4">
                    {education.map((item) => (
                      <article key={item.title} className="rounded-md border border-canvas/10 bg-canvas/[0.04] p-5">
                        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                          <div>
                            <h3 className="text-xl font-semibold">{item.title}</h3>
                            <p className="mt-2 text-sm text-canvas/65">{item.institution} · {item.location}</p>
                          </div>
                          <span className="w-fit rounded-md border border-accent/30 px-2 py-1 text-xs font-semibold text-accent">{item.status}</span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase text-canvas/55">
                    <Award size={18} className="text-accent" />
                    Certifications
                  </div>
                  <div className="grid gap-4">
                    {certifications.map((item) => (
                      <article key={item.title} className="flex items-start gap-3 rounded-md border border-canvas/10 bg-canvas/[0.04] p-5">
                        <Award size={18} className="mt-1 shrink-0 text-accent" />
                        <div>
                          <h3 className="font-semibold">{item.title}</h3>
                          <p className="mt-1 text-sm text-canvas/60">{item.issuer}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>


        </main>

        <footer className="border-t border-ink/10 px-4 py-10 dark:border-canvas/10 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-ink/55 dark:text-canvas/55 md:flex-row md:items-center md:justify-between">
            <p>Copyright 2026 Jahswill Onuegbu. All rights reserved.</p>
          </div>
        </footer>

        <button onClick={() => scrollToSection("about")} className="fixed bottom-6 right-6 inline-flex h-11 w-11 items-center justify-center rounded-md bg-accent text-canvas shadow-lg transition-colors hover:bg-accent/90" aria-label="Scroll to top">
          <ArrowUp size={20} />
        </button>
      </div>
    </div>
  );
}
