
import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Target,
  Eye,
  HeartHandshake,
  Lightbulb,
  Users,
  Wallet,
  TrendingUp,
  CheckCircle2,
  ChartNoAxesCombined,
  Landmark,
  FileCheck2,
  MoveRight,
  ChevronRight,
} from "lucide-react";

const AboutUs = () => {
  const values = [
    {
      icon: ShieldCheck,
      title: "Transparency",
      description: "We believe in clear information and straightforward financial guidance.",
    },
    {
      icon: HeartHandshake,
      title: "Customer First",
      description: "We understand individual financial needs and focus on a convenient experience.",
    },
    {
      icon: Lightbulb,
      title: "Smart Solutions",
      description: "We use technology and useful digital tools to simplify financial exploration.",
    },
    {
      icon: Users,
      title: "Trust & Support",
      description: "We aim to provide a dependable experience built around clarity and trust.",
    },
  ];

  const features = [
    {
      icon: Wallet,
      title: "Multiple Loan Options",
      description: "Explore personal loans, home loans and loans against property.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Simplified Information",
      description: "Understand financial options through accessible information and tools.",
    },
    {
      icon: ShieldCheck,
      title: "Informed Decisions",
      description: "Review important loan details before moving forward.",
    },
  ];

  const process = [
    {
      icon: Wallet,
      title: "Explore Options",
      description: "Discover available loan categories.",
    },
    {
      icon: Eye,
      title: "Understand Information",
      description: "Review important financial details.",
    },
    {
      icon: CheckCircle2,
      title: "Make Informed Choices",
      description: "Move forward with better understanding.",
    },
  ];

  return (
    <main className="overflow-hidden bg-[#FCFCF7] text-[#103B29]">

      {/* HERO SECTION */}

      <section className="relative overflow-hidden bg-[#F6F7EF]">

        <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#E2EEDC] blur-3xl opacity-70" />

        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#EAF1DF] blur-3xl" />

        <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-5 pb-14 pt-14 sm:px-10 lg:grid-cols-2 lg:px-16 lg:pb-16 lg:pt-20">

          {/* LEFT CONTENT */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="relative z-10"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#D6A91F]" />
              <span className="text-xs font-bold tracking-wide text-[#977510]">
                About EkPaisa
              </span>
            </div>

            <h1 className="max-w-xl text-4xl font-bold leading-[1.13] tracking-tight sm:text-5xl lg:text-[60px]">
              A Better Way to
              <span className="block text-[#087A3D]">
                Explore Finance.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-sm leading-7 text-[#53665A] sm:text-base sm:leading-8">
              At EkPaisa, we believe understanding financial options
              should be simple. Our platform brings loan information
              together to help you make informed decisions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">

              <Link
                to="/personal-loan"
                className="group inline-flex items-center gap-3 rounded-full bg-[#064B32] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-950/10 transition hover:bg-[#087A3D]"
              >
                Explore Loan Options
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#173D2B] hover:text-[#087A3D]"
              >
                Learn More
                <ChevronRight size={16} />
              </Link>

            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#DDE5D7] pt-6">

              {["Transparency", "Accessibility", "Simplicity"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#087A3D]" />
                  <span className="text-xs font-semibold text-[#66766A]">
                    {item}
                  </span>
                </div>
              ))}

            </div>
          </motion.div>


          {/* RIGHT FINANCIAL ILLUSTRATION */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75 }}
            className="relative mx-auto flex min-h-[390px] w-full max-w-[560px] items-center justify-center sm:min-h-[470px]"
          >

            {/* Background shapes */}

            <div className="absolute right-0 top-5 h-[340px] w-[340px] rounded-full bg-[#E5EFDC]" />

            <div className="absolute bottom-4 right-0 h-52 w-full rounded-[50%] bg-gradient-to-r from-[#D8E9D0] to-[#087A3D]/20" />

            <div className="absolute right-0 top-0 h-52 w-52 rounded-bl-[100%] bg-[#087A3D]" />

            <div className="absolute bottom-0 left-3 h-40 w-40 rounded-full bg-[#C8DFC0]/70" />

            {/* Dashboard */}

            <div className="relative z-10 w-[83%] rotate-[-3deg] rounded-2xl border border-[#E5EADD] bg-white p-5 shadow-[0_25px_60px_rgba(15,65,39,0.16)] sm:p-7">

              <div className="flex items-center justify-between">

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#8A998B]">
                    Financial Overview
                  </p>
                  <h3 className="mt-1 text-xl font-bold">
                    Financial Clarity
                  </h3>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E6F3E5] text-[#087A3D]">
                  <ChartNoAxesCombined size={23} />
                </div>

              </div>

              <div className="mt-7 flex items-center justify-between">

                <div>
                  <p className="text-xs text-[#8A998B]">
                    Explore possibilities
                  </p>
                  <p className="mt-1 text-2xl font-bold text-[#087A3D]">
                    Smarter Choices
                  </p>
                </div>

                <span className="rounded-full bg-[#E8F4E6] px-3 py-1 text-[10px] font-bold text-[#087A3D]">
                  EkPaisa
                </span>

              </div>

              {/* Chart */}

              <div className="relative mt-6 h-36 overflow-hidden rounded-xl bg-[#F4F8F0] px-4 pt-5">

                <div className="absolute inset-x-4 top-8 border-t border-dashed border-[#D9E5D4]" />
                <div className="absolute inset-x-4 top-16 border-t border-dashed border-[#D9E5D4]" />
                <div className="absolute inset-x-4 top-24 border-t border-dashed border-[#D9E5D4]" />

                <svg
                  viewBox="0 0 400 120"
                  className="relative z-10 h-full w-full"
                  fill="none"
                >
                  <path
                    d="M5 100 C55 90 65 78 105 85 S165 62 205 67 S265 30 300 43 S350 12 395 5"
                    stroke="#087A3D"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M5 100 C55 90 65 78 105 85 S165 62 205 67 S265 30 300 43 S350 12 395 5 L395 120 L5 120 Z"
                    fill="url(#chartGradient)"
                    opacity=".22"
                  />
                  <defs>
                    <linearGradient id="chartGradient" x1="200" y1="0" x2="200" y2="120">
                      <stop stopColor="#087A3D" />
                      <stop offset="1" stopColor="#087A3D" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>

              </div>

              <div className="mt-4 flex justify-between text-[10px] font-medium text-[#8A998B]">
                <span>Explore</span>
                <span>Understand</span>
                <span>Decide</span>
              </div>

            </div>

            {/* Floating financial badge */}

            <div className="absolute left-0 top-[15%] z-20 flex items-center gap-3 rounded-full border border-[#E8EDE3] bg-white px-4 py-3 shadow-xl">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#087A3D] text-white">
                <TrendingUp size={19} />
              </div>
              <span className="text-xs font-bold">
                Financial Clarity
              </span>
            </div>

            {/* Coins */}

            <div className="absolute bottom-3 right-2 z-20 flex items-end gap-2">

              {[45, 65, 85].map((height, i) => (
                <div key={i} className="flex flex-col items-center">
                  {Array.from({ length: i + 2 }).map((_, j) => (
                    <div
                      key={j}
                      className="h-3 w-12 rounded-full border border-[#B58B27] bg-gradient-to-b from-[#FFE78B] to-[#C89624] shadow-sm"
                    />
                  ))}
                </div>
              ))}

            </div>

          </motion.div>

        </div>
      </section>


      {/* CORPORATE INFORMATION */}

   
{/* CORPORATE INFORMATION */}

<section className="relative z-10 mx-auto max-w-[1440px] px-5 py-10 sm:px-10 lg:px-16">

  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="overflow-hidden rounded-2xl border border-[#E5EBDD] bg-white shadow-[0_10px_35px_rgba(23,61,43,0.06)]"
  >

    {/* HEADER */}

    <div className="flex items-center justify-between border-b border-[#E9EEE5] px-6 py-5 sm:px-9">

      <div>
        <div className="flex items-center gap-3">
          <span className="h-6 w-1 rounded-full bg-[#D6A91F]" />
          <h2 className="text-lg font-bold text-[#123D2B] sm:text-xl">
            Corporate Information
          </h2>
        </div>

        <p className="ml-4 mt-1.5 text-xs text-[#849087]">
          Official company and business details
        </p>
      </div>

      <span className="text-base font-extrabold tracking-tight text-[#087A3D]">
        EkPaisa<span className="text-[#D6A91F]">.</span>
      </span>

    </div>


    {/* INFORMATION GRID */}

    <div className="grid sm:grid-cols-2">

      {/* BRAND */}

      <div className="border-b border-[#E9EEE5] px-6 py-6 sm:border-r sm:px-9">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#929D92]">
          Brand
        </p>

        <p className="mt-2 text-[15px] font-semibold text-[#173D2B]">
          EkPaisa
        </p>
      </div>


      {/* OPERATED BY */}

      <div className="border-b border-[#E9EEE5] px-6 py-6 sm:px-9">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#929D92]">
          Operated By
        </p>

        <p className="mt-2 text-[15px] font-semibold text-[#173D2B]">
           EKPAISA TECHNOLOGY PRIVATE LIMITED
        </p>
      </div>


      {/* OUR ROLE */}

      <div className="border-b border-[#E9EEE5] px-6 py-6 sm:border-r sm:px-9">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#929D92]">
          Our Role
        </p>

        <p className="mt-2 max-w-sm text-[14px] font-semibold leading-6 text-[#173D2B]">
          Financial Information & Loan Discovery Platform
        </p>
      </div>


      {/* CIN */}

      <div className="border-b border-[#E9EEE5] px-6 py-6 sm:px-9">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#929D92]">
          CIN
        </p>

        <p className="mt-2 text-[15px] font-semibold tracking-wide text-[#173D2B]">
          U66190UW2026PTC258083

        </p>
      </div>


      {/* REGISTERED OFFICE */}

      <div className="px-6 py-6 sm:col-span-2 sm:px-9">

        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#929D92]">
          Registered Office
        </p>

        <p className="mt-2 max-w-3xl text-sm font-medium leading-7 text-[#173D2B]">
           LGF 12A, Parashvanath, Kaushambi Mall, Kaushambi, Ghaziabad, Ghaziabad, Ghaziabad- 201001, Uttar Pradesh
        </p>

      </div>

    </div>

    {/* BOTTOM ACCENT */}

    <div className="h-1 w-full bg-gradient-to-r from-[#087A3D] via-[#D6A91F] to-[#087A3D]" />

  </motion.div>

</section>



      {/* WHO WE ARE */}

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16 lg:py-24">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >

            <div className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#D6A91F]" />
              <span className="text-xs font-bold text-[#A47C12]">
                Who We Are
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-xl">
              Making Financial
              <span className="block text-[#087A3D]">
                Information Accessible.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#68776B]">
              EkPaisa is a digital platform focused on simplifying
              financial exploration. We bring relevant information
              and useful tools together in one place.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#68776B]">
              We understand that exploring financial options can
              sometimes be confusing. Our aim is to make this
              experience easier by providing accessible information
              about different loan categories.
            </p>

            <Link
              to="/personal-loan"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#064B32] px-6 py-3 text-xs font-semibold text-white transition hover:bg-[#087A3D]"
            >
              Know More
              <ArrowRight size={16} />
            </Link>

          </motion.div>


          {/* BUILDING BACKGROUND IMAGE */}

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[300px] overflow-hidden rounded-2xl sm:h-[380px]"
          >

            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=85"
              alt="Modern corporate office building"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#103B29]/45 to-transparent" />

            <div className="absolute bottom-5 left-5 rounded-xl border border-white/30 bg-white/90 px-5 py-4 backdrop-blur-md">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#087A3D]">
                EkPaisa
              </p>
              <p className="mt-1 text-sm font-bold text-[#173D2B]">
                A simpler financial experience.
              </p>
            </div>

          </motion.div>

        </div>

      </section>


      {/* MISSION AND VISION */}

      <section className="relative overflow-hidden bg-[#F0F4E9]">

        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-white/70 blur-3xl" />

        <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16 lg:py-20">

          <div className="mb-10 text-center">

            <span className="text-xs font-bold text-[#A47C12]">
              Our Purpose
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              What Drives Us.
            </h2>

          </div>

          <div className="grid gap-5 md:grid-cols-2">

            <motion.div
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-[#E2EADD] bg-white p-7 shadow-sm sm:p-9"
            >

              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F2E4] text-[#087A3D]">
                  <Target size={29} />
                </div>

                <span className="text-xs font-bold text-[#B99A3E]">
                  01 / MISSION
                </span>
              </div>

              <h3 className="mt-7 text-xl font-bold">
                Our Mission
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#68776B]">
                To simplify financial exploration and make relevant
                financial information accessible, helping users
                understand available loan options.
              </p>

              <div className="mt-7 flex items-center justify-end">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFD95A] text-[#173D2B]">
                  <ArrowRight size={16} />
                </span>
              </div>

            </motion.div>


            <motion.div
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-[#EEE3C7] bg-[#FFF7E3] p-7 shadow-sm sm:p-9"
            >

              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#087A3D]">
                  <Eye size={29} />
                </div>

                <span className="text-xs font-bold text-[#B99A3E]">
                  02 / VISION
                </span>
              </div>

              <h3 className="mt-7 text-xl font-bold">
                Our Vision
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#68776B]">
                To contribute towards a more informed and confident
                financial community through accessible information
                and a convenient digital experience.
              </p>

              <div className="mt-7 flex items-center justify-end">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFD95A] text-[#173D2B]">
                  <ArrowRight size={16} />
                </span>
              </div>

            </motion.div>

          </div>

        </div>
      </section>


      {/* WHY EKPAISA */}

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 lg:px-16 lg:py-24">

        <div className="text-center">

          <span className="text-xs font-bold text-[#A47C12]">
            Why EkPaisa
          </span>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            More Clarity. Better Choices.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#778176]">
            Bringing together useful financial resources to make
            financial exploration simple and convenient.
          </p>

        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border-r border-[#E5EBDD] px-5 text-center last:border-none"
              >

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#EAF3E8] text-[#087A3D]">
                  <Icon size={27} />
                </div>

                <h3 className="mt-5 text-base font-bold">
                  {item.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-xs leading-6 text-[#778176]">
                  {item.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </section>


      {/* VALUES SECTION WITH BACKGROUND IMAGE */}

      <section className="relative overflow-hidden bg-[#EAF1E4]">

        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.09]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&auto=format&fit=crop&q=80')",
          }}
        />

        <div className="relative mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16 lg:py-20">

          <div className="text-center">

            <span className="text-xs font-bold text-[#A47C12]">
              Our Values
            </span>

            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              The Values That Guide Us.
            </h2>

          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.title}
                  whileHover={{ y: -6 }}
                  className="rounded-2xl border border-[#DCE7D7] bg-white/85 p-6 text-center shadow-sm backdrop-blur-sm transition hover:shadow-lg"
                >

                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E7F1E3] text-[#087A3D]">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-5 text-sm font-bold">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-[#778176]">
                    {value.description}
                  </p>

                </motion.div>
              );
            })}

          </div>

        </div>
      </section>


      {/* FINAL CTA WITH BACKGROUND IMAGE */}

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16 lg:py-20">

        <div className="relative overflow-hidden rounded-2xl bg-[#06452E] px-7 py-12 sm:px-12 sm:py-16">

          {/* Decorative background */}

          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&auto=format&fit=crop&q=80')",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#063C29] via-[#06452E]/95 to-[#087A3D]/60" />

          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />

          <div className="absolute -right-8 -top-12 h-60 w-60 rounded-full border border-white/10" />

          <div className="relative flex flex-col items-start justify-between gap-9 lg:flex-row lg:items-center">

            <div className="max-w-2xl">

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#FFD95A]">
                Your Financial Journey
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Your Financial Journey.
                <span className="block text-[#FFD95A]">
                  Our Support.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-white/75">
                Explore loan options and make informed choices
                with EkPaisa.
              </p>

            </div>

            <Link
              to="/personal-loan"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#FFD95A] px-7 py-4 text-sm font-bold text-[#173D2B] transition hover:bg-white"
            >
              Explore Loans
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
};

export default AboutUs;
