"use client";

import { useState } from "react";
import Image from "next/image";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What is this translator?",
    answer:
      "It's a real‑time sign‑language translation tool that converts spoken or written language into sign-language gestures using AI.",
  },
  {
    question: "Is it free to use?",
    answer:
      "Yes! Currently, the service is completely free – no sign‑up or payment required. Just open the translator and start using it.",
  },
  {
    question: "Which sign language does it support?",
    answer:
      "We support ASL (American Sign Language) and BSL (British Sign Language) with more dialects coming soon.",
  },
  {
    question: "How accurate is the translation?",
    answer:
      "Our model achieves over 92% accuracy on standard test sets. However, real‑world accuracy depends on lighting, camera angle, and clarity of gestures.",
  },
  {
    question: "Do I need to install anything?",
    answer:
      "No – it's a web app that works on any modern browser. Just open the page and you're ready to go.",
  },
  {
    question: "Can I use it on mobile?",
    answer:
      "Absolutely! The app is fully responsive and works on phones, tablets, and desktops.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start justify-center gap-8 px-4 md:px-0 py-10">
      {/* Image */}
      <div className="max-w-sm w-full rounded-xl overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1555212697-194d092e3b8f?q=80&w=830&h=844&auto=format&fit=crop"
          alt="FAQ illustration"
          width={830}
          height={844}
          className="w-full h-auto object-cover"
          priority
        />
      </div>

      {/* Text & FAQ List */}
      <div className="flex-1">
        <p className="text-indigo-600 text-sm font-medium">FAQ's</p>
        <h1 className="text-3xl font-semibold">Frequently Asked Questions</h1>
        <p className="text-sm text-slate-500 mt-2 pb-4">
          Everything you need to know about the sign‑language translator. Can't
          find what you're looking for? Reach out to us.
        </p>

        {/* 
          1. max-h-[400px] keeps the box a fixed height, so the footer NEVER moves.
          2. overflow-y-auto lets you scroll inside this box.
          3. Inline styles + CSS hide the scrollbar completely.
        */}
        <style>{`
          .faq-container::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        <div
          className="faq-container max-h-[400px] overflow-y-auto pr-2 space-y-2 border border-slate-100 rounded-lg p-2"
          style={{
            scrollbarWidth: 'none',   /* Firefox */
            msOverflowStyle: 'none',  /* IE and Edge */
          }}
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="border-b border-slate-200 py-4 cursor-pointer"
                onClick={() => toggle(index)}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-medium">{faq.question}</h3>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={`transition-all duration-500 ease-in-out ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path
                      d="m4.5 7.2 3.793 3.793a1 1 0 0 0 1.414 0L13.5 7.2"
                      stroke="#1D293D"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Answer with smooth transition */}
                <div
                  className={`transition-all duration-500 ease-in-out overflow-hidden ${
                    isOpen
                      ? "max-h-40 opacity-100 translate-y-0 pt-4"
                      : "max-h-0 opacity-0 -translate-y-2"
                  }`}
                >
                  <p className="text-sm text-slate-500">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
