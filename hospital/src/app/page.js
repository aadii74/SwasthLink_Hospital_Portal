"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  HeartPulse,
  Stethoscope,
  FileHeart,
  Users,
  Building2,
  LockKeyhole,
  CheckCircle2,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronRight,
  Share2,
  ClipboardList,
  Hospital,
  HeartHandshake,
} from "lucide-react";

const galleryImages = [
  {
    image:
      "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=900&q=85",
    title: "Modern Healthcare Facilities",
    category: "Hospitals",
  },
  {
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85",
    title: "Dedicated Medical Professionals",
    category: "Our Doctors",
  },
  {
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85",
    title: "Better Care Through Technology",
    category: "Digital Healthcare",
  },
  {
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=85",
    title: "Compassionate Patient Care",
    category: "Patient Care",
  },
  {
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85",
    title: "Healthcare Professionals",
    category: "Medical Team",
  },
  {
    image:
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=85",
    title: "A Healthier Tomorrow",
    category: "Healthcare Facilities",
  },
];

const features = [
  {
    icon: FileHeart,
    title: "Digital Health Records",
    description:
      "Keep patient medical records organized and accessible to authorized healthcare professionals.",
    color: "blue",
  },
  {
    icon: Stethoscope,
    title: "Doctor Management",
    description:
      "Manage hospital doctors and maintain an organized healthcare team from one dashboard.",
    color: "teal",
  },
  {
    icon: ClipboardList,
    title: "Digital Prescriptions",
    description:
      "Create, manage and maintain patient prescriptions and medical documentation.",
    color: "purple",
  },
  {
    icon: ShieldCheck,
    title: "Patient-Controlled Access",
    description:
      "Request patient permission before accessing or sharing protected health information.",
    color: "green",
  },
  {
    icon: Share2,
    title: "Hospital Collaboration",
    description:
      "Support authorized medical record sharing between hospitals with patient consent.",
    color: "orange",
  },
  {
    icon: LockKeyhole,
    title: "Privacy & Security",
    description:
      "Build healthcare workflows around access control, confidentiality and accountability.",
    color: "indigo",
  },
];

const steps = [
  {
    number: "01",
    icon: Building2,
    title: "Register Your Hospital",
    description:
      "Create a hospital account and submit the required institutional details.",
  },
  {
    number: "02",
    icon: Users,
    title: "Manage Your Medical Team",
    description:
      "Add doctors and organize your hospital's patient care activities.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Request Patient Permission",
    description:
      "Request consent before accessing records or sharing information with another hospital.",
  },
  {
    number: "04",
    icon: FileHeart,
    title: "Maintain Health Records",
    description:
      "Manage patient records and prescriptions through your hospital workspace.",
  },
];

function Logo() {
  return (
    <Link
      href="/"
      aria-label="SwasthLink home"
      className="flex shrink-0 items-center gap-2.5"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-teal-400 text-white shadow-md shadow-blue-100">
        <Activity size={29} strokeWidth={2.5} />
      </div>

      <div>
        <div className="text-[25px] font-extrabold leading-none tracking-tight">
          <span className="text-blue-600">Swasth</span>
          <span className="text-teal-500">Link</span>
        </div>

        <p className="mt-1 text-[11px] font-medium tracking-wide text-slate-500">
          Your Health, Everywhere
        </p>
      </div>
    </Link>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-700">
        <Activity size={15} />
        {eyebrow}
      </span>

      <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#10145f] sm:text-4xl lg:text-[42px]">
        {title}
      </h2>

      <p className="mt-4 text-base leading-7 text-slate-500 sm:text-lg">
        {description}
      </p>
    </div>
  );
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-800">
      {/* ================= HEADER ================= */}

      <header className="sticky top-0 z-50 border-b border-blue-50 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Logo />

          <nav className="hidden items-center gap-7 lg:flex">
            <a
              href="#home"
              className="text-sm font-semibold text-blue-600"
            >
              Home
            </a>

            <a
              href="#about"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              About Us
            </a>

            <a
              href="#services"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              Services
            </a>

            <a
              href="#gallery"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              Gallery
            </a>

            <a
              href="#how-it-works"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              How It Works
            </a>

            <a
              href="#contact"
              className="text-sm font-medium text-slate-600 transition hover:text-blue-600"
            >
              Contact
            </a>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/auth/login"
              className="rounded-xl px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
            >
              Login
            </Link>

            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700"
            >
              Register Hospital
              <ArrowRight size={17} />
            </Link>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-xl lg:hidden">
            <nav className="flex flex-col gap-1">
              {[
                ["Home", "#home"],
                ["About Us", "#about"],
                ["Services", "#services"],
                ["Gallery", "#gallery"],
                ["How It Works", "#how-it-works"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={closeMenu}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                >
                  {label}
                </a>
              ))}

              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                <Link
                  href="/auth/login"
                  onClick={closeMenu}
                  className="rounded-xl border border-blue-200 px-4 py-3 text-center text-sm font-bold text-blue-700"
                >
                  Login
                </Link>

                <Link
                  href="/auth/register"
                  onClick={closeMenu}
                  className="rounded-xl bg-blue-600 px-3 py-3 text-center text-sm font-bold text-white"
                >
                  Register
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* ================= HERO SECTION ================= */}

      <section
        id="home"
        className="relative isolate bg-gradient-to-br from-[#eff8ff] via-white to-[#e8fbf7]"
      >
        <div className="absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" />

        <div className="absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-teal-200/30 blur-3xl" />

        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:px-12 lg:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/90 px-4 py-2.5 shadow-sm">
              <span className="flex h-2.5 w-2.5 rounded-full bg-teal-500" />
              <span className="text-xs font-bold tracking-wide text-blue-800 sm:text-sm">
                DIGITAL HEALTHCARE ECOSYSTEM
              </span>
            </div>

            <h1 className="mt-7 max-w-2xl text-[42px] font-extrabold leading-[1.1] tracking-tight text-[#10145f] sm:text-5xl lg:text-[62px]">
              Empowering Hospitals for a{" "}
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-teal-500 bg-clip-text text-transparent">
                Healthier India.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Connecting healthcare institutions through digital health
              records, organized medical workflows and consent-based
              information sharing.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/auth/register"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Register Your Hospital
                <ArrowRight size={19} />
              </Link>

              <a
                href="#about"
                className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-7 py-4 font-bold text-blue-800 transition hover:border-blue-400 hover:bg-blue-50"
              >
                Explore SwasthLink
                <ArrowUpRight size={19} />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
              {[
                "Patient consent first",
                "Organized health records",
                "Hospital collaboration",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-slate-600"
                >
                  <CheckCircle2
                    size={17}
                    className="shrink-0 text-teal-600"
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[650px] lg:ml-auto">
            <div className="absolute -inset-4 rounded-[35px] bg-gradient-to-br from-blue-200/50 to-teal-200/50 blur-2xl" />

            <div className="relative overflow-hidden rounded-[28px] border border-white bg-white p-2 shadow-2xl shadow-blue-200/60">
              <img
                src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1400&q=90"
                alt="Modern hospital building"
                className="h-[330px] w-full rounded-[22px] object-cover sm:h-[420px] lg:h-[470px]"
              />

              <div className="absolute inset-x-2 bottom-2 rounded-b-[22px] bg-gradient-to-t from-[#071b46]/95 via-[#071b46]/65 to-transparent px-6 pb-7 pt-24 sm:px-8">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">
                      Connected Healthcare
                    </span>

                    <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                      Better Care.
                      <br />
                      Brighter Tomorrows.
                    </h2>
                  </div>

                  <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-md sm:flex">
                    <HeartPulse size={31} />
                  </div>
                </div>
              </div>

              <div className="absolute right-5 top-5 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 p-3.5 shadow-lg sm:right-7 sm:top-7 sm:p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <ShieldCheck size={25} />
                </div>

                <div>
                  <p className="text-sm font-bold text-[#10145f]">
                    Consent First
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Patient-focused access
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}

      <section id="about" className="scroll-mt-24 bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1300px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12">
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="overflow-hidden rounded-[28px]">
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1100&q=85"
                alt="Medical professional working in healthcare"
                className="h-[350px] w-full object-cover sm:h-[440px]"
                loading="lazy"
              />
            </div>

            <div className="absolute -bottom-7 right-3 max-w-[280px] rounded-2xl border border-blue-50 bg-white p-5 shadow-xl sm:right-0 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <HeartHandshake size={27} />
                </div>

                <div>
                  <p className="font-bold text-[#10145f]">Connected Care</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Collaboration with consent
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 lg:pt-0">
            <span className="inline-flex rounded-full bg-teal-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-teal-700">
              About SwasthLink
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#10145f] sm:text-4xl lg:text-[43px]">
              One Connected Ecosystem for Better Healthcare.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              SwasthLink is designed to help hospitals organize patient
              records, manage doctors, maintain prescriptions and coordinate
              authorized medical information sharing.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              The platform places patient permission at the center of record
              access and sharing workflows, helping healthcare institutions
              work together more effectively.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Organized hospital and patient records",
                "Doctor and prescription management",
                "Permission-based medical record sharing",
                "A centralized hospital workspace",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-teal-600"
                  />

                  <p className="font-medium text-slate-700">{item}</p>
                </div>
              ))}
            </div>

            <Link
              href="/auth/register"
              className="mt-8 inline-flex items-center gap-2 font-bold text-blue-600 transition hover:gap-3"
            >
              Join the SwasthLink Network
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}

      <section
        id="services"
        className="scroll-mt-24 bg-[#f4f9ff] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Our Capabilities"
            title="Healthcare Management, Made Simpler."
            description="Purpose-built workflows to help hospitals organize information, coordinate care and manage patient records."
          />

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {features.map(({ icon: Icon, title, description, color }) => {
              const iconStyles = {
                blue: "bg-blue-50 text-blue-600",
                teal: "bg-teal-50 text-teal-600",
                purple: "bg-purple-50 text-purple-600",
                green: "bg-emerald-50 text-emerald-600",
                orange: "bg-orange-50 text-orange-600",
                indigo: "bg-indigo-50 text-indigo-600",
              };

              return (
                <article
                  key={title}
                  className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50 sm:p-7"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${iconStyles[color]}`}
                  >
                    <Icon size={29} strokeWidth={2} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-[#10145f]">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {description}
                  </p>

                  <a
                    href="#how-it-works"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition group-hover:gap-3"
                  >
                    Learn how it works
                    <ChevronRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section
        id="how-it-works"
        className="scroll-mt-24 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Simple Workflow"
            title="From Registration to Connected Care."
            description="A straightforward workflow for hospital onboarding, medical team management and consent-based records."
          />

          <div className="relative grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-9 hidden h-px border-t-2 border-dashed border-blue-200 xl:block" />

            {steps.map(({ number, icon: Icon, title, description }) => (
              <article
                key={number}
                className="relative rounded-2xl border border-blue-50 bg-[#f9fbff] p-6 text-center sm:p-7"
              >
                <div className="relative z-10 mx-auto flex h-[72px] w-[72px] items-center justify-center rounded-2xl border-4 border-white bg-blue-600 text-white shadow-lg shadow-blue-100">
                  <Icon size={30} />
                </div>

                <p className="mt-5 text-xs font-extrabold tracking-[0.18em] text-teal-600">
                  STEP {number}
                </p>

                <h3 className="mt-3 text-lg font-bold text-[#10145f]">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/auth/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
            >
              Get Started Today
              <ArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= GALLERY SECTION ================= */}

      <section
        id="gallery"
        className="scroll-mt-24 bg-[#f4f9ff] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Healthcare Gallery"
            title="A Closer Look at Better Healthcare."
            description="Explore the people, facilities and healthcare environments that inspire a more connected medical ecosystem."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((item, index) => (
              <article
                key={item.title}
                className={`group relative isolate overflow-hidden rounded-2xl bg-slate-200 ${
                  index === 0 || index === 5 ? "lg:row-span-1" : ""
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-[280px] w-full object-cover transition duration-700 group-hover:scale-110 sm:h-[320px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#061739]/90 via-[#061739]/10 to-transparent opacity-90 transition group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="inline-flex rounded-full border border-white/20 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                    {item.category}
                  </span>

                  <div className="mt-3 flex items-end justify-between gap-3">
                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                      {item.title}
                    </h3>

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition group-hover:bg-white group-hover:text-blue-700">
                      <ArrowUpRight size={21} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            Illustrative healthcare photography. Images are loaded from
            external image URLs.
          </p>
        </div>
      </section>

      {/* ================= PRIVACY SECTION ================= */}

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
          <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#10145f] via-[#153a85] to-[#087c91] px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
            <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />

            <div className="absolute -right-5 -top-12 h-56 w-56 rounded-full border border-white/10" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-teal-200">
                  <ShieldCheck size={16} />
                  Patient-Centered Approach
                </span>

                <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[43px]">
                  Your Health Records. Your Permission.
                </h2>

                <p className="mt-5 max-w-xl leading-8 text-blue-100">
                  SwasthLink is designed around permission-based medical record
                  access and sharing. Hospitals can request authorization
                  before accessing or sharing patient information through the
                  platform&apos;s intended workflows.
                </p>

                <p className="mt-3 text-sm leading-6 text-blue-200">
                  Actual access controls and consent enforcement depend on the
                  implemented backend.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="/auth/register"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 font-bold text-blue-800 transition hover:bg-blue-50"
                >
                  Register Hospital
                  <ArrowRight size={19} />
                </Link>

                <Link
                  href="/auth/login"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-4 font-bold text-white transition hover:bg-white/15"
                >
                  Hospital Login
                  <ArrowRight size={19} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}

      <section
        id="contact"
        className="scroll-mt-24 bg-[#f4f9ff] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Get in Touch"
            title="Let's Build Better Healthcare Together."
            description="Interested in joining SwasthLink? Start by registering your hospital or sign in to your existing account."
          />

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-blue-50 bg-white p-7 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Hospital size={28} />
              </div>

              <h3 className="mt-4 font-bold text-[#10145f]">
                Hospital Registration
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Start the onboarding process for your healthcare institution.
              </p>

              <Link
                href="/auth/register"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
              >
                Register Now
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="rounded-2xl border border-blue-50 bg-white p-7 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                <LockKeyhole size={28} />
              </div>

              <h3 className="mt-4 font-bold text-[#10145f]">
                Existing Hospital
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Access your hospital workspace using your registered account.
              </p>

              <Link
                href="/auth/login"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
              >
                Login Now
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="rounded-2xl border border-blue-50 bg-white p-7 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-purple-600">
                <HeartPulse size={28} />
              </div>

              <h3 className="mt-4 font-bold text-[#10145f]">Our Mission</h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Support a more connected healthcare ecosystem through digital
                workflows.
              </p>

              <a
                href="#about"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
              >
                Learn More
                <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="bg-[#0c1744] text-white">
        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
            <div>
              <div className="inline-flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-teal-400 text-white">
                  <Activity size={30} />
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold">
                    <span className="text-blue-300">Swasth</span>
                    <span className="text-teal-300">Link</span>
                  </h2>

                  <p className="text-xs text-blue-200">
                    Your Health, Everywhere
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-sm text-sm leading-7 text-blue-100/70">
                Connecting healthcare institutions through digital health
                records, organized workflows and patient-centered information
                sharing.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 text-sm text-teal-200">
                <HeartPulse size={17} />
                Better Care, Brighter Tomorrows
              </div>
            </div>

            <div>
              <h3 className="font-bold text-white">Quick Links</h3>

              <ul className="mt-5 space-y-3 text-sm text-blue-100/70">
                <li>
                  <a href="#home" className="transition hover:text-white">
                    Home
                  </a>
                </li>

                <li>
                  <a href="#about" className="transition hover:text-white">
                    About Us
                  </a>
                </li>

                <li>
                  <a href="#services" className="transition hover:text-white">
                    Our Services
                  </a>
                </li>

                <li>
                  <a href="#gallery" className="transition hover:text-white">
                    Gallery
                  </a>
                </li>

                <li>
                  <a href="#contact" className="transition hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white">For Hospitals</h3>

              <ul className="mt-5 space-y-3 text-sm text-blue-100/70">
                <li>
                  <Link
                    href="/auth/login"
                    className="transition hover:text-white"
                  >
                    Hospital Login
                  </Link>
                </li>

                <li>
                  <Link
                    href="/auth/register"
                    className="transition hover:text-white"
                  >
                    Register Hospital
                  </Link>
                </li>

                <li>
                  <Link
                    href="/auth/forgot-password"
                    className="transition hover:text-white"
                  >
                    Forgot Password
                  </Link>
                </li>

                <li>
                  <a href="#services" className="transition hover:text-white">
                    Hospital Services
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white">Contact & Support</h3>

              <div className="mt-5 space-y-4 text-sm text-blue-100/70">
                <div className="flex items-start gap-3">
                  <Mail
                    size={18}
                    className="mt-0.5 shrink-0 text-teal-300"
                  />

                  <span>Contact details will be published here.</span>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    size={18}
                    className="mt-0.5 shrink-0 text-teal-300"
                  />

                  <span>India</span>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    size={18}
                    className="mt-0.5 shrink-0 text-teal-300"
                  />

                  <span>Digital healthcare, wherever you are.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer bottom */}
          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-6 text-blue-100/60">
              © 2026 SwasthLink. All rights reserved.
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-blue-100/60">
              <a href="#contact" className="hover:text-white">
                Contact
              </a>

              <a href="#about" className="hover:text-white">
                About SwasthLink
              </a>

              <Link href="/auth/login" className="hover:text-white">
                Hospital Portal
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
