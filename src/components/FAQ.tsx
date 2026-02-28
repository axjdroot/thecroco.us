"use client";

import { useState } from "react";

const faqItems = [
    {
        question: "What's included in a monthly engagement?",
        answer:
            "Each monthly engagement includes dedicated development hours, strategic planning sessions, weekly progress updates, and priority Slack support. We tailor the scope — whether that's building new features, optimizing infrastructure, or creating marketing assets.",
    },
    {
        question: "How does your pricing work?",
        answer:
            "We offer project-based and retainer models. Project pricing is scoped upfront with clear milestones. Retainers give you a fixed monthly allocation of hours across any of our four pillars: Infrastructure, Operations, Growth, or Creative.",
    },
    {
        question: "What technologies do you work with?",
        answer:
            "Our core stack includes Next.js, React, TypeScript, Node.js, PostgreSQL, and AWS/Vercel for infrastructure. For design, we use Figma, After Effects, and our own component library. We adapt to your existing stack when needed.",
    },
    {
        question: "How quickly can you start a new project?",
        answer:
            "Most projects kick off within 1-2 weeks of signing. We begin with a discovery sprint to align on goals, technical requirements, and success metrics before writing a single line of code.",
    },
    {
        question: "Do you work with startups or enterprises?",
        answer:
            "Both. We've helped pre-seed startups launch their MVPs and worked with enterprise teams to modernize legacy systems. Our approach scales — what changes is the scope, not the quality.",
    },
    {
        question: "Can you handle ongoing maintenance?",
        answer:
            "Absolutely. Many of our clients start with a build phase and transition into a maintenance retainer. We handle updates, monitoring, performance optimization, and feature iteration on an ongoing basis.",
    },
    {
        question: "What's your design process like?",
        answer:
            "We follow a research → wireframe → high-fidelity → prototype → build pipeline. Every design decision is grounded in data and user behavior. We iterate fast and ship faster.",
    },
    {
        question: "How do we communicate during a project?",
        answer:
            "You'll get a dedicated project lead, a shared Slack channel, and weekly async updates. For larger engagements, we do bi-weekly video syncs. We're in your timezone — or close to it.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="px-6 pt-8 pb-24 md:px-8 md:pb-32">
            <div className="mx-auto max-w-[1520px]">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-24">
                    {/* Title */}
                    <div>
                        <h2 className="text-5xl font-medium tracking-tight md:text-6xl">
                            FAQ.
                        </h2>
                    </div>

                    {/* Accordion */}
                    <div className="flex max-w-[500px] flex-col gap-3">
                        {faqItems.map((item, idx) => (
                            <div key={idx}>
                                <button
                                    onClick={() =>
                                        setOpenIndex(openIndex === idx ? null : idx)
                                    }
                                    className="flex w-full items-center justify-between gap-4 border-b border-croco-border py-3 text-left"
                                >
                                    <span className="text-base font-medium leading-relaxed">
                                        {item.question}
                                    </span>
                                    <svg
                                        className={`h-5 w-5 flex-none text-croco-text transition-transform duration-300 ${openIndex === idx ? "rotate-180" : ""
                                            }`}
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </button>

                                <div
                                    className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx
                                            ? "max-h-[500px] opacity-100"
                                            : "max-h-0 opacity-0"
                                        }`}
                                >
                                    <div className="py-4 text-sm leading-relaxed text-croco-text">
                                        {item.answer}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
