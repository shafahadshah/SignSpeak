"use client";


import { motion } from "framer-motion";

import {

  GraduationCap3D,

  Hospital3D,

  Landmark3D,

  Headphones3D,

} from "./Icons3D";


const cards = [

  {

    Icon: GraduationCap3D,

    eyebrow: "Education",

    title: "Inclusive classrooms",

    desc: "Real-time sign language translation so Deaf students can speak with teachers, classmates, and staff on equal footing.",

  },

  {

    Icon: Hospital3D,

    eyebrow: "Healthcare",

    title: "Safer patient care",

    desc: "Accurate, instant communication during appointments, emergencies, and treatment — where every word matters.",

  },

  {

    Icon: Landmark3D,

    eyebrow: "Public sector",

    title: "Accessible public services",

    desc: "Government offices, courts, and civic services that work for everyone — no interpreter required.",

  },

  {

    Icon: Headphones3D,

    eyebrow: "Customer service",

    title: "Better customer experience",

    desc: "Natural conversations at banks, stores, restaurants, hotels, and support centers — powered by AI.",

  },

];


export default function WhyItMatters() {

  return (

    <section className="relative overflow-hidden bg-[#FAFAFA]">

      {/* Background depth — two soft static blobs + faint grid */}

      <div

        aria-hidden

        className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[1100px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-emerald-100/40 blur-3xl"

      />

      <div

        aria-hidden

        className="pointer-events-none absolute -bottom-40 right-[-10%] h-[500px] w-[700px] rounded-full bg-emerald-50/70 blur-3xl"

      />

      <div

        aria-hidden

        className="pointer-events-none absolute inset-0 opacity-[0.35]"

        style={{

          backgroundImage:

            "linear-gradient(rgba(0,0,0,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.025) 1px, transparent 1px)",

          backgroundSize: "56px 56px",

          maskImage:

            "radial-gradient(ellipse 80% 60% at 50% 40%, black 25%, transparent 75%)",

          WebkitMaskImage:

            "radial-gradient(ellipse 80% 60% at 50% 40%, black 25%, transparent 75%)",

        }}

      />


      <div className="relative mx-auto max-w-7xl px-6 pb-32 pt-28 sm:pt-36">

        {/* Header */}

        <div className="max-w-3xl pl-8 text-left sm:pl-20">

          <motion.div

            initial={{ opacity: 0, y: 8 }}

            whileInView={{ opacity: 1, y: 0 }}

            viewport={{ once: true }}

            transition={{ duration: 0.5 }}

            className="mb-6 flex w-fit items-center gap-2 rounded-full border border-emerald-200/60 bg-white/70 px-3 py-1 text-[11px] font-medium text-emerald-700 shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_1px_2px_rgba(0,0,0,0.04)] backdrop-blur"

          >

              {/* <span className="relative flex h-1.5 w-1.5">

                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" />

                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />

              </span> */}

           

          </motion.div>


          <motion.h2

            initial={{ opacity: 0, y: 14 }}

            whileInView={{ opacity: 1, y: 0 }}

            viewport={{ once: true }}

            transition={{ duration: 0.6, delay: 0.05 }}

            className="text-balance text-[44px] font-semibold leading-[1.05] tracking-[-0.02em] text-[#0A0A0A] sm:text-[56px]"

          >

            Communication shouldn’t be{" "}

            <span className="relative inline-block whitespace-nowrap">

              <span className="relative z-10 text-emerald-600">a privilege.</span>

              <span

                aria-hidden

                className="absolute inset-x-0 bottom-1 z-0 h-3 bg-emerald-200/70"

              />

            </span>

          </motion.h2>


          <motion.p

            initial={{ opacity: 0, y: 14 }}

            whileInView={{ opacity: 1, y: 0 }}

            viewport={{ once: true }}

            transition={{ duration: 0.6, delay: 0.12 }}

            className="mt-6 max-w-2xl text-[16px] leading-[1.6] text-[#525252] sm:text-[17px]"

          >

            Millions of Deaf people hit communication barriers every day — at

            school, in clinics, at the DMV, on a support call. Our AI

            translator removes the friction so every conversation just works.

          </motion.p>

        </div>


        {/* Cards */}

        <div className="mt-20 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">

          {cards.map((c, i) => (

            <motion.article

              key={c.title}

              initial={{ opacity: 0, y: 28 }}

              whileInView={{ opacity: 1, y: 0 }}

              viewport={{ once: true, margin: "-60px" }}

              transition={{

                duration: 0.7,

                delay: i * 0.08,

                ease: [0.22, 1, 0.36, 1],

              }}

              whileHover={{ y: -8 }}

              className="group relative overflow-hidden rounded-2xl border border-black/[0.06] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.08)] transition-all duration-500 hover:border-emerald-300/70 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_48px_-16px_rgba(34,197,94,0.22)]"

            >

              {/* Hover gradient glow on the card */}

              <div

                aria-hidden

                className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"

                style={{

                  background:

                    "radial-gradient(ellipse 100% 60% at 50% 0%, rgba(34,197,94,0.10), transparent 60%)",

                }}

              />


              <div className="relative">

                {/* Top row — eyebrow + counter */}

                <div className="mb-6 flex items-center justify-between">

                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-emerald-700">

                    {c.eyebrow}

                  </span>

                  <span className="font-mono text-[10.5px] tabular-nums text-black/30">

                    0{i + 1}/04

                  </span>

                </div>


                {/* 3D icon plate */}

                <motion.div

                  animate={{

                    y: [0, -3, 0],

                  }}

                  transition={{

                    duration: 4.5,

                    repeat: Infinity,

                    delay: i * 0.3,

                    ease: "easeInOut",

                  }}

                  className="relative mb-7 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-50/70 via-white to-emerald-50/30 ring-1 ring-emerald-200/40 transition-all duration-500 group-hover:ring-emerald-400/70 group-hover:shadow-[0_8px_24px_-8px_rgba(34,197,94,0.45)]"

                >

                  <c.Icon className="h-[68px] w-[68px] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3" />

                </motion.div>


                {/* Title */}

                <h3 className="text-[18px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#0A0A0A]">

                  {c.title}

                </h3>


                {/* Description */}

                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#525252]">

                  {c.desc}

                </p>

              </div>

            </motion.article>

          ))}

        </div>

      </div>

    </section>

  );

}