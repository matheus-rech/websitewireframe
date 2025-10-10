import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
// keep your data imports; no UI components imported
import { practitioner, testimonials, stats } from "../data/healthcareData";
import { imageAssets } from "../utils/images";

/**
 * Single-file About page
 * - Animated gradient hero with floating sparkles
 * - Glass cards + subtle parallax image
 * - Scroll-reveal sections
 * - Count-up stats
 * - Touch-friendly horizontal testimonials
 * - Sticky bottom CTA on mobile
 * - No external UI component imports
 */

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Hero />
      <AboutBio />
      <Qualifications />
      <Specializations />
      <Experience />
      <Testimonials />
      <LangAvailability />
      <CTA />
      <StickyMobileCTA />
    </div>
  );
}

/* ----------------------------- Hero Section ----------------------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* animated gradient backdrop */}
      <motion.div
        aria-hidden
        className="absolute inset-0"
        initial={{ opacity: 0.6, backgroundPosition: "0% 50%" }}
        animate={{ opacity: 1, backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage:
            "radial-gradient(1200px 600px at 10% -10%, #3b82f6 25%, transparent), radial-gradient(800px 400px at 90% 10%, #06b6d4 20%, transparent), linear-gradient(120deg, #0ea5e9, #2563eb)",
          backgroundSize: "200% 200%, 200% 200%, 200% 200%",
          filter: "saturate(1.1) hue-rotate(-6deg)",
        }}
      />
      {/* subtle grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg opacity='0.08' xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cpath d='M0 39.5h40M39.5 0v40' stroke='white'/%3E%3C/svg%3E")`
        }}
      ></div>

      <div className="relative container mx-auto px-4 pt-20 pb-16 lg:pt-28 lg:pb-24 text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="inline-flex items-center rounded-full border border-white/40 px-3 py-1 text-sm/6 backdrop-blur">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-300" />
              Leading Neurosurgeon
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              {practitioner.name}
            </h1>
            <p className="mt-4 text-lg text-white/85">{practitioner.title}</p>

            <div className="mt-5 flex items-center gap-3 text-white/90">
              <StarRating />
              <span className="text-white/80">
                {practitioner.rating}/5 ({practitioner.reviewCount} reviews)
              </span>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <HeroButton className="bg-white text-blue-700 hover:bg-white/90">
                Book Consultation
              </HeroButton>
              <HeroButton variant="ghost" className="ring-1 ring-inset ring-white/60 text-white hover:bg-white/10">
                View Credentials
              </HeroButton>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              <Pill>Compassionate Care</Pill>
              <Pill>Minimally Invasive</Pill>
              <Pill>Evidence-Based</Pill>
            </div>
          </motion.div>

          {/* Right: Image + Badges */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.98, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              whileHover={{ rotate: -1.5, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/20"
            >
              <img
                src={imageAssets.doctor.portrait}
                alt={`${practitioner.name} - Leading Neurosurgeon`}
                className="h-full w-full object-cover"
              />
              {/* Glow */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent" />
            </motion.div>

            {/* Floating badges */}
            <motion.div
              className="absolute -top-3 right-2 flex flex-col gap-2"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 160, damping: 16 }}
            >
              <BadgeGlass>🥇 Gold Medalist</BadgeGlass>
              <BadgeGlass>🧠 {stats.procedures} Surgeries</BadgeGlass>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ About Bio ------------------------------- */
function AboutBio() {
  return (
    <Section>
      <SectionHeading>About {practitioner.name.split(" ")[0]}</SectionHeading>
      <div className="mx-auto max-w-4xl text-gray-700">
        <p className="text-xl leading-relaxed">{practitioner.bio}</p>
        <p className="mt-6">
          With over <strong>{stats.yearsOfExperience} years</strong> of experience in neurosurgery,{" "}
          {practitioner.name} has established himself as one of Hyderabad&apos;s most trusted
          neurosurgeons. His commitment to excellence is reflected in his academic achievements, having secured gold
          medals in both MBBS and MS degrees, and topping the MCh Neurosurgery examination.
        </p>
        <p className="mt-6">
          His philosophy centers on <em>&quot;{practitioner.philosophy}&quot;</em> — every patient deserves access to
          world-class neurological care delivered with empathy and cutting-edge medical technology.
        </p>
      </div>
    </Section>
  );
}

/* --------------------------- Qualifications ----------------------------- */
function Qualifications() {
  return (
    <Section alt>
      <SectionHeading>Education &amp; Qualifications</SectionHeading>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
        {practitioner.qualifications.map((q: string, i: number) => (
          <GlassCard key={i}>
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                {/* check icon */}
                <svg className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16Zm3.707-9.707a1 1 0 00-1.414-1.414L9 10.172 7.707 8.879a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold">{q}</h3>
                <p className="mt-1 text-sm text-gray-600">
                  {q.includes("Gold Medalist")
                    ? "Awarded for academic excellence"
                    : q.includes("MRCS")
                    ? "Royal College of Surgeons of Edinburgh"
                    : q.includes("MCh")
                    ? "Examination Topper - Advanced Neurosurgical Training"
                    : q.includes("DNB")
                    ? "Diplomate of National Board"
                    : q.includes("FINR")
                    ? "Fellowship in Interventional Neuroradiology"
                    : "Professional medical qualification"}
                </p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}

/* --------------------------- Specializations ---------------------------- */
function Specializations() {
  return (
    <Section>
      <SectionHeading>Areas of Expertise</SectionHeading>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {practitioner.specializations.map((s: string, i: number) => (
          <motion.div
            key={i}
            initial={{ y: 18, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="group rounded-2xl border border-gray-200 p-5 shadow-sm transition hover:shadow-lg"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-600 text-white">
                <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4A1 1 0 014.707 9.293L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold">{s}</h3>
                <p className="mt-1 text-sm text-gray-600">
                  {s.includes("Microvascular")
                    ? "Advanced microsurgical techniques for complex vascular procedures"
                    : s.includes("Neuro-oncology")
                    ? "Comprehensive brain tumor treatment and skull base surgery"
                    : s.includes("Minimally invasive")
                    ? "Endoscopic and microscopic spine surgery techniques"
                    : s.includes("Functional")
                    ? "Deep brain stimulation and chronic pain management"
                    : s.includes("Neurotrauma")
                    ? "24/7 emergency neurosurgical care and trauma management"
                    : "Mechanical thrombectomy and endovascular stroke intervention"}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* --------------------------- Experience Stats --------------------------- */
function Experience() {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-cyan-600 py-16 text-white">
      <div className="container mx-auto px-4">
        <SectionHeading light>Experience &amp; Achievements</SectionHeading>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 text-center md:grid-cols-4">
          <Stat label="Successful Surgeries" value={toNumber(stats.procedures)} />
          <Stat label="Years Experience" value={toNumber(stats.yearsOfExperience)} />
          <Stat label="Success Rate" suffix="%" value={toNumber(String(stats.successRate).replace('%',''))} />
          <Stat label="Patients Served" value={toNumber(stats.patientsServed)} />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------- Testimonials ------------------------------ */
function Testimonials() {
  return (
    <Section alt>
      <SectionHeading>What Patients Say</SectionHeading>
      <p className="mx-auto mb-10 max-w-2xl text-center text-gray-600">
        Real experiences from patients who have received care from {practitioner.name}
      </p>

      {/* touch-friendly horizontal scroller with snap */}
      <div className="mx-auto max-w-6xl">
        <div className="flex gap-6 overflow-x-auto pb-2 snap-x snap-mandatory">
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="snap-start shrink-0 basis-[calc(100%-2rem)] rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:basis-[calc(50%-0.75rem)]"
            >
              <div className="mb-3 flex items-center gap-2">
                <StarIcons />
                {t.verified && (
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                    Verified Patient
                  </span>
                )}
              </div>
              <blockquote className="text-gray-700">“{t.text}”</blockquote>
              <div className="mt-5 border-t pt-4 flex items-center justify-between">
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.service}</div>
                </div>
                <span className="text-xs text-gray-400">{t.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ----------------------- Languages & Availability ----------------------- */
function LangAvailability() {
  return (
    <Section>
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
        <GlassCard>
          <h3 className="text-lg font-semibold">Languages Spoken</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {practitioner.languages.map((lang: string, i: number) => (
              <span
                key={i}
                className="rounded-full border border-gray-300 bg-white px-3 py-1 text-sm text-gray-700"
              >
                {lang}
              </span>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-semibold">Availability</h3>
          <p className="mt-3 text-gray-600">{practitioner.availability}</p>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Currently Accepting Patients
          </span>
        </GlassCard>
      </div>
    </Section>
  );
}

/* --------------------------------- CTA ---------------------------------- */
function CTA() {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-cyan-600 py-20 text-white">
      <div className="container mx-auto px-4 text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold">Schedule Your Consultation Today</h2>
          <p className="mt-4 text-lg text-white/90">
            Take the first step towards better neurological health. {practitioner.name} is ready to provide you with
            expert care and personalized treatment.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <HeroButton className="bg-white text-blue-700 hover:bg-white/90">Book Appointment</HeroButton>
            <HeroButton variant="ghost" className="ring-1 ring-inset ring-white/60 text-white hover:bg-white/10">
              Call +91-9381794243
            </HeroButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- Sticky Mobile CTA -------------------------- */
function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-3 z-40 px-3 sm:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between rounded-2xl bg-white/90 p-2 shadow-xl backdrop-blur">
        <div className="pl-2">
          <div className="text-sm font-semibold">Book a Consultation</div>
          <div className="text-xs text-gray-500">Expert neurosurgical care</div>
        </div>
        <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white active:scale-[0.99]">
          Book Now
        </button>
      </div>
    </div>
  );
}

/* =============================== UI Bits ================================ */

function Section({ children, alt = false }: React.PropsWithChildren<{ alt?: boolean }>) {
  return (
    <section className={alt ? "bg-gray-50 py-16" : "py-16"}>
      <div className="container mx-auto px-4">{children}</div>
    </section>
  );
}

function SectionHeading({ children, light = false }: React.PropsWithChildren<{ light?: boolean }>) {
  return (
    <motion.h2
      initial={{ y: 18, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className={`mx-auto mb-10 text-center text-3xl font-bold sm:text-4xl ${
        light ? "text-white" : "text-gray-900"
      }`}
    >
      {children}
    </motion.h2>
  );
}

function HeroButton({
  children,
  className = "",
  variant = "solid",
}: React.PropsWithChildren<{ className?: string; variant?: "solid" | "ghost" }>) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition active:scale-[0.99]";
  const variants = {
    solid: "bg-white text-blue-700 hover:bg-white/90",
    ghost: "bg-transparent text-white hover:bg-white/10",
  } as const;
  return <button className={`${base} ${variants[variant]} ${className}`}>{children}</button>;
}

function Pill({ children }: React.PropsWithChildren) {
  return (
    <span className="rounded-full border border-white/40 bg-white/10 px-3 py-1 text-sm text-white backdrop-blur">
      {children}
    </span>
  );
}

function BadgeGlass({ children }: React.PropsWithChildren) {
  return (
    <motion.span
      whileHover={{ y: -2 }}
      className="inline-flex items-center rounded-xl bg-white/20 px-3 py-1 text-sm font-medium text-white shadow backdrop-blur"
    >
      {children}
    </motion.span>
  );
}

function GlassCard({ children }: React.PropsWithChildren) {
  return (
    <motion.div
      initial={{ y: 16, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl border border-gray-200 bg-white/90 p-6 shadow-sm backdrop-blur"
    >
      {children}
    </motion.div>
  );
}

function StarRating() {
  return (
    <div className="flex items-center text-yellow-300">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function StarIcons() {
  return (
    <div className="flex text-yellow-400">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/* ------------------------------- Counters ------------------------------- */
function Stat({ label, value, suffix = "" }: { label: string; value: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const target = Math.max(0, value);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf: number;
    const start = performance.now();
    const duration = 1200;

    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.floor(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  const formatted = useMemo(() => formatNumber(display), [display]);

  return (
    <div ref={ref}>
      <div className="text-3xl font-bold sm:text-4xl">{formatted}{suffix}</div>
      <div className="mt-1 text-white/85">{label}</div>
    </div>
  );
}

/* ------------------------------ Utilities ------------------------------- */
function toNumber(n: string | number) {
  if (typeof n === "number") return n;
  const clean = Number(String(n).replace(/[^\d.]/g, ""));
  return Number.isFinite(clean) ? clean : 0;
}

function formatNumber(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return `${n}`;
}

export default AboutPage;
