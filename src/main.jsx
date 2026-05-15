import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Blocks,
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleDollarSign,
  ClipboardCheck,
  Compass,
  Gauge,
  Lightbulb,
  Menu,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  X,
  Zap,
} from "lucide-react";
import "./styles.css";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const stats = [
  ["2,400+", "founders onboarded"],
  ["690+", "startup concepts mapped"],
  ["81%", "reached a launch plan in week one"],
];

const problems = [
  ["Idea overload", "Too many concepts, not enough evidence to choose what deserves your time."],
  ["No operating system", "Tasks, research, positioning, and progress live in scattered docs and chats."],
  ["Limited team bandwidth", "Solo builders need founder-grade strategy without hiring a full advisory bench."],
  ["Execution drift", "Momentum fades when priorities are vague and accountability is manual."],
];

const features = [
  {
    icon: Target,
    title: "AI Idea Validator",
    text: "Score demand, competition, differentiation, and risk before you commit weeks to the wrong bet.",
  },
  {
    icon: Compass,
    title: "Startup Roadmap Generator",
    text: "Turn a rough concept into a prioritized 30, 60, and 90 day build plan with clear milestones.",
  },
  {
    icon: Blocks,
    title: "Business Model Builder",
    text: "Shape customer segments, pricing, channels, and revenue logic into a decision-ready model.",
  },
  {
    icon: Gauge,
    title: "Execution Dashboard",
    text: "Track experiments, tasks, launch readiness, and founder focus from one command center.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Investor Readiness Toolkit",
    text: "Prepare concise narratives, traction summaries, pitch points, and diligence answers.",
  },
  {
    icon: Bot,
    title: "Daily AI Mentor",
    text: "Get strategic prompts, blockers surfaced, and next actions based on your current progress.",
  },
];

const steps = [
  ["Describe the idea", "Add your concept, audience, skills, and current stage in under two minutes."],
  ["Get a focused plan", "StartBuddy builds a validation path, business model, roadmap, and weekly priorities."],
  ["Execute with guidance", "Track progress, review decisions, and get AI recommendations as your startup evolves."],
];

const plans = [
  {
    name: "Free",
    price: "$0",
    note: "For testing one idea",
    features: ["1 active startup workspace", "Idea validation snapshot", "Basic roadmap", "Community access"],
  },
  {
    name: "Pro",
    price: "$19",
    note: "For serious solo builders",
    featured: true,
    features: ["Unlimited validations", "Execution dashboard", "Business model builder", "Daily AI mentor", "Pitch readiness tools"],
  },
  {
    name: "Team",
    price: "$49",
    note: "For small founding teams",
    features: ["3 team seats", "Shared startup workspace", "Team task ownership", "Weekly strategy reviews", "Priority support"],
  },
];

const faqs = [
  {
    q: "Is StartBuddy just another AI chat interface?",
    a: "No. It organizes AI guidance into structured founder workflows: validation, planning, execution, tracking, and investor preparation.",
  },
  {
    q: "Who is StartBuddy best for?",
    a: "It is built for students, solo founders, small teams, and side hustlers who need a practical operating system before they can afford a larger team.",
  },
  {
    q: "Can I use it before I have a complete idea?",
    a: "Yes. StartBuddy can compare rough ideas, pressure-test assumptions, and help you pick the concept with the strongest early signal.",
  },
  {
    q: "When will early access open?",
    a: "Waitlist members will receive staged access as new workspaces become available, with priority for active builders who share their current startup stage.",
  },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Section({ id, eyebrow, title, text, children, className }) {
  return (
    <section id={id} className={cn("relative px-5 py-20 sm:px-6 lg:px-8", className)}>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="mx-auto max-w-7xl"
      >
        {(eyebrow || title || text) && (
          <div className="mx-auto mb-12 max-w-3xl text-center">
            {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">{eyebrow}</p>}
            {title && <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>}
            {text && <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">{text}</p>}
          </div>
        )}
        {children}
      </motion.div>
    </section>
  );
}

function Button({ children, variant = "primary", className, ...props }) {
  return (
    <a
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-950",
        variant === "primary" && "bg-cyan-300 text-slate-950 shadow-[0_0_34px_rgba(103,232,249,0.25)] hover:bg-white",
        variant === "secondary" && "border border-white/15 bg-white/7 text-white hover:border-cyan-300/60 hover:bg-white/12",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8" aria-label="Main navigation">
        <a href="#" className="flex items-center gap-3 text-white" aria-label="StartBuddy home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-300 text-slate-950 shadow-[0_0_24px_rgba(103,232,249,0.35)]">
            <Rocket size={19} aria-hidden="true" />
          </span>
          <span className="text-lg font-semibold tracking-tight">StartBuddy</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-300 transition hover:text-white">
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button href="#waitlist" className="min-h-10 px-4">
            Get Early Access
          </Button>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/7 text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-slate-950/95 px-5 py-5 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-base font-medium text-slate-200">
                {link.label}
              </a>
            ))}
            <Button href="#waitlist" onClick={() => setOpen(false)} className="mt-2 w-full">
              Get Early Access
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

function DashboardMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      className="relative mx-auto mt-14 max-w-6xl"
      aria-label="StartBuddy dashboard preview"
    >
      <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-cyan-300/30 via-fuchsia-400/20 to-emerald-300/20 blur-2xl" />
      <div className="relative overflow-hidden rounded-[1.5rem] border border-white/15 bg-slate-900/80 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-300" />
            <span className="h-3 w-3 rounded-full bg-emerald-300" />
          </div>
          <div className="hidden rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300 sm:block">Workspace: Campus SaaS Launch</div>
        </div>

        <div className="grid gap-0 lg:grid-cols-[250px_1fr]">
          <aside className="hidden border-r border-white/10 bg-white/[0.03] p-5 lg:block">
            {["Validation", "Roadmap", "Business Model", "Execution", "Investor Prep"].map((item, index) => (
              <div
                key={item}
                className={cn(
                  "mb-2 rounded-xl px-3 py-3 text-sm",
                  index === 1 ? "bg-cyan-300 text-slate-950" : "text-slate-300 hover:bg-white/7"
                )}
              >
                {item}
              </div>
            ))}
          </aside>

          <div className="p-4 sm:p-6 lg:p-7">
            <div className="mb-6 grid gap-4 md:grid-cols-3">
              {[
                ["Launch Readiness", "74%", BarChart3],
                ["Validated Signals", "18", ClipboardCheck],
                ["Priority Tasks", "9", Zap],
              ].map(([label, value, Icon]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm text-slate-300">{label}</p>
                    <Icon size={18} className="text-cyan-300" aria-hidden="true" />
                  </div>
                  <p className="text-3xl font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-cyan-300">This week</p>
                    <h3 className="mt-1 text-xl font-semibold text-white">Roadmap priorities</h3>
                  </div>
                  <span className="rounded-full bg-emerald-300/15 px-3 py-1 text-xs font-medium text-emerald-200">On track</span>
                </div>
                {["Interview 12 target users", "Test landing page demand signal", "Finalize first paid offer"].map((task, index) => (
                  <div key={task} className="mb-3 flex items-center gap-3 rounded-xl bg-slate-950/45 p-3">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-cyan-300/15 text-sm font-semibold text-cyan-200">
                      {index + 1}
                    </span>
                    <span className="text-sm text-slate-200">{task}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-cyan-300/[0.08] p-5">
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-300 text-slate-950">
                    <BrainCircuit size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">AI Mentor</p>
                    <p className="text-xs text-slate-400">Strategic recommendation</p>
                  </div>
                </div>
                <p className="text-sm leading-7 text-slate-200">
                  Your highest leverage move is narrowing the ICP before adding features. Run three pricing interviews with student founders this week.
                </p>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-3/4 rounded-full bg-cyan-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-300/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.12),transparent_32%),linear-gradient(180deg,rgba(15,23,42,0)_0%,#020617_92%)]" />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-5xl text-center"
      >
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/7 px-4 py-2 text-sm text-slate-200 backdrop-blur">
          <Sparkles size={16} className="text-cyan-300" aria-hidden="true" />
          Built for founders moving from idea to launch
        </div>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
          Your AI Co-Founder for Building Startups That Win
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl">
          StartBuddy helps ambitious builders validate ideas, create business plans, manage execution, and make sharper startup decisions from one AI-powered workspace.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="#waitlist">
            Join Waitlist <ArrowRight size={18} aria-hidden="true" />
          </Button>
          <Button href="#demo" variant="secondary">
            <Play size={18} aria-hidden="true" /> Watch Demo
          </Button>
        </div>
      </motion.div>
      <DashboardMockup />
    </section>
  );
}

function SocialProof() {
  return (
    <section className="border-y border-white/10 bg-white/[0.03] px-5 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Trusted by ambitious builders</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {stats.map(([value, label]) => (
              <div key={label}>
                <p className="text-3xl font-semibold text-white">{value}</p>
                <p className="mt-1 text-sm text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {["FounderLab", "LaunchWeek", "Campus VC", "BuilderOS"].map((logo) => (
            <div key={logo} className="grid h-20 place-items-center rounded-2xl border border-white/10 bg-slate-900/70 px-4 text-sm font-semibold text-slate-300">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemSolution() {
  return (
    <>
      <Section
        id="problem"
        eyebrow="The founder bottleneck"
        title="Good builders do not fail because they lack ideas. They fail because the next decision is unclear."
        text="StartBuddy replaces scattered thinking with a practical system for choosing, planning, and executing the right work."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {problems.map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-white/[0.07]">
              <Lightbulb className="mb-5 text-cyan-300" size={24} aria-hidden="true" />
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="solution"
        eyebrow="The StartBuddy system"
        title="A single AI workspace for the work that happens before traction."
      >
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            ["Validate", "Pressure-test demand, customer pain, market timing, and positioning before building."],
            ["Plan", "Generate a credible business model, launch roadmap, and milestone sequence tied to your constraints."],
            ["Execute", "Manage weekly priorities, unblock decisions, and keep progress visible until launch."],
          ].map(([title, text], index) => (
            <div key={title} className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 p-7">
              <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-cyan-300/10" />
              <span className="mb-8 grid h-11 w-11 place-items-center rounded-xl bg-cyan-300 text-base font-bold text-slate-950">{index + 1}</span>
              <h3 className="text-2xl font-semibold text-white">{title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

function Features() {
  return (
    <Section
      id="features"
      eyebrow="Founder workflows"
      title="Everything you need to move from maybe to measurable progress."
      text="StartBuddy turns ambiguous founder work into clear decisions, structured artifacts, and daily execution momentum."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="group rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.08]">
            <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-cyan-300/12 text-cyan-300 transition group-hover:bg-cyan-300 group-hover:text-slate-950">
              <Icon size={23} aria-hidden="true" />
            </div>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function HowItWorks() {
  return (
    <Section id="how-it-works" eyebrow="How it works" title="Three steps from rough concept to focused execution.">
      <div className="grid gap-5 lg:grid-cols-3">
        {steps.map(([title, text], index) => (
          <div key={title} className="relative rounded-2xl border border-white/10 bg-slate-900/75 p-6">
            <div className="mb-8 flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-lg font-semibold text-slate-950">{index + 1}</span>
              {index < steps.length - 1 && <ArrowRight className="hidden text-cyan-300 lg:block" size={26} aria-hidden="true" />}
            </div>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Pricing() {
  return (
    <Section id="pricing" eyebrow="Pricing preview" title="Start free. Upgrade when StartBuddy becomes your founder operating system.">
      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              "rounded-2xl border p-6 transition duration-300 hover:-translate-y-1",
              plan.featured
                ? "border-cyan-300/70 bg-cyan-300 text-slate-950 shadow-[0_0_40px_rgba(103,232,249,0.22)]"
                : "border-white/10 bg-white/[0.05] text-white hover:border-cyan-300/35"
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                <p className={cn("mt-2 text-sm", plan.featured ? "text-slate-800" : "text-slate-400")}>{plan.note}</p>
              </div>
              {plan.featured && <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white">Most popular</span>}
            </div>
            <div className="mt-8 flex items-end gap-1">
              <span className="text-5xl font-semibold">{plan.price}</span>
              <span className={cn("pb-2 text-sm", plan.featured ? "text-slate-800" : "text-slate-400")}>/mo</span>
            </div>
            <ul className="mt-8 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm">
                  <Check size={18} className={plan.featured ? "text-slate-950" : "text-cyan-300"} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button href="#waitlist" variant={plan.featured ? "secondary" : "primary"} className={cn("mt-8 w-full", plan.featured && "border-slate-950/20 bg-slate-950 text-white hover:bg-slate-800")}>
              Join Waitlist
            </Button>
          </div>
        ))}
      </div>
    </Section>
  );
}

function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <Section id="faq" eyebrow="FAQ" title="Questions ambitious builders ask before joining.">
      <div className="mx-auto max-w-3xl divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05]">
        {faqs.map((item, index) => {
          const isOpen = active === index;
          return (
            <div key={item.q}>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cyan-300"
                onClick={() => setActive(isOpen ? -1 : index)}
                aria-expanded={isOpen}
              >
                {item.q}
                <ChevronDown className={cn("shrink-0 transition", isOpen && "rotate-180")} size={20} aria-hidden="true" />
              </button>
              {isOpen && <p className="px-5 pb-5 text-sm leading-7 text-slate-300">{item.a}</p>}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function FinalCTA() {
  return (
    <section id="waitlist" className="px-5 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="mx-auto max-w-5xl overflow-hidden rounded-[1.75rem] border border-white/15 bg-gradient-to-br from-cyan-300/16 via-white/[0.06] to-fuchsia-400/12 p-6 text-center shadow-2xl shadow-black/30 sm:p-10 lg:p-14"
      >
        <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-cyan-300 text-slate-950">
          <CircleDollarSign size={28} aria-hidden="true" />
        </div>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">Build with direction before the market charges tuition.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300">
          Join the early access list and get first access to StartBuddy workspaces, launch templates, and founder strategy workflows.
        </p>
        <form className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row" aria-label="Join StartBuddy waitlist">
          <label htmlFor="email" className="sr-only">
            Email address
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="founder@example.com"
            className="min-h-13 flex-1 rounded-full border border-white/12 bg-slate-950/70 px-5 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
          />
          <button
            type="submit"
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-cyan-300 px-6 text-sm font-semibold text-slate-950 transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-950"
          >
            Get Early Access <ArrowRight size={18} aria-hidden="true" />
          </button>
        </form>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#" className="flex items-center gap-3 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-300 text-slate-950">
              <Rocket size={19} aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold">StartBuddy</span>
          </a>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">AI-powered startup guidance for builders turning intent into execution.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
          {["Product", "Pricing", "Privacy", "Terms", "X", "LinkedIn"].map((link) => (
            <a key={link} href="#" className="transition hover:text-white">
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <Navbar />
      <Hero />
      <SocialProof />
      <ProblemSolution />
      <Features />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
